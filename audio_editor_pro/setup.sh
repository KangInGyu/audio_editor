#!/bin/bash

echo "🚀 Audio Editor Pro - 설정 및 실행 스크립트"
echo "============================================"

# Flutter 경로 확인 및 설정
if ! command -v flutter &> /dev/null; then
    echo "❌ Flutter가 설치되어 있지 않거나 PATH에 없습니다."
    echo ""
    echo "Flutter 설치 방법:"
    echo "1. Homebrew 사용: brew install flutter"
    echo "2. 공식 사이트: https://docs.flutter.dev/get-started/install"
    echo ""
    echo "설치 후 다음 명령어로 PATH 추가:"
    echo 'export PATH="$PATH:/opt/homebrew/bin/flutter/bin"'
    echo ""
    exit 1
else
    echo "✅ Flutter가 설치되어 있습니다."
    flutter --version
fi

echo ""
echo "📦 의존성 설치 중..."

# 캐시 정리
flutter clean

# pubspec.lock 제거 (의존성 충돌 해결)
if [ -f "pubspec.lock" ]; then
    rm pubspec.lock
    echo "✅ pubspec.lock 제거됨"
fi

# 의존성 설치
flutter pub get

# intl 버전 업데이트
flutter pub add intl:^0.20.2

echo ""
echo "🔧 코드 생성 중..."

# 다국어 파일 생성
flutter gen-l10n

# Hive 어댑터 생성 (오류 무시)
flutter packages pub run build_runner build --delete-conflicting-outputs || echo "⚠️  Hive 어댑터 생성 건너뜀"

echo ""
echo "📱 사용 가능한 디바이스 확인..."
flutter devices

echo ""
echo "🎉 설정 완료!"
echo ""
echo "앱 실행 방법:"
echo "1. macOS에서 실행: flutter run -d macos"
echo "2. 웹에서 실행: flutter run -d chrome"
echo "3. Android 에뮬레이터: flutter run -d android"
echo "4. iOS 시뮬레이터: flutter run -d ios"
echo ""
echo "개발 모드에서 다음 키 사용:"
echo "- r: Hot reload (빠른 UI 변경)"
echo "- R: Hot restart (전체 재시작)"
echo "- q: 앱 종료"