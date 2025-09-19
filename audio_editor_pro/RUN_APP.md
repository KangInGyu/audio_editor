# 🚀 Audio Editor Pro - 즉시 실행 가이드

## ⚡ 빠른 실행 (1분 내)

### 1단계: 자동 설정 스크립트 실행
```bash
cd /Users/ingyukang/Documents/work/fileconv/audio_editor_pro
./setup.sh
```

이 스크립트가 자동으로:
- ✅ Flutter 설치 확인
- ✅ 의존성 버전 충돌 해결
- ✅ 모든 패키지 설치
- ✅ 다국어 파일 생성
- ✅ 사용 가능한 디바이스 표시

### 2단계: 앱 실행
```bash
# macOS에서 실행 (가장 쉬움)
flutter run -d macos

# 또는 웹 브라우저에서 실행
flutter run -d chrome
```

## 🛠️ 수동 설정 (스크립트 실행이 안 되는 경우)

### Flutter 설치 확인
```bash
# Flutter 버전 확인
flutter --version

# 설치되어 있지 않으면
brew install flutter
```

### 의존성 해결
```bash
# 프로젝트 폴더로 이동
cd /Users/ingyukang/Documents/work/fileconv/audio_editor_pro

# 캐시 정리
flutter clean
rm pubspec.lock

# intl 버전 업데이트 (중요!)
flutter pub add intl:^0.20.2

# 나머지 의존성 설치
flutter pub get

# 다국어 파일 생성
flutter gen-l10n
```

### 앱 실행
```bash
# 사용 가능한 디바이스 확인
flutter devices

# macOS에서 실행 (권장)
flutter run -d macos

# 웹에서 실행
flutter run -d chrome
```

## 📱 플랫폼별 실행 가이드

### 🖥️ macOS (데스크톱)
```bash
flutter run -d macos
```
- 가장 빠르고 안정적
- 모든 기능 테스트 가능
- 개발에 최적

### 🌐 웹 브라우저
```bash
flutter run -d chrome
```
- 설치 없이 바로 실행
- 데모나 테스트에 적합
- 일부 오디오 기능 제한될 수 있음

### 📱 Android
```bash
# Android Studio에서 에뮬레이터 실행 후
flutter run -d android
```

### 🍎 iOS (macOS만 가능)
```bash
# Xcode에서 시뮬레이터 실행 후
flutter run -d ios
```

## 🎯 앱 기능 테스트

앱이 실행되면 다음 기능들을 테스트해보세요:

### 🏠 홈 화면
- [ ] "프리미엄 업그레이드" 배너 표시
- [ ] 광고 배너 하단 표시 (무료 버전)
- [ ] 빠른 액션 버튼들 동작

### 🎵 오디오 편집
- [ ] 파일 열기 (파일 선택기)
- [ ] 재생/일시정지 컨트롤
- [ ] 볼륨 조절 슬라이더
- [ ] 파형 시각화 (샘플 데이터)

### ⚙️ 설정
- [ ] 언어 변경 (7개 언어)
- [ ] 테마 변경 (라이트/다크)
- [ ] 구독 화면 접근

### 💰 수익화 기능
- [ ] 광고 배너 표시
- [ ] 프리미엄 구독 화면
- [ ] 1분 제한 알림

## 🐛 문제 해결

### "No devices found" 오류
```bash
# 추가 플랫폼 지원 활성화
flutter create . --platforms=android,ios,macos,web
```

### 의존성 충돌 오류
```bash
# 강제 재설치
flutter clean
rm pubspec.lock
flutter pub get
```

### 빌드 오류
```bash
# Flutter 환경 점검
flutter doctor

# 캐시 정리
flutter clean
flutter pub get
```

## 🎉 성공!

앱이 정상적으로 실행되면:
- ✅ 홈 화면이 로드됨
- ✅ 오디오 컨트롤 UI 표시
- ✅ 설정에서 언어/테마 변경 가능
- ✅ 광고 배너 표시 (무료 버전)

이제 Audio Editor Pro의 모든 기능을 탐험해보세요! 🎵

---

**도움이 필요하면:**
- `flutter doctor` - 환경 점검
- `flutter logs` - 실시간 로그 확인
- GitHub Issues - 기술 지원