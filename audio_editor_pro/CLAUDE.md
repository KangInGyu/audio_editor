# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Essential Commands

### Development
```bash
# Install dependencies and setup
flutter pub get
flutter gen-l10n
flutter packages pub run build_runner build --delete-conflicting-outputs

# Run the app
flutter run                    # Default device
flutter run -d macos          # macOS desktop (recommended for development)
flutter run -d chrome         # Web browser
flutter run -d android        # Android device/emulator
flutter run -d ios            # iOS simulator (macOS only)

# Testing
flutter test                   # Run all tests
flutter test test/unit/        # Unit tests only
flutter test test/widget/      # Widget tests only
flutter test --coverage       # Run with coverage

# Code analysis and formatting
flutter analyze               # Static analysis
dart format .                 # Format code
```

### Build Commands
```bash
# Development builds
flutter build apk --debug     # Android debug
flutter build ios --debug     # iOS debug

# Release builds
flutter build apk --release   # Android APK
flutter build appbundle --release  # Android App Bundle (Play Store)
flutter build ios --release   # iOS release
flutter build macos --release # macOS desktop
flutter build web --release   # Web deployment
```

### Code Generation
```bash
# Generate Hive adapters and model code
flutter packages pub run build_runner build
flutter packages pub run build_runner watch  # Watch mode for development

# Generate localization files
flutter gen-l10n

# Clean and rebuild generated files
flutter packages pub run build_runner clean
flutter packages pub run build_runner build --delete-conflicting-outputs
```

## Architecture Overview

### State Management
- **Riverpod** is used for state management throughout the app
- Providers are organized in `lib/providers/` by feature:
  - `app_providers.dart` - Theme, locale, and app-wide state
  - `audio_providers.dart` - Audio playback and editing state
  - `loading_providers.dart` - Loading states and overlays

### Audio Architecture
- **Multi-layer audio system**:
  - `just_audio` - Primary audio playback engine
  - `flutter_sound` - Audio recording and advanced features
  - `audioplayers` - Fallback and specific use cases
- **Audio processing** handled in `services/audio_editing_service.dart`
- **Waveform visualization** via custom painters in `widgets/waveform_painter.dart`

### Project Structure
```
lib/
├── constants/       # App-wide constants and configuration
├── generated/       # Auto-generated localization files
├── l10n/           # Localization ARB files
├── models/         # Data models with Hive adapters
├── providers/      # Riverpod providers for state management
├── screens/        # Main application screens
├── services/       # Business logic and external integrations
└── widgets/        # Reusable UI components
```

### Key Services
- **AudioService** (`services/audio_service.dart`) - Core audio operations
- **AudioEditingService** - Advanced editing capabilities (trim, effects, etc.)
- **YouTubeService** - YouTube integration for audio extraction
- **SubscriptionService** - In-app purchase management
- **AdService** - Google Mobile Ads integration
- **LocalizationService** - Multi-language support

### Monetization Model
- **Free tier**: 1-minute duration limit, ads enabled, basic features
- **Premium tier**: Unlimited duration, ad-free, advanced features
- **Ad types**: Banner, interstitial, and rewarded ads
- **Subscription**: Monthly/yearly premium subscriptions via in-app purchase

### Localization
- **7 supported languages**: English, Korean, Japanese, Chinese, Spanish, French, German
- **ARB files** in `lib/l10n/` (e.g., `app_en.arb`, `app_ko.arb`)
- **Generated code** in `lib/generated/app_localizations.dart`
- Always run `flutter gen-l10n` after modifying ARB files

### Audio Features
- **Multi-track editing** (up to 16 tracks for premium)
- **Real-time waveform visualization**
- **Effects**: Normalize, amplify, fade, reverb, echo, EQ, compressor, noise reduction
- **Format support**: MP3, WAV, AAC, FLAC, OGG, M4A, WMA
- **YouTube integration** for direct audio import

### Development Notes
- **Hive database** for local storage (requires adapters via build_runner)
- **Material 3** design system with custom theming
- **Cross-platform** support: iOS, Android, macOS, Web
- **Hot reload** supported for rapid development
- **Custom audio effects** implemented in `services/audio_editing_service.dart`

### Testing Strategy
- **Unit tests** in `test/unit/` for services and business logic
- **Widget tests** in `test/widget/` for UI components
- **Mock objects** generated via Mockito for external dependencies
- **Audio testing** uses sample data and mock audio players

### AdMob Integration
- Test ad unit IDs are configured by default
- Replace with production IDs in `services/ad_service.dart` before release
- Banner ads on main screen, interstitial ads between operations
- Rewarded ads for premium feature previews

### Important Configuration Files
- `pubspec.yaml` - Dependencies and Flutter configuration
- `analysis_options.yaml` - Dart/Flutter linting rules
- `lib/l10n.yaml` - Localization configuration
- `android/app/src/main/AndroidManifest.xml` - Android permissions and AdMob config
- `ios/Runner/Info.plist` - iOS permissions and configuration