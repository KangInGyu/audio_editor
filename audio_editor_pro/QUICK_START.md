# 🚀 Audio Editor Pro - 빠른 시작 가이드

## ⚠️ 의존성 문제 해결됨!

`custom_paint` 패키지 오류가 수정되었습니다. 이제 정상적으로 실행할 수 있습니다.

## 📋 사전 요구사항

### 1. Flutter 설치
```bash
# macOS (Homebrew)
brew install flutter

# 또는 공식 웹사이트에서 다운로드
# https://docs.flutter.dev/get-started/install
```

### 2. 개발 도구 설치
- **Android Studio** (Android 개발용)
- **Xcode** (iOS 개발용, macOS만)
- **VS Code** (선택사항)

## 🏃‍♂️ 빠른 실행 방법

### 1. 프로젝트 준비
```bash
# 프로젝트 디렉토리로 이동
cd /Users/ingyukang/Documents/work/fileconv/audio_editor_pro

# Flutter 의존성 설치
flutter pub get

# 다국어 파일 생성 (만약 오류 발생시)
flutter gen-l10n

# Hive 어댑터 생성 (만약 오류 발생시)
flutter packages pub run build_runner build --delete-conflicting-outputs
```

### 2. 앱 실행
```bash
# 연결된 디바이스 확인
flutter devices

# 앱 실행 (디버그 모드)
flutter run

# 또는 특정 디바이스에서 실행
flutter run -d <device_id>
```

## 🛠️ 빌드 문제 해결

### 일반적인 오류들과 해결방법

#### 1. "flutter: command not found"
```bash
# Flutter PATH 추가
export PATH="$PATH:/path/to/flutter/bin"

# 또는 ~/.zshrc 또는 ~/.bash_profile에 추가
echo 'export PATH="$PATH:/path/to/flutter/bin"' >> ~/.zshrc
source ~/.zshrc
```

#### 2. "No connected devices"
```bash
# Android 에뮬레이터 실행
flutter emulators --launch <emulator_name>

# iOS 시뮬레이터 실행 (macOS만)
open -a Simulator
```

#### 3. 의존성 충돌 오류
```bash
# Flutter 캐시 정리
flutter clean
flutter pub get

# 강제 의존성 재설치
rm pubspec.lock
flutter pub get
```

#### 4. 코드 생성 오류
```bash
# 생성된 파일 정리 후 재생성
flutter packages pub run build_runner clean
flutter packages pub run build_runner build --delete-conflicting-outputs
```

## 📱 AdMob 테스트 설정

앱에는 광고가 포함되어 있습니다. 개발/테스트용으로 기본 테스트 광고 ID가 설정되어 있어 바로 테스트할 수 있습니다.

### 실제 광고 ID로 변경하기
1. [AdMob 콘솔](https://admob.google.com/)에서 계정 생성
2. `lib/services/ad_service.dart` 파일에서 테스트 ID를 실제 ID로 교체
3. `android/app/src/main/AndroidManifest.xml`에서 앱 ID 교체
4. `ios/Runner/Info.plist`에서 앱 ID 교체

## 🎯 주요 기능 테스트

### 1. 홈 화면
- 광고 배너 표시 확인
- "프리미엄 업그레이드" 배너 표시
- 빠른 액션 버튼들 동작 확인

### 2. 오디오 편집
- 파일 선택 후 파형 표시
- 재생/일시정지 버튼
- 볼륨 조절 슬라이더

### 3. 광고 테스트
- 배너 광고: 하단에 자동 표시
- 전면 광고: 특정 작업 후 표시
- 보상형 광고: 프리미엄 기능 이용시

### 4. 프리미엄 기능
- 설정에서 구독 화면 접근
- 1분 제한 알림 표시
- 프리미엄 업그레이드 유도

## 🔧 개발 모드 특징

### Hot Reload 사용법
```bash
# 앱 실행 후 터미널에서:
r  # Hot reload (빠른 UI 변경 반영)
R  # Hot restart (전체 앱 재시작)
q  # 앱 종료
```

### 유용한 Flutter 명령어
```bash
# 성능 분석
flutter analyze

# 테스트 실행
flutter test

# 빌드 크기 분석
flutter build apk --analyze-size
```

## 📋 체크리스트

실행 전 확인사항:
- [ ] Flutter 설치 완료 (`flutter --version` 명령어로 확인)
- [ ] Android Studio 또는 Xcode 설치
- [ ] 에뮬레이터 또는 실제 기기 연결
- [ ] 인터넷 연결 (광고 및 YouTube 기능용)

성공적으로 실행되면:
- [ ] 홈 화면 로드
- [ ] 광고 배너 표시
- [ ] 오디오 컨트롤 UI 표시
- [ ] 언어 변경 가능 (설정 화면)
- [ ] 테마 변경 가능 (라이트/다크)

## 🆘 문제 발생시

1. **GitHub Issues**: 기술적 문제 신고
2. **Flutter Doctor**: `flutter doctor` 명령어로 환경 점검
3. **로그 확인**: `flutter logs` 명령어로 실시간 로그 확인

## 🎉 성공!

앱이 정상적으로 실행되면 Audio Editor Pro의 모든 기능을 테스트해보세요:
- 오디오 파일 불러오기
- YouTube URL로 오디오 변환
- 다양한 편집 도구 사용
- 프리미엄 구독 플로우 테스트

즐거운 개발 되세요! 🎵