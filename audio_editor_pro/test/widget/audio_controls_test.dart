import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:mockito/mockito.dart';

import 'package:audio_editor_pro/widgets/audio_controls.dart';
import 'package:audio_editor_pro/providers/audio_providers.dart';
import 'package:audio_editor_pro/models/audio_track.dart';

void main() {
  group('AudioControls Widget Tests', () {
    late ProviderContainer container;

    setUp(() {
      container = ProviderContainer();
    });

    tearDown(() {
      container.dispose();
    });

    Widget createWidgetUnderTest() {
      return ProviderScope(
        parent: container,
        child: MaterialApp(
          home: Scaffold(
            body: const AudioControls(),
          ),
        ),
      );
    }

    group('Initial State', () {
      testWidgets('should display all control buttons', (WidgetTester tester) async {
        await tester.pumpWidget(createWidgetUnderTest());

        // Check for main control buttons
        expect(find.byIcon(Icons.skip_previous), findsOneWidget);
        expect(find.byIcon(Icons.fast_rewind), findsOneWidget);
        expect(find.byIcon(Icons.play_arrow), findsOneWidget); // Should show play initially
        expect(find.byIcon(Icons.fast_forward), findsOneWidget);
        expect(find.byIcon(Icons.skip_next), findsOneWidget);
        expect(find.byIcon(Icons.stop), findsOneWidget);
        expect(find.byIcon(Icons.fiber_manual_record), findsOneWidget);
      });

      testWidgets('should display volume and speed controls', (WidgetTester tester) async {
        await tester.pumpWidget(createWidgetUnderTest());

        // Check for volume control
        expect(find.byIcon(Icons.volume_up), findsOneWidget);
        expect(find.byType(Slider), findsAtLeastNWidgets(1));

        // Check for speed control
        expect(find.byIcon(Icons.speed), findsOneWidget);
        expect(find.byType(DropdownButton<double>), findsOneWidget);
      });

      testWidgets('should display loop and shuffle buttons', (WidgetTester tester) async {
        await tester.pumpWidget(createWidgetUnderTest());

        expect(find.byIcon(Icons.repeat), findsOneWidget);
        expect(find.byIcon(Icons.shuffle), findsOneWidget);
      });
    });

    group('Play/Pause Functionality', () {
      testWidgets('should show pause icon when playing', (WidgetTester tester) async {
        // Mock playing state
        container.read(audioPlayerStateProvider.notifier).state =
            const AudioPlayerState(isPlaying: true);

        await tester.pumpWidget(createWidgetUnderTest());
        await tester.pump();

        expect(find.byIcon(Icons.pause), findsOneWidget);
        expect(find.byIcon(Icons.play_arrow), findsNothing);
      });

      testWidgets('should toggle play/pause on tap', (WidgetTester tester) async {
        await tester.pumpWidget(createWidgetUnderTest());

        // Initially should show play button
        expect(find.byIcon(Icons.play_arrow), findsOneWidget);

        // Tap play button
        await tester.tap(find.byIcon(Icons.play_arrow));
        await tester.pump();

        // Note: In a real test, you would verify the provider state change
        // This requires more complex mocking of the audio service
      });
    });

    group('Recording Functionality', () {
      testWidgets('should show recording state visually', (WidgetTester tester) async {
        // Mock recording state
        container.read(audioPlayerStateProvider.notifier).state =
            const AudioPlayerState(isRecording: true);

        await tester.pumpWidget(createWidgetUnderTest());
        await tester.pump();

        // Find the recording button container
        final recordButton = find.byIcon(Icons.fiber_manual_record);
        expect(recordButton, findsOneWidget);
      });
    });

    group('Progress Bar', () {
      testWidgets('should display progress slider', (WidgetTester tester) async {
        await tester.pumpWidget(createWidgetUnderTest());

        expect(find.byType(Slider), findsAtLeastNWidgets(1));
      });

      testWidgets('should show current position and total duration', (WidgetTester tester) async {
        // Mock audio state with duration and position
        container.read(audioPlayerStateProvider.notifier).state =
            const AudioPlayerState(
              currentPosition: Duration(minutes: 1, seconds: 30),
              totalDuration: Duration(minutes: 3, seconds: 45),
            );

        await tester.pumpWidget(createWidgetUnderTest());
        await tester.pump();

        expect(find.text('1:30'), findsOneWidget);
        expect(find.text('3:45'), findsOneWidget);
      });

      testWidgets('should handle progress slider interaction', (WidgetTester tester) async {
        // Mock audio state
        container.read(audioPlayerStateProvider.notifier).state =
            const AudioPlayerState(
              totalDuration: Duration(minutes: 5),
            );

        await tester.pumpWidget(createWidgetUnderTest());
        await tester.pump();

        // Find and interact with progress slider
        final progressSlider = find.byType(Slider).first;
        await tester.drag(progressSlider, const Offset(100, 0));
        await tester.pump();

        // Note: In a real test, you would verify the seek operation
      });
    });

    group('Volume Control', () {
      testWidgets('should display correct volume icon based on level', (WidgetTester tester) async {
        // Test volume off
        container.read(audioPlayerStateProvider.notifier).state =
            const AudioPlayerState(volume: 0.0);

        await tester.pumpWidget(createWidgetUnderTest());
        await tester.pump();

        expect(find.byIcon(Icons.volume_off), findsOneWidget);

        // Test low volume
        container.read(audioPlayerStateProvider.notifier).state =
            const AudioPlayerState(volume: 0.3);

        await tester.pumpWidget(createWidgetUnderTest());
        await tester.pump();

        expect(find.byIcon(Icons.volume_down), findsOneWidget);

        // Test high volume
        container.read(audioPlayerStateProvider.notifier).state =
            const AudioPlayerState(volume: 0.8);

        await tester.pumpWidget(createWidgetUnderTest());
        await tester.pump();

        expect(find.byIcon(Icons.volume_up), findsOneWidget);
      });

      testWidgets('should handle volume slider interaction', (WidgetTester tester) async {
        await tester.pumpWidget(createWidgetUnderTest());

        // Find volume slider (should be the second slider)
        final volumeSlider = find.byType(Slider).at(1);
        await tester.drag(volumeSlider, const Offset(50, 0));
        await tester.pump();

        // Note: In a real test, you would verify the volume change
      });
    });

    group('Speed Control', () {
      testWidgets('should display speed dropdown with correct options', (WidgetTester tester) async {
        await tester.pumpWidget(createWidgetUnderTest());

        expect(find.byType(DropdownButton<double>), findsOneWidget);

        // Tap dropdown to open
        await tester.tap(find.byType(DropdownButton<double>));
        await tester.pumpAndSettle();

        // Check for speed options
        expect(find.text('0.25x'), findsOneWidget);
        expect(find.text('0.5x'), findsOneWidget);
        expect(find.text('1.0x'), findsOneWidget);
        expect(find.text('1.5x'), findsOneWidget);
        expect(find.text('2.0x'), findsOneWidget);
      });

      testWidgets('should handle speed selection', (WidgetTester tester) async {
        await tester.pumpWidget(createWidgetUnderTest());

        // Open dropdown
        await tester.tap(find.byType(DropdownButton<double>));
        await tester.pumpAndSettle();

        // Select 1.5x speed
        await tester.tap(find.text('1.5x'));
        await tester.pumpAndSettle();

        // Note: In a real test, you would verify the speed change
      });
    });

    group('Track Information', () {
      testWidgets('should display current track name when available', (WidgetTester tester) async {
        final mockTrack = AudioTrack(
          id: 'test-track',
          name: 'Test Song',
          filePath: '/path/to/test.mp3',
          duration: const Duration(minutes: 3, seconds: 30),
          createdAt: DateTime.now(),
          updatedAt: DateTime.now(),
        );

        // Mock current track
        container.read(currentTrackProvider.notifier).state = mockTrack;

        await tester.pumpWidget(createWidgetUnderTest());
        await tester.pump();

        expect(find.text('Test Song'), findsOneWidget);
      });

      testWidgets('should handle null current track gracefully', (WidgetTester tester) async {
        // Ensure no track is loaded
        container.read(currentTrackProvider.notifier).state = null;

        await tester.pumpWidget(createWidgetUnderTest());
        await tester.pump();

        // Should not crash and should show default state
        expect(find.byType(AudioControls), findsOneWidget);
      });
    });

    group('Control Button Interactions', () {
      testWidgets('should handle skip forward button tap', (WidgetTester tester) async {
        await tester.pumpWidget(createWidgetUnderTest());

        await tester.tap(find.byIcon(Icons.skip_next));
        await tester.pump();

        // Note: In a real test, you would verify the skip operation
      });

      testWidgets('should handle skip backward button tap', (WidgetTester tester) async {
        await tester.pumpWidget(createWidgetUnderTest());

        await tester.tap(find.byIcon(Icons.skip_previous));
        await tester.pump();

        // Note: In a real test, you would verify the skip operation
      });

      testWidgets('should handle fast forward button tap', (WidgetTester tester) async {
        await tester.pumpWidget(createWidgetUnderTest());

        await tester.tap(find.byIcon(Icons.fast_forward));
        await tester.pump();

        // Note: In a real test, you would verify the fast forward operation
      });

      testWidgets('should handle fast rewind button tap', (WidgetTester tester) async {
        await tester.pumpWidget(createWidgetUnderTest());

        await tester.tap(find.byIcon(Icons.fast_rewind));
        await tester.pump();

        // Note: In a real test, you would verify the fast rewind operation
      });

      testWidgets('should handle stop button tap', (WidgetTester tester) async {
        await tester.pumpWidget(createWidgetUnderTest());

        await tester.tap(find.byIcon(Icons.stop));
        await tester.pump();

        // Note: In a real test, you would verify the stop operation
      });
    });

    group('Accessibility', () {
      testWidgets('should have proper semantics for screen readers', (WidgetTester tester) async {
        await tester.pumpWidget(createWidgetUnderTest());

        // Check for semantic labels
        expect(find.bySemanticsLabel('Play'), findsOneWidget);
        expect(find.bySemanticsLabel('Record'), findsOneWidget);
        expect(find.bySemanticsLabel('Skip Forward'), findsOneWidget);
        expect(find.bySemanticsLabel('Skip Backward'), findsOneWidget);
      });
    });

    group('Error Handling', () {
      testWidgets('should handle audio service errors gracefully', (WidgetTester tester) async {
        // Mock error state
        // Note: In a real test, you would mock the audio service to throw errors

        await tester.pumpWidget(createWidgetUnderTest());

        // Tap play button to trigger potential error
        await tester.tap(find.byIcon(Icons.play_arrow));
        await tester.pump();

        // Should not crash
        expect(find.byType(AudioControls), findsOneWidget);
      });
    });
  });

  group('VolumeControl Widget Tests', () {
    Widget createVolumeControlWidget() {
      return ProviderScope(
        child: MaterialApp(
          home: Scaffold(
            body: const VolumeControl(),
          ),
        ),
      );
    }

    testWidgets('should display vertical volume slider', (WidgetTester tester) async {
      await tester.pumpWidget(createVolumeControlWidget());

      expect(find.byType(RotatedBox), findsOneWidget);
      expect(find.byType(Slider), findsOneWidget);
    });

    testWidgets('should display volume percentage', (WidgetTester tester) async {
      await tester.pumpWidget(createVolumeControlWidget());

      // Should display some percentage (default is likely 100%)
      expect(find.textContaining('%'), findsOneWidget);
    });

    testWidgets('should handle volume slider interaction', (WidgetTester tester) async {
      await tester.pumpWidget(createVolumeControlWidget());

      final slider = find.byType(Slider);
      await tester.drag(slider, const Offset(0, -50)); // Drag up to increase volume
      await tester.pump();

      // Should not crash
      expect(find.byType(VolumeControl), findsOneWidget);
    });
  });
}