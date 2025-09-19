# Audio Editor Pro

A professional audio editing application built with Flutter, inspired by Adobe Audition. Features multi-track editing, real-time effects, waveform visualization, and YouTube integration.

## Features

### 🎵 Core Audio Editing
- **Multi-track editing** - Work with up to 16 audio tracks simultaneously (Premium)
- **Waveform visualization** - Real-time waveform display with zoom and pan controls
- **Professional editing tools** - Cut, copy, paste, delete audio segments
- **Undo/Redo support** - Full edit history with unlimited undo/redo
- **Audio recording** - Built-in audio recording capabilities

### 🎧 Audio Effects
- **Normalize** - Automatically adjust audio levels
- **Amplify** - Boost or reduce audio volume
- **Fade In/Out** - Smooth audio transitions
- **Reverb** - Add spatial depth to audio
- **Echo** - Create echo effects with customizable parameters
- **Equalizer** - Frequency-based audio adjustment
- **Compressor** - Dynamic range control
- **Noise Reduction** - Remove unwanted background noise

### 📱 YouTube Integration
- **Direct import** - Import audio directly from YouTube URLs
- **Quality selection** - Choose from multiple audio quality options
- **Playlist support** - Import entire playlists
- **Search functionality** - Search YouTube videos within the app
- **Duration limits** - Free tier: 1 minute, Premium: unlimited

### 💰 Subscription Model
- **Free Tier**
  - Basic editing features
  - Single track editing
  - 1-minute duration limit
  - Standard audio quality export
  - **Ad-supported** (Banner ads, Interstitial ads, Rewarded ads)

- **Premium Tier**
  - **Ad-free experience**
  - Unlimited duration
  - Multi-track editing (up to 16 tracks)
  - Advanced effects
  - High-quality export (up to 192kHz/32-bit)
  - Cloud sync
  - Batch processing
  - Priority support

### 🌍 Internationalization
- **Multi-language support** - English, Korean, Japanese, Chinese, Spanish, French, German
- **Localized UI** - All interface elements translated
- **RTL support** - Right-to-left language support

### ⚙️ Settings & Customization
- **Theme selection** - Light, Dark, and System themes
- **Audio quality settings** - Customizable sample rate and bit rate
- **Language preferences** - Easy language switching
- **Export options** - Multiple format support

## Screenshots

[Add screenshots here when available]

## Installation

### Prerequisites
- Flutter SDK (>=3.13.0)
- Dart SDK (>=3.1.0)
- iOS 11.0+ / Android API 21+

### Setup
1. Clone the repository:
```bash
git clone https://github.com/your-username/audio_editor_pro.git
cd audio_editor_pro
```

2. Install dependencies:
```bash
flutter pub get
```

3. Generate localization files:
```bash
flutter gen-l10n
```

4. Generate model files:
```bash
flutter packages pub run build_runner build
```

5. Run the application:
```bash
flutter run
```

## Architecture

### Project Structure
```
lib/
├── constants/          # App constants and configuration
├── l10n/              # Localization files
├── models/            # Data models
├── providers/         # Riverpod providers for state management
├── screens/           # UI screens
├── services/          # Business logic and external APIs
├── utils/             # Utility functions
└── widgets/           # Reusable UI components

test/
├── unit/              # Unit tests
├── widget/            # Widget tests
└── integration/       # Integration tests
```

### Key Technologies
- **Flutter** - Cross-platform UI framework
- **Riverpod** - State management
- **Hive** - Local database
- **just_audio** - Audio playback
- **flutter_sound** - Audio recording
- **youtube_explode_dart** - YouTube integration
- **in_app_purchase** - Subscription management
- **google_mobile_ads** - Ad monetization

## Development

### Running Tests
```bash
# Run all tests
flutter test

# Run unit tests only
flutter test test/unit/

# Run widget tests only
flutter test test/widget/

# Run with coverage
flutter test --coverage
```

### Code Generation
```bash
# Generate Hive adapters and other generated code
flutter packages pub run build_runner build

# Watch for changes and rebuild
flutter packages pub run build_runner watch
```

### Internationalization
To add a new language:

1. Add the locale to `supportedLocales` in `main.dart`
2. Create new `.arb` file in `lib/l10n/` (e.g., `app_es.arb`)
3. Add translations for all keys
4. Run `flutter gen-l10n` to generate code

## Building for Production

### Android
```bash
flutter build apk --release
# or for app bundle
flutter build appbundle --release
```

### iOS
```bash
flutter build ios --release
```

### Desktop
```bash
# macOS
flutter build macos --release

# Windows
flutter build windows --release

# Linux
flutter build linux --release
```

## API Keys and Configuration

### YouTube API (Optional)
For enhanced YouTube integration, you may need to set up YouTube Data API:

1. Create a project in Google Cloud Console
2. Enable YouTube Data API v3
3. Create API credentials
4. Add the API key to your app configuration

### In-App Purchases
Configure in-app purchases for your target platforms:

#### iOS (App Store Connect)
1. Create in-app purchase products
2. Configure product IDs in `lib/constants/app_constants.dart`

#### Android (Google Play Console)
1. Create subscription products
2. Update product IDs to match your configuration

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style
- Follow [Dart style guide](https://dart.dev/guides/language/effective-dart/style)
- Use `flutter analyze` to check for issues
- Format code with `dart format`
- Write tests for new features

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Inspired by Adobe Audition
- Flutter team for the amazing framework
- All the open-source packages that made this possible

## Support

For support, email support@audioeditorpro.com or create an issue in this repository.

## Roadmap

### Upcoming Features
- [ ] Cloud storage integration
- [ ] Real-time collaboration
- [ ] VST plugin support
- [ ] Advanced MIDI support
- [ ] Spectral editing
- [ ] Audio restoration tools
- [ ] Batch processing
- [ ] Custom keyboard shortcuts

### Known Issues
- Audio processing may be slower on older devices
- Some effects require additional optimization
- YouTube download quality depends on source availability

---

Made with ❤️ using Flutter