import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:audioplayers/audioplayers.dart';
import 'package:path_provider/path_provider.dart';
import 'package:permission_handler/permission_handler.dart';
import 'package:flutter/services.dart';
import 'dart:io';
import 'main.dart';

class AudioPlayerPage extends StatefulWidget {
  const AudioPlayerPage({super.key});

  @override
  State<AudioPlayerPage> createState() => _AudioPlayerPageState();
}

class AudioFile {
  final String name;
  final String path;
  final bool isAsset;

  AudioFile({required this.name, required this.path, required this.isAsset});
}

class _AudioPlayerPageState extends State<AudioPlayerPage> {
  final AudioPlayer _audioPlayer = AudioPlayer();
  List<AudioFile> _audioFiles = [];
  bool _isLoading = false;
  Duration _duration = Duration.zero;
  Duration _position = Duration.zero;

  @override
  void initState() {
    super.initState();
    _setupAudioPlayer();
    _loadAudioFiles();
  }

  void _setupAudioPlayer() {
    _audioPlayer.onDurationChanged.listen((duration) {
      setState(() {
        _duration = duration;
      });
    });

    _audioPlayer.onPositionChanged.listen((position) {
      setState(() {
        _position = position;
      });
    });

    _audioPlayer.onPlayerStateChanged.listen((state) {
      if (mounted) {
        context.read<AudioPlayerState>().setPlaying(state == PlayerState.playing);
      }
    });
  }

