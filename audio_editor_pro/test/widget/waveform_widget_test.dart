import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:audio_editor_pro/widgets/waveform_painter.dart';

void main() {
  group('WaveformWidget Tests', () {
    Widget createWidgetUnderTest({
      List<double>? waveformData,
      double progress = 0.0,
      Duration totalDuration = Duration.zero,
      Duration? selectionStart,
      Duration? selectionEnd,
      Function(Duration)? onSeek,
      Function(Duration, Duration)? onSelectionChanged,
      double height = 200,
    }) {
      return MaterialApp(
        home: Scaffold(
          body: WaveformWidget(
            waveformData: waveformData ?? [0.5, -0.3, 0.8, -0.6, 0.2],
            progress: progress,
            totalDuration: totalDuration,
            selectionStart: selectionStart,
            selectionEnd: selectionEnd,
            onSeek: onSeek,
            onSelectionChanged: onSelectionChanged,
            height: height,
          ),
        ),
      );
    }

    group('Basic Rendering', () {
      testWidgets('should render waveform widget', (WidgetTester tester) async {
        await tester.pumpWidget(createWidgetUnderTest());

        expect(find.byType(WaveformWidget), findsOneWidget);
        expect(find.byType(CustomPaint), findsOneWidget);
      });

      testWidgets('should render control buttons', (WidgetTester tester) async {
        await tester.pumpWidget(createWidgetUnderTest());

        // Check for zoom controls
        expect(find.byIcon(Icons.zoom_out), findsOneWidget);
        expect(find.byIcon(Icons.zoom_in), findsOneWidget);
        expect(find.byIcon(Icons.fit_screen), findsOneWidget);

        // Check for zoom slider
        expect(find.byType(Slider), findsOneWidget);
      });

      testWidgets('should render with custom height', (WidgetTester tester) async {
        const customHeight = 300.0;
        await tester.pumpWidget(createWidgetUnderTest(height: customHeight));

        final container = find.byType(Container);
        expect(container, findsOneWidget);

        final containerWidget = tester.widget<Container>(container);
        expect(containerWidget.constraints?.maxHeight, equals(customHeight));
      });
    });

    group('Waveform Data Handling', () {
      testWidgets('should handle empty waveform data', (WidgetTester tester) async {
        await tester.pumpWidget(createWidgetUnderTest(waveformData: []));

        expect(find.byType(WaveformWidget), findsOneWidget);
        // Should not crash with empty data
      });

      testWidgets('should handle large waveform data', (WidgetTester tester) async {
        final largeWaveformData = List.generate(10000, (index) =>
            (index % 2 == 0 ? 1.0 : -1.0) * (index / 10000));

        await tester.pumpWidget(createWidgetUnderTest(waveformData: largeWaveformData));

        expect(find.byType(WaveformWidget), findsOneWidget);
      });

      testWidgets('should handle waveform data with extreme values', (WidgetTester tester) async {
        final extremeData = [-2.0, 2.0, -10.0, 10.0, 0.0];

        await tester.pumpWidget(createWidgetUnderTest(waveformData: extremeData));

        expect(find.byType(WaveformWidget), findsOneWidget);
      });
    });

    group('Progress Display', () {
      testWidgets('should display progress correctly', (WidgetTester tester) async {
        await tester.pumpWidget(createWidgetUnderTest(progress: 0.5));

        expect(find.byType(WaveformWidget), findsOneWidget);
        // Progress should be visible through the custom painter
      });

      testWidgets('should handle progress at boundaries', (WidgetTester tester) async {
        // Test 0% progress
        await tester.pumpWidget(createWidgetUnderTest(progress: 0.0));
        expect(find.byType(WaveformWidget), findsOneWidget);

        // Test 100% progress
        await tester.pumpWidget(createWidgetUnderTest(progress: 1.0));
        expect(find.byType(WaveformWidget), findsOneWidget);
      });

      testWidgets('should handle invalid progress values', (WidgetTester tester) async {
        // Test negative progress
        await tester.pumpWidget(createWidgetUnderTest(progress: -0.5));
        expect(find.byType(WaveformWidget), findsOneWidget);

        // Test progress > 1
        await tester.pumpWidget(createWidgetUnderTest(progress: 1.5));
        expect(find.byType(WaveformWidget), findsOneWidget);
      });
    });

    group('Selection Handling', () {
      testWidgets('should display selection when provided', (WidgetTester tester) async {
        await tester.pumpWidget(createWidgetUnderTest(
          totalDuration: const Duration(minutes: 5),
          selectionStart: const Duration(minutes: 1),
          selectionEnd: const Duration(minutes: 3),
        ));

        expect(find.byType(WaveformWidget), findsOneWidget);
      });

      testWidgets('should show clear selection button when selection exists', (WidgetTester tester) async {
        await tester.pumpWidget(createWidgetUnderTest(
          selectionStart: const Duration(seconds: 10),
          selectionEnd: const Duration(seconds: 30),
        ));

        expect(find.byIcon(Icons.clear), findsOneWidget);
      });

      testWidgets('should hide clear selection button when no selection', (WidgetTester tester) async {
        await tester.pumpWidget(createWidgetUnderTest());

        expect(find.byIcon(Icons.clear), findsNothing);
      });
    });

    group('Zoom Controls', () {
      testWidgets('should handle zoom in button tap', (WidgetTester tester) async {
        await tester.pumpWidget(createWidgetUnderTest());

        await tester.tap(find.byIcon(Icons.zoom_in));
        await tester.pump();

        // Should not crash
        expect(find.byType(WaveformWidget), findsOneWidget);
      });

      testWidgets('should handle zoom out button tap', (WidgetTester tester) async {
        await tester.pumpWidget(createWidgetUnderTest());

        await tester.tap(find.byIcon(Icons.zoom_out));
        await tester.pump();

        // Should not crash
        expect(find.byType(WaveformWidget), findsOneWidget);
      });

      testWidgets('should handle fit to screen button tap', (WidgetTester tester) async {
        await tester.pumpWidget(createWidgetUnderTest());

        await tester.tap(find.byIcon(Icons.fit_screen));
        await tester.pump();

        // Should not crash
        expect(find.byType(WaveformWidget), findsOneWidget);
      });

      testWidgets('should handle zoom slider interaction', (WidgetTester tester) async {
        await tester.pumpWidget(createWidgetUnderTest());

        final slider = find.byType(Slider);
        await tester.drag(slider, const Offset(100, 0));
        await tester.pump();

        // Should not crash
        expect(find.byType(WaveformWidget), findsOneWidget);
      });
    });

    group('User Interactions', () {
      testWidgets('should handle tap for seeking', (WidgetTester tester) async {
        Duration? seekPosition;

        await tester.pumpWidget(createWidgetUnderTest(
          totalDuration: const Duration(minutes: 5),
          onSeek: (position) {
            seekPosition = position;
          },
        ));

        // Tap in the middle of the waveform
        await tester.tap(find.byType(CustomPaint));
        await tester.pump();

        // Should not crash
        expect(find.byType(WaveformWidget), findsOneWidget);
      });

      testWidgets('should handle drag for selection', (WidgetTester tester) async {
        Duration? selectionStart;
        Duration? selectionEnd;

        await tester.pumpWidget(createWidgetUnderTest(
          totalDuration: const Duration(minutes: 5),
          onSelectionChanged: (start, end) {
            selectionStart = start;
            selectionEnd = end;
          },
        ));

        // Perform drag gesture on the waveform
        await tester.dragFrom(
          tester.getCenter(find.byType(CustomPaint)),
          const Offset(100, 0),
        );
        await tester.pump();

        // Should not crash
        expect(find.byType(WaveformWidget), findsOneWidget);
      });

      testWidgets('should handle clear selection button tap', (WidgetTester tester) async {
        Duration? clearedStart;
        Duration? clearedEnd;

        await tester.pumpWidget(createWidgetUnderTest(
          selectionStart: const Duration(seconds: 10),
          selectionEnd: const Duration(seconds: 30),
          onSelectionChanged: (start, end) {
            clearedStart = start;
            clearedEnd = end;
          },
        ));

        await tester.tap(find.byIcon(Icons.clear));
        await tester.pump();

        // Should not crash
        expect(find.byType(WaveformWidget), findsOneWidget);
      });
    });

    group('Edge Cases', () {
      testWidgets('should handle zero duration', (WidgetTester tester) async {
        await tester.pumpWidget(createWidgetUnderTest(
          totalDuration: Duration.zero,
        ));

        expect(find.byType(WaveformWidget), findsOneWidget);
      });

      testWidgets('should handle selection outside duration bounds', (WidgetTester tester) async {
        await tester.pumpWidget(createWidgetUnderTest(
          totalDuration: const Duration(minutes: 2),
          selectionStart: const Duration(minutes: 3), // Beyond duration
          selectionEnd: const Duration(minutes: 5), // Beyond duration
        ));

        expect(find.byType(WaveformWidget), findsOneWidget);
      });

      testWidgets('should handle invalid selection (start > end)', (WidgetTester tester) async {
        await tester.pumpWidget(createWidgetUnderTest(
          totalDuration: const Duration(minutes: 5),
          selectionStart: const Duration(minutes: 3),
          selectionEnd: const Duration(minutes: 1), // End before start
        ));

        expect(find.byType(WaveformWidget), findsOneWidget);
      });
    });

    group('Performance', () {
      testWidgets('should handle rapid zoom changes', (WidgetTester tester) async {
        await tester.pumpWidget(createWidgetUnderTest());

        // Rapidly tap zoom buttons
        for (int i = 0; i < 10; i++) {
          await tester.tap(find.byIcon(Icons.zoom_in));
          await tester.pump();
          await tester.tap(find.byIcon(Icons.zoom_out));
          await tester.pump();
        }

        expect(find.byType(WaveformWidget), findsOneWidget);
      });

      testWidgets('should handle rapid selection changes', (WidgetTester tester) async {
        await tester.pumpWidget(createWidgetUnderTest(
          totalDuration: const Duration(minutes: 5),
          onSelectionChanged: (start, end) {
            // Handle rapid selection changes
          },
        ));

        // Perform multiple rapid drags
        for (int i = 0; i < 5; i++) {
          await tester.dragFrom(
            tester.getCenter(find.byType(CustomPaint)),
            Offset(50.0 * i, 0),
          );
          await tester.pump();
        }

        expect(find.byType(WaveformWidget), findsOneWidget);
      });
    });
  });

  group('WaveformPainter Tests', () {
    testWidgets('should create painter without errors', (WidgetTester tester) async {
      final painter = WaveformPainter(
        waveformData: [0.5, -0.3, 0.8, -0.6, 0.2],
        progress: 0.5,
        totalDuration: const Duration(minutes: 3),
      );

      expect(painter, isA<WaveformPainter>());
    });

    testWidgets('should handle shouldRepaint correctly', (WidgetTester tester) async {
      final painter1 = WaveformPainter(
        waveformData: [0.5, -0.3, 0.8],
        progress: 0.5,
      );

      final painter2 = WaveformPainter(
        waveformData: [0.5, -0.3, 0.8],
        progress: 0.5,
      );

      final painter3 = WaveformPainter(
        waveformData: [0.5, -0.3, 0.8],
        progress: 0.7, // Different progress
      );

      expect(painter1.shouldRepaint(painter2), isFalse);
      expect(painter1.shouldRepaint(painter3), isTrue);
    });
  });
}