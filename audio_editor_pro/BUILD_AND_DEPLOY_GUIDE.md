# 빌드 및 배포 가이드

## 🚀 앱 실행 방법

### 1. 개발 환경 설정

#### Flutter 설치
```bash
# macOS (Homebrew 사용)
brew install flutter

# 또는 공식 사이트에서 다운로드
# https://docs.flutter.dev/get-started/install
```

#### 개발 도구 설치
```bash
# Android Studio 설치 (안드로이드 개발용)
# https://developer.android.com/studio

# Xcode 설치 (iOS 개발용, macOS만)
# App Store에서 설치

# VS Code (선택사항)
# https://code.visualstudio.com/
```

### 2. 프로젝트 설정

#### 프로젝트 클론 및 의존성 설치
```bash
cd /Users/ingyukang/Documents/work/fileconv/audio_editor_pro

# Flutter 의존성 설치
flutter pub get

# 코드 생성 (Hive 어댑터 등)
flutter packages pub run build_runner build

# 다국어 파일 생성
flutter gen-l10n
```

#### 디바이스 연결 확인
```bash
# 연결된 디바이스 확인
flutter devices

# Android 에뮬레이터 실행
flutter emulators --launch <emulator_name>

# iOS 시뮬레이터 실행 (macOS만)
open -a Simulator
```

### 3. 앱 실행

#### 디버그 모드 실행
```bash
# 기본 디바이스에서 실행
flutter run

# 특정 디바이스에서 실행
flutter run -d <device_id>

# 핫 리로드: r 키 입력
# 핫 리스타트: R 키 입력
# 종료: q 키 입력
```

#### 릴리즈 모드 실행
```bash
# Android
flutter run --release

# iOS (macOS만)
flutter run --release -d ios
```

## 📱 Android 빌드 및 플레이스토어 등록

### 1. AdMob 설정