  Future<void> _loadAudioFiles() async {
    setState(() {
      _isLoading = true;
    });

    try {
      List<AudioFile> allFiles = [];

      // Load bundled sample audio files
      const sampleFiles = [
        'assets/audio/sample_440hz.mp3',
        'assets/audio/sample_880hz.mp3',
        'assets/audio/sample_1320hz.mp3',
      ];

      for (String assetPath in sampleFiles) {
        try {
          await rootBundle.load(assetPath);
          final fileName = assetPath.split('/').last;
          String displayName = fileName.replaceAll('.mp3', '').replaceAll('sample_', '').replaceAll('hz', 'Hz');
          if (displayName == '440Hz') {
            displayName = '테스트 톤 440Hz (라음)';
          } else if (displayName == '880Hz') {
            displayName = '테스트 톤 880Hz (라음 옥타브)';
          } else if (displayName == '1320Hz') {
            displayName = '테스트 톤 1320Hz (높은음)';
          }
          allFiles.add(AudioFile(
            name: displayName,
            path: assetPath,
            isAsset: true,
          ));
        } catch (e) {
          print('Could not load asset: $assetPath');
        }
      }

      // Load external storage files
      final musicDir = Directory('/storage/emulated/0/Music');
      final downloadDir = Directory('/storage/emulated/0/Download');

      if (await musicDir.exists()) {
        final musicFiles = await _getAudioFiles(musicDir);
        for (var file in musicFiles) {
          allFiles.add(AudioFile(
            name: file.path.split('/').last,
            path: file.path,
            isAsset: false,
          ));
        }
      }

      if (await downloadDir.exists()) {
        final downloadFiles = await _getAudioFiles(downloadDir);
        for (var file in downloadFiles) {
          allFiles.add(AudioFile(
            name: file.path.split('/').last,
            path: file.path,
            isAsset: false,
          ));
        }
      }

      setState(() {
        _audioFiles = allFiles;
        _isLoading = false;
      });
    } catch (e) {
      setState(() {
        _isLoading = false;
      });
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('Error loading files: $e')),
        );
      }
    }
  }

  Future<List<FileSystemEntity>> _getAudioFiles(Directory dir) async {
    final audioExtensions = ['.mp3', '.wav', '.m4a', '.aac', '.flac', '.ogg'];
    final files = await dir.list().toList();

    return files.where((file) {
      if (file is File) {
        final extension = file.path.toLowerCase().substring(file.path.lastIndexOf('.'));
        return audioExtensions.contains(extension);
      }
      return false;
    }).toList();
  }

  Future<void> _playAudio(AudioFile audioFile) async {
    try {
      if (audioFile.isAsset) {
        await _audioPlayer.play(AssetSource(audioFile.path.replaceFirst('assets/', '')));
      } else {
        await _audioPlayer.play(DeviceFileSource(audioFile.path));
      }
      context.read<AudioPlayerState>().setCurrentFile(audioFile.path);
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('Error playing file: $e')),
        );
      }
    }
  }

  Future<void> _pauseAudio() async {
    await _audioPlayer.pause();
  }

  Future<void> _stopAudio() async {
    await _audioPlayer.stop();
    context.read<AudioPlayerState>().setCurrentFile(null);
  }

  String _formatDuration(Duration duration) {
    String twoDigits(int n) => n.toString().padLeft(2, '0');
    final minutes = twoDigits(duration.inMinutes.remainder(60));
    final seconds = twoDigits(duration.inSeconds.remainder(60));
    return '$minutes:$seconds';
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('오디오 플레이어'),
        backgroundColor: Theme.of(context).colorScheme.inversePrimary,
      ),
      body: Consumer<AudioPlayerState>(
        builder: (context, playerState, child) {
          return Column(
            children: [
              // Audio Controls
              if (playerState.currentFile != null) ...[
                Container(
                  padding: const EdgeInsets.all(16),
                  child: Column(
                    children: [
                      Text(
                        playerState.currentFile!.split('/').last,
                        style: const TextStyle(fontWeight: FontWeight.bold),
                        textAlign: TextAlign.center,
                      ),
                      const SizedBox(height: 10),
                      Slider(
                        min: 0,
                        max: _duration.inSeconds.toDouble(),
                        value: _position.inSeconds.toDouble(),
                        onChanged: (value) async {
                          final position = Duration(seconds: value.toInt());
                          await _audioPlayer.seek(position);
                        },
                      ),
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Text(_formatDuration(_position)),
                          Text(_formatDuration(_duration)),
                        ],
                      ),
                      const SizedBox(height: 10),
                      Row(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          IconButton(
                            onPressed: _stopAudio,
                            icon: const Icon(Icons.stop),
                          ),
                          IconButton(
                            onPressed: playerState.isPlaying ? _pauseAudio : () {
                              final currentFile = _audioFiles.firstWhere(
                                (file) => file.path == playerState.currentFile,
                                orElse: () => _audioFiles.first,
                              );
                              _playAudio(currentFile);
                            },
                            icon: Icon(playerState.isPlaying ? Icons.pause : Icons.play_arrow),
                          ),
                        ],
                      ),
                    ],
                  ),
                ),
                const Divider(),
              ],

              // File List
              Expanded(
                child: _isLoading
                    ? const Center(child: CircularProgressIndicator())
                    : _audioFiles.isEmpty
                        ? const Center(
                            child: Text('No audio files found.\nSample files should be available.'),
                          )
                        : ListView.builder(
                            itemCount: _audioFiles.length,
                            itemBuilder: (context, index) {
                              final file = _audioFiles[index];
                              final isCurrentFile = playerState.currentFile == file.path;

                              return ListTile(
                                leading: Icon(
                                  file.isAsset ? Icons.audiotrack : Icons.music_note,
                                  color: isCurrentFile ? Colors.blue : (file.isAsset ? Colors.green : null),
                                ),
                                title: Text(
                                  file.name,
                                  style: TextStyle(
                                    fontWeight: isCurrentFile ? FontWeight.bold : FontWeight.normal,
                                    color: isCurrentFile ? Colors.blue : null,
                                  ),
                                ),
                                subtitle: Text(
                                  file.isAsset ? '샘플 오디오 (테스트용)' : '기기 저장소',
                                  style: TextStyle(
                                    fontSize: 12,
                                    color: file.isAsset ? Colors.green : Colors.grey,
                                  ),
                                ),
                                onTap: () => _playAudio(file),
                              );
                            },
                          ),
              ),

              // Refresh Button
              Padding(
                padding: const EdgeInsets.all(16),
                child: ElevatedButton(
                  onPressed: _loadAudioFiles,
                  child: const Text('Refresh Files'),
                ),
              ),
            ],
          );
        },
      ),
    );
  }

  @override
  void dispose() {
    _audioPlayer.dispose();
    super.dispose();
  }
}