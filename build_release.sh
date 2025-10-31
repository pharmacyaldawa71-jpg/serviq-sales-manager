#!/usr/bin/env bash
# build_release.sh - builds release APK (unsigned) and prints signing instructions
set -euo pipefail
echo "1) Install node modules"
npm ci
echo "2) Build web assets"
npm run build
echo "3) Sync to Android"
npx cap sync android
echo "4) Build release APK (unsigned)"
cd android
if [ -f "./gradlew" ]; then
  ./gradlew assembleRelease
  echo "Unsigned release APK at: android/app/build/outputs/apk/release/app-release-unsigned.apk"
  echo ""
  echo "To sign and align the APK locally (example):"
  echo " jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 -keystore /path/to/keystore.jks app-release-unsigned.apk alias_name"
  echo " zipalign -v 4 app-release-unsigned.apk app-release-signed-aligned.apk"
else
  echo "gradlew not found. Open Android Studio to generate Gradle wrapper or build there."
  exit 1
fi