#### AdMob 계정 생성 및 앱 등록
1. [AdMob 콘솔](https://admob.google.com/) 방문
2. "앱" → "앱 추가" → "Android" 선택
3. 앱 이름: "Audio Editor Pro" 입력
4. 앱 ID 복사 (ca-app-pub-XXXXXXXXXXXXXXXX~XXXXXXXXXX)

#### 광고 단위 생성
1. 배너 광고 단위 생성
2. 전면 광고 단위 생성
3. 보상형 광고 단위 생성
4. 각 광고 단위 ID 복사

#### 코드에 AdMob ID 적용
```dart
// lib/services/ad_service.dart 파일에서 수정
static const String _bannerAdUnitId = 'ca-app-pub-실제ID/배너광고ID';
static const String _interstitialAdUnitId = 'ca-app-pub-실제ID/전면광고ID';
static const String _rewardedAdUnitId = 'ca-app-pub-실제ID/보상광고ID';
```

```xml
<!-- android/app/src/main/AndroidManifest.xml 파일에서 수정 -->
<meta-data
    android:name="com.google.android.gms.ads.APPLICATION_ID"
    android:value="ca-app-pub-실제앱ID~실제ID"/>
```

### 2. 릴리즈 키스토어 생성

```bash
# 키스토어 생성
keytool -genkey -v -keystore ~/audio-editor-release-key.keystore -keyalg RSA -keysize 2048 -validity 10000 -alias audio-editor

# 키스토어 정보 저장
# android/key.properties 파일 생성
```

#### key.properties 파일 생성
```properties
# android/key.properties
storePassword=your_store_password
keyPassword=your_key_password
keyAlias=audio-editor
storeFile=/Users/your_username/audio-editor-release-key.keystore
```

#### build.gradle 수정
```gradle
// android/app/build.gradle에서 다음 수정

def keystoreProperties = new Properties()
def keystorePropertiesFile = rootProject.file('key.properties')
if (keystorePropertiesFile.exists()) {
    keystoreProperties.load(new FileInputStream(keystorePropertiesFile))
}

android {
    signingConfigs {
        release {
            keyAlias keystoreProperties['keyAlias']
            keyPassword keystoreProperties['keyPassword']
            storeFile keystoreProperties['storeFile'] ? file(keystoreProperties['storeFile']) : null
            storePassword keystoreProperties['storePassword']
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
        }
    }
}
```

### 3. Android APK/AAB 빌드

```bash
# APK 빌드 (개발/테스트용)
flutter build apk --release

# AAB 빌드 (플레이스토어 업로드용 - 권장)
flutter build appbundle --release

# 빌드된 파일 위치
# APK: build/app/outputs/flutter-apk/app-release.apk
# AAB: build/app/outputs/bundle/release/app-release.aab
```

### 4. Google Play Console 설정

#### 개발자 계정 생성
1. [Google Play Console](https://play.google.com/console/) 방문
2. 개발자 계정 생성 ($25 등록비)
3. 신원 확인 및 세금 정보 입력

#### 앱 생성 및 업로드
1. "모든 앱" → "앱 만들기"
2. 앱 이름: "Audio Editor Pro"
3. 기본 언어: 한국어
4. 앱 또는 게임: 앱
5. 무료 또는 유료: 무료

#### 앱 콘텐츠 설정
1. **앱 콘텐츠 → 개인정보처리방침**
   - 개인정보처리방침 URL 추가

2. **앱 콘텐츠 → 대상 연령층**
   - 대상 연령: 13세 이상

3. **앱 콘텐츠 → 광고**
   - "예, 내 앱에 광고가 포함되어 있습니다" 선택

#### 스토어 등록정보 작성
```
앱 이름: Audio Editor Pro
간단한 설명: 전문적인 오디오 편집 앱
자세한 설명:
Audio Editor Pro는 Adobe Audition과 같은 전문적인 오디오 편집 기능을 제공하는 앱입니다.

주요 기능:
🎵 파형 시각화 및 정밀 편집
🎧 다양한 오디오 효과 (리버브, 에코, 노이즈 제거 등)
📱 YouTube 링크에서 오디오 직접 변환
🌍 7개 언어 지원 (한국어, 영어, 일본어 등)
💰 무료 버전 (1분 제한) / 프리미엄 버전 (무제한)

전문가와 초보자 모두 쉽게 사용할 수 있는 직관적인 인터페이스를 제공합니다.
```

#### 스크린샷 및 아이콘 준비
- **앱 아이콘**: 512x512 PNG
- **피처 그래픽**: 1024x500 PNG
- **스크린샷**:
  - 휴대폰: 최소 2개 (320dp~3840dp)
  - 태블릿: 최소 1개 (600dp~7680dp)

### 5. 인앱 결제 설정

#### Google Play Billing 설정
1. Play Console → "수익 창출" → "제품"
2. "구독 만들기" 클릭
3. 제품 ID: `audio_editor_pro_premium_monthly`
4. 이름: "Audio Editor Pro Premium (Monthly)"
5. 설명: "모든 프리미엄 기능 이용"
6. 가격: ₩9,900/월
7. 갱신 기간: 1개월

#### 연간 구독도 동일하게 생성
- 제품 ID: `audio_editor_pro_premium_yearly`
- 가격: ₩99,000/년

### 6. 출시 및 검토

#### 내부 테스트 (선택사항)
1. "출시" → "테스트" → "내부 테스트"
2. AAB 파일 업로드
3. 테스터 이메일 추가
4. 테스트 URL 공유

#### 프로덕션 출시
1. "출시" → "프로덕션"
2. AAB 파일 업로드
3. 출시 노트 작성
4. "프로덕션으로 출시" 클릭

#### 검토 프로세스
- Google 검토: 보통 1-3일 소요
- 거부 시 수정 후 재업로드
- 승인 시 Play Store에 자동 게시

## 🍎 iOS 빌드 및 앱스토어 등록

### 1. 애플 개발자 계정
- [Apple Developer Program](https://developer.apple.com/programs/) 가입 ($99/년)

### 2. iOS 빌드
```bash
# iOS 빌드
flutter build ios --release

# Xcode에서 Archive 생성
open ios/Runner.xcworkspace
```

### 3. App Store Connect 설정
1. [App Store Connect](https://appstoreconnect.apple.com/) 접속
2. 앱 정보 입력
3. 스크린샷 및 메타데이터 업로드
4. 심사 제출

## 📊 출시 후 관리

### 1. 성능 모니터링
- Google Play Console/App Store Connect 분석
- Firebase Analytics 연동 (선택사항)
- 크래시 리포트 모니터링

### 2. 사용자 피드백 관리
- 리뷰 응답
- 버그 수정
- 기능 개선

### 3. 업데이트 배포
```bash
# 버전 업데이트 (pubspec.yaml)
version: 1.0.1+2

# 새 빌드 생성
flutter build appbundle --release

# Play Console에서 업데이트 배포
```

## 🛠️ 트러블슈팅

### 일반적인 문제들

#### 1. 빌드 오류
```bash
# Flutter 클린
flutter clean
flutter pub get

# 의존성 재설치
flutter packages pub run build_runner clean
flutter packages pub run build_runner build --delete-conflicting-outputs
```

#### 2. 광고가 표시되지 않는 경우
- AdMob 앱 ID와 광고 단위 ID 확인
- 테스트 기기 등록
- 광고 정책 준수 확인

#### 3. 인앱 결제 테스트
- 테스트 계정 생성
- Play Console에서 라이선스 테스터 추가

## 💡 추가 팁

### 성능 최적화
```bash
# 릴리즈 빌드 크기 확인
flutter build apk --analyze-size

# 번들 크기 분석
flutter build appbundle --analyze-size
```

### 보안 강화
- ProGuard/R8 활성화
- 코드 난독화
- API 키 보안 관리

### 마케팅
- ASO (앱 스토어 최적화)
- 소셜 미디어 홍보
- 인플루언서 협업

이 가이드를 따라하면 Audio Editor Pro 앱을 성공적으로 빌드하고 플레이스토어에 등록할 수 있습니다!