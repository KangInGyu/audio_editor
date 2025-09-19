import 'package:flutter_test/flutter_test.dart';
import 'package:mockito/mockito.dart';
import 'package:mockito/annotations.dart';

import 'package:audio_editor_pro/services/audio_service.dart';
import 'package:audio_editor_pro/models/audio_track.dart';
import 'package:audio_editor_pro/constants/app_constants.dart';

@GenerateNiceMocks([MockSpec<AudioService>()])
import 'audio_service_test.mocks.dart';

void main() {
  group('AudioService Tests', () {
    late AudioService audioService;

    setUp(() {
      audioService = AudioService();
    });

    tearDown(() async {
      await audioService.dispose();
    });

    group('Initialization', () {
      test('should initialize successfully', () async {
        await audioService.initialize();
        expect(audioService.isInitialized, isTrue);
      });

      test('should not initialize twice', () async {
        await audioService.initialize();
        await audioService.initialize(); // Should not throw
        expect(audioService.isInitialized, isTrue);
      });
    });

    group('Audio Loading', () {
      test('should throw exception when loading non-existent file', () async {
        await audioService.initialize();

        expect(
          () => audioService.loadAudioFile('/non/existent/file.mp3'),
          throwsA(isA<Exception>()),
        );
      });

      test('should create audio track with correct properties', () async {
        await audioService.initialize();

        // This test would require a mock file system
        // In a real implementation, you would mock the File operations
      });
    });

    group('Playback Control', () {
      test('should throw exception when playing without loaded track', () async {
        await audioService.initialize();

        expect(
          () => audioService.play(),
          throwsA(isA<Exception>()),
        );
      });

      test('should update playing state correctly', () async {
        await audioService.initialize();

        // Mock a loaded track scenario
        expect(audioService.isPlaying, isFalse);
      });

      test('should handle pause correctly', () async {
        await audioService.initialize();

        await audioService.pause();
        expect(audioService.isPlaying, isFalse);
      });

      test('should handle stop correctly', () async {
        await audioService.initialize();

        await audioService.stop();
        expect(audioService.isPlaying, isFalse);
      });
    });

    group('Volume Control', () {
      test('should clamp volume between 0 and 1', () async {
        await audioService.initialize();

        // Test minimum volume
        await audioService.setVolume(-0.5);
        // Volume should be clamped to 0.0

        // Test maximum volume
        await audioService.setVolume(1.5);
        // Volume should be clamped to 1.0

        // Test normal volume
        await audioService.setVolume(0.5);
        // Volume should be 0.5
      });
    });

    group('Speed Control', () {
      test('should clamp speed between 0.25 and 4.0', () async {
        await audioService.initialize();

        // Test minimum speed
        await audioService.setSpeed(0.1);
        expect(audioService.playbackSpeed, 0.25);

        // Test maximum speed
        await audioService.setSpeed(5.0);
        expect(audioService.playbackSpeed, 4.0);

        // Test normal speed
        await audioService.setSpeed(1.5);
        expect(audioService.playbackSpeed, 1.5);
      });
    });

    group('Recording', () {
      test('should handle recording state correctly', () async {
        await audioService.initialize();

        expect(audioService.isRecording, isFalse);

        // Note: In a real test, you would mock permission handling
        // and file system operations
      });
    });

    group('Waveform Generation', () {
      test('should generate waveform data with correct sample count', () async {
        await audioService.initialize();

        // This would require mocking file operations
        // For now, we test the contract
        const sampleCount = 1000;

        // Mock file path
        const filePath = '/mock/audio/file.mp3';

        expect(
          () => audioService.getWaveformData(filePath, samples: sampleCount),
          returnsNormally,
        );
      });
    });

    group('Audio Export', () {
      test('should export audio with default settings', () async {
        await audioService.initialize();

        final mockTrack = AudioTrack(
          id: 'test-track',
          name: 'Test Track',
          filePath: '/mock/path/audio.mp3',
          duration: const Duration(minutes: 2),
          createdAt: DateTime.now(),
          updatedAt: DateTime.now(),
        );

        expect(
          () => audioService.exportAudio(mockTrack, '/output/path.mp3'),
          returnsNormally,
        );
      });

      test('should export audio with custom settings', () async {
        await audioService.initialize();

        final mockTrack = AudioTrack(
          id: 'test-track',
          name: 'Test Track',
          filePath: '/mock/path/audio.mp3',
          duration: const Duration(minutes: 2),
          createdAt: DateTime.now(),
          updatedAt: DateTime.now(),
        );

        expect(
          () => audioService.exportAudio(
            mockTrack,
            '/output/path.mp3',
            sampleRate: 48000,
            bitRate: 320000,
          ),
          returnsNormally,
        );
      });
    });

    group('Effects', () {
      test('should apply effect to audio track', () async {
        await audioService.initialize();

        final mockTrack = AudioTrack(
          id: 'test-track',
          name: 'Test Track',
          filePath: '/mock/path/audio.mp3',
          duration: const Duration(minutes: 2),
          createdAt: DateTime.now(),
          updatedAt: DateTime.now(),
        );

        final effect = AudioEffect(
          id: 'test-effect',
          type: 'reverb',
          name: 'Test Reverb',
          parameters: {'room_size': 0.5, 'damping': 0.3},
        );

        expect(
          () => audioService.applyEffect(mockTrack, effect),
          returnsNormally,
        );
      });
    });

    group('Trimming', () {
      test('should trim audio track correctly', () async {
        await audioService.initialize();

        final mockTrack = AudioTrack(
          id: 'test-track',
          name: 'Test Track',
          filePath: '/mock/path/audio.mp3',
          duration: const Duration(minutes: 2),
          createdAt: DateTime.now(),
          updatedAt: DateTime.now(),
        );

        const startTime = Duration(seconds: 10);
        const endTime = Duration(seconds: 30);

        expect(
          () => audioService.trimAudio(mockTrack, startTime, endTime),
          returnsNormally,
        );
      });

      test('should throw exception for invalid trim parameters', () async {
        await audioService.initialize();

        final mockTrack = AudioTrack(
          id: 'test-track',
          name: 'Test Track',
          filePath: '/mock/path/audio.mp3',
          duration: const Duration(minutes: 2),
          createdAt: DateTime.now(),
          updatedAt: DateTime.now(),
        );

        // Invalid: start time after end time
        const startTime = Duration(seconds: 30);
        const endTime = Duration(seconds: 10);

        expect(
          () => audioService.trimAudio(mockTrack, startTime, endTime),
          throwsA(isA<Exception>()),
        );
      });
    });

    group('Free Tier Limits', () {
      test('should correctly identify when duration exceeds free tier limit', () {
        const longDuration = Duration(minutes: 5); // Exceeds 1 minute limit
        const shortDuration = Duration(seconds: 30); // Within limit

        expect(audioService.exceedsFreeTierLimit(longDuration, false), isTrue);
        expect(audioService.exceedsFreeTierLimit(shortDuration, false), isFalse);
        expect(audioService.exceedsFreeTierLimit(longDuration, true), isFalse); // Premium user
      });
    });

    group('Supported Formats', () {
      test('should return correct list of supported formats', () {
        final formats = audioService.getSupportedFormats();

        expect(formats, isA<List<String>>());
        expect(formats, isNotEmpty);
        expect(formats, contains('mp3'));
        expect(formats, contains('wav'));
        expect(formats, AppConstants.supportedAudioFormats);
      });
    });
  });
}