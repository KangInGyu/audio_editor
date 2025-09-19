import 'package:flutter_test/flutter_test.dart';
import 'package:mockito/mockito.dart';
import 'package:mockito/annotations.dart';

import 'package:audio_editor_pro/services/audio_editing_service.dart';
import 'package:audio_editor_pro/models/audio_track.dart';

@GenerateNiceMocks([MockSpec<AudioEditingService>()])
import 'audio_editing_service_test.mocks.dart';

void main() {
  group('AudioEditingService Tests', () {
    late AudioEditingService editingService;
    late AudioTrack mockTrack;

    setUp(() {
      editingService = AudioEditingService();
      mockTrack = AudioTrack(
        id: 'test-track',
        name: 'Test Track',
        filePath: '/mock/path/audio.mp3',
        duration: const Duration(minutes: 2),
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
      );
    });

    group('Cut Operations', () {
      test('should cut audio segment successfully', () async {
        const startTime = Duration(seconds: 10);
        const endTime = Duration(seconds: 30);

        final result = await editingService.cutSegment(mockTrack, startTime, endTime);

        expect(result, isA<AudioTrack>());
        expect(result.duration, lessThan(mockTrack.duration));
        expect(editingService.clipboard, isNotNull);
        expect(editingService.canUndo, isTrue);
      });

      test('should throw exception for invalid cut parameters', () async {
        const startTime = Duration(seconds: 30);
        const endTime = Duration(seconds: 10); // Invalid: end before start

        expect(
          () => editingService.cutSegment(mockTrack, startTime, endTime),
          throwsA(isA<Exception>()),
        );
      });

      test('should throw exception when end time exceeds track duration', () async {
        const startTime = Duration(seconds: 10);
        const endTime = Duration(minutes: 5); // Exceeds track duration

        expect(
          () => editingService.cutSegment(mockTrack, startTime, endTime),
          throwsA(isA<Exception>()),
        );
      });
    });

    group('Copy Operations', () {
      test('should copy audio segment successfully', () async {
        const startTime = Duration(seconds: 10);
        const endTime = Duration(seconds: 30);

        await editingService.copySegment(mockTrack, startTime, endTime);

        expect(editingService.clipboard, isNotNull);
        expect(editingService.clipboard!.duration, equals(endTime - startTime));
      });

      test('should throw exception for invalid copy parameters', () async {
        const startTime = Duration(seconds: 30);
        const endTime = Duration(seconds: 10);

        expect(
          () => editingService.copySegment(mockTrack, startTime, endTime),
          throwsA(isA<Exception>()),
        );
      });
    });

    group('Paste Operations', () {
      test('should paste audio segment successfully when clipboard has content', () async {
        // First copy something to clipboard
        const startTime = Duration(seconds: 10);
        const endTime = Duration(seconds: 30);
        await editingService.copySegment(mockTrack, startTime, endTime);

        // Then paste it
        const insertTime = Duration(seconds: 45);
        final result = await editingService.pasteSegment(mockTrack, insertTime);

        expect(result, isA<AudioTrack>());
        expect(result.duration, greaterThan(mockTrack.duration));
        expect(editingService.canUndo, isTrue);
      });

      test('should throw exception when clipboard is empty', () async {
        editingService.clearHistory(); // Ensure clipboard is empty

        const insertTime = Duration(seconds: 45);

        expect(
          () => editingService.pasteSegment(mockTrack, insertTime),
          throwsA(isA<Exception>()),
        );
      });

      test('should throw exception for invalid paste position', () async {
        // Copy something first
        await editingService.copySegment(mockTrack, Duration.zero, const Duration(seconds: 10));

        const insertTime = Duration(minutes: 5); // Beyond track duration

        expect(
          () => editingService.pasteSegment(mockTrack, insertTime),
          throwsA(isA<Exception>()),
        );
      });
    });

    group('Delete Operations', () {
      test('should delete audio segment successfully', () async {
        const startTime = Duration(seconds: 10);
        const endTime = Duration(seconds: 30);

        final result = await editingService.deleteSegment(mockTrack, startTime, endTime);

        expect(result, isA<AudioTrack>());
        expect(result.duration, lessThan(mockTrack.duration));
        expect(editingService.canUndo, isTrue);
      });

      test('should throw exception for invalid delete parameters', () async {
        const startTime = Duration(seconds: 30);
        const endTime = Duration(seconds: 10);

        expect(
          () => editingService.deleteSegment(mockTrack, startTime, endTime),
          throwsA(isA<Exception>()),
        );
      });
    });

    group('Undo/Redo Operations', () {
      test('should undo operation successfully', () async {
        // Perform an operation first
        const startTime = Duration(seconds: 10);
        const endTime = Duration(seconds: 30);
        await editingService.cutSegment(mockTrack, startTime, endTime);

        expect(editingService.canUndo, isTrue);

        final undoResult = await editingService.undo();
        expect(undoResult, isNotNull);
        expect(editingService.canRedo, isTrue);
      });

      test('should return null when no operations to undo', () async {
        expect(editingService.canUndo, isFalse);

        final undoResult = await editingService.undo();
        expect(undoResult, isNull);
      });

      test('should redo operation successfully', () async {
        // Perform and undo an operation
        await editingService.cutSegment(mockTrack, Duration.zero, const Duration(seconds: 10));
        await editingService.undo();

        expect(editingService.canRedo, isTrue);

        final redoResult = await editingService.redo();
        expect(redoResult, isNotNull);
      });

      test('should return null when no operations to redo', () async {
        expect(editingService.canRedo, isFalse);

        final redoResult = await editingService.redo();
        expect(redoResult, isNull);
      });

      test('should clear redo stack when new operation is performed', () async {
        // Perform, undo, then perform new operation
        await editingService.cutSegment(mockTrack, Duration.zero, const Duration(seconds: 10));
        await editingService.undo();
        expect(editingService.canRedo, isTrue);

        await editingService.cutSegment(mockTrack, const Duration(seconds: 20), const Duration(seconds: 30));
        expect(editingService.canRedo, isFalse);
      });
    });

    group('Effect Applications', () {
      test('should apply effect successfully', () async {
        final effect = AudioEffect(
          id: 'test-effect',
          type: 'reverb',
          name: 'Test Reverb',
          parameters: {'room_size': 0.5},
        );

        final result = await editingService.applyEffect(mockTrack, effect);

        expect(result, isA<AudioTrack>());
        expect(result.effects, contains(effect));
        expect(editingService.canUndo, isTrue);
      });

      test('should apply effect to specific time range', () async {
        final effect = AudioEffect(
          id: 'test-effect',
          type: 'amplify',
          name: 'Test Amplify',
          parameters: {'gain': 1.5},
        );

        const startTime = Duration(seconds: 10);
        const endTime = Duration(seconds: 30);

        final result = await editingService.applyEffect(mockTrack, effect, startTime, endTime);

        expect(result, isA<AudioTrack>());
        expect(result.effects, contains(effect));
      });

      test('should throw exception for invalid effect time range', () async {
        final effect = AudioEffect(
          id: 'test-effect',
          type: 'reverb',
          name: 'Test Reverb',
          parameters: {'room_size': 0.5},
        );

        const startTime = Duration(seconds: 30);
        const endTime = Duration(seconds: 10); // Invalid range

        expect(
          () => editingService.applyEffect(mockTrack, effect, startTime, endTime),
          throwsA(isA<Exception>()),
        );
      });
    });

    group('Normalize Effect', () {
      test('should normalize audio with default target level', () async {
        final result = await editingService.normalize(mockTrack);

        expect(result, isA<AudioTrack>());
        expect(result.effects, isNotEmpty);
        expect(result.effects.last.type, equals('normalize'));
      });

      test('should normalize audio with custom target level', () async {
        const targetLevel = 0.8;
        final result = await editingService.normalize(mockTrack, targetLevel: targetLevel);

        expect(result, isA<AudioTrack>());
        expect(result.effects.last.parameters['target_level'], equals(targetLevel));
      });
    });

    group('Amplify Effect', () {
      test('should amplify audio with default gain', () async {
        final result = await editingService.amplify(mockTrack);

        expect(result, isA<AudioTrack>());
        expect(result.effects, isNotEmpty);
        expect(result.effects.last.type, equals('amplify'));
      });

      test('should amplify audio with custom gain', () async {
        const gain = 2.0;
        final result = await editingService.amplify(mockTrack, gain: gain);

        expect(result, isA<AudioTrack>());
        expect(result.effects.last.parameters['gain'], equals(gain));
      });
    });

    group('Fade Effects', () {
      test('should apply fade in effect', () async {
        const fadeLength = Duration(seconds: 3);
        final result = await editingService.fadeIn(mockTrack, fadeLength);

        expect(result, isA<AudioTrack>());
        expect(result.effects.last.type, equals('fade_in'));
        expect(result.effects.last.parameters['fade_length'], equals(fadeLength.inMilliseconds));
      });

      test('should apply fade out effect', () async {
        const fadeLength = Duration(seconds: 3);
        final result = await editingService.fadeOut(mockTrack, fadeLength);

        expect(result, isA<AudioTrack>());
        expect(result.effects.last.type, equals('fade_out'));
      });

      test('should throw exception when fade out length exceeds track duration', () async {
        final longFade = Duration(minutes: 5); // Longer than track

        expect(
          () => editingService.fadeOut(mockTrack, longFade),
          throwsA(isA<Exception>()),
        );
      });
    });

    group('Audio Effects', () {
      test('should apply reverb effect with default parameters', () async {
        final result = await editingService.applyReverb(mockTrack);

        expect(result, isA<AudioTrack>());
        expect(result.effects.last.type, equals('reverb'));
      });

      test('should apply reverb effect with custom parameters', () async {
        const roomSize = 0.8;
        const damping = 0.3;
        const wetLevel = 0.5;

        final result = await editingService.applyReverb(
          mockTrack,
          roomSize: roomSize,
          damping: damping,
          wetLevel: wetLevel,
        );

        final effect = result.effects.last;
        expect(effect.parameters['room_size'], equals(roomSize));
        expect(effect.parameters['damping'], equals(damping));
        expect(effect.parameters['wet_level'], equals(wetLevel));
      });

      test('should apply echo effect', () async {
        final result = await editingService.applyEcho(mockTrack);

        expect(result, isA<AudioTrack>());
        expect(result.effects.last.type, equals('echo'));
      });

      test('should apply noise reduction', () async {
        final result = await editingService.reduceNoise(mockTrack);

        expect(result, isA<AudioTrack>());
        expect(result.effects.last.type, equals('noise_reduction'));
      });
    });

    group('History Management', () {
      test('should clear history successfully', () async {
        // Perform some operations
        await editingService.cutSegment(mockTrack, Duration.zero, const Duration(seconds: 10));
        await editingService.undo();

        expect(editingService.canUndo, isFalse);
        expect(editingService.canRedo, isTrue);

        editingService.clearHistory();

        expect(editingService.canUndo, isFalse);
        expect(editingService.canRedo, isFalse);
      });
    });

    group('Clipboard Management', () {
      test('should have empty clipboard initially', () {
        expect(editingService.clipboard, isNull);
      });

      test('should store clipboard content after copy operation', () async {
        await editingService.copySegment(mockTrack, Duration.zero, const Duration(seconds: 10));

        expect(editingService.clipboard, isNotNull);
        expect(editingService.clipboard!.duration, equals(const Duration(seconds: 10)));
      });

      test('should store clipboard content after cut operation', () async {
        await editingService.cutSegment(mockTrack, Duration.zero, const Duration(seconds: 10));

        expect(editingService.clipboard, isNotNull);
        expect(editingService.clipboard!.duration, equals(const Duration(seconds: 10)));
      });
    });
  });
}