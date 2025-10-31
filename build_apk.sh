#!/usr/bin/env bash
# build_apk.sh - builds debug APK for Capacitor Android project
# Usage: ./build_apk.sh
set -euo pipefail
echo "1) Install node modules (npm ci)"
npm ci
echo "2) Build web assets (vite)"
npm run build
echo "3) Copy web assets to Android (Capacitor)"
npx cap sync android
echo "4) Build Android debug APK with Gradle"
cd android
if [ -f "./gradlew" ]; then
  ./gradlew assembleDebug
  echo "APK built. Find it at: android/app/build/outputs/apk/debug/app-debug.apk"
else
  echo "gradlew wrapper not found in android/. You may need to open Android Studio and build there."
  exit 1
fi
