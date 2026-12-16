#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SDK="${ANDROID_SDK_ROOT:-${ANDROID_HOME:-/tmp/android-sdk}}"
BT="$SDK/build-tools/35.0.0"
KEYSTORE="${LUGHATY_DEBUG_KEYSTORE:-$HOME/.android/debug.keystore}"
KEY_ALIAS="${LUGHATY_DEBUG_KEY_ALIAS:-androiddebugkey}"
KEY_PASS="${LUGHATY_DEBUG_KEY_PASS:-android}"
STORE_PASS="${LUGHATY_DEBUG_STORE_PASS:-android}"
PLATFORM="$SDK/platforms/android-35/android.jar"
JAVAC="${JAVAC:-}"
if [[ -z "$JAVAC" || ! -x "$JAVAC" ]]; then JAVAC="$(command -v javac || true)"; fi
if [[ -z "$JAVAC" || ! -x "$JAVAC" ]]; then echo 'Set JAVAC or install a JDK with javac.' >&2; exit 1; fi
WORK="/tmp/lughaty-manual-build"
mkdir -p "$WORK" "$ROOT/android/app/build/outputs/apk/debug" "$(dirname "$KEYSTORE")"
rm -rf "$WORK"/*
if [[ ! -f "$KEYSTORE" ]]; then
  keytool -genkeypair -v -keystore "$KEYSTORE" -storepass "$STORE_PASS" -alias "$KEY_ALIAS" -keypass "$KEY_PASS" -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Android Debug,O=Android,C=US"
fi
bash "$ROOT/android/sync-assets.sh"
# Add package to the source manifest for the standalone AAPT2 build (Gradle uses namespace instead).
python3 - "$ROOT/android/app/src/main/AndroidManifest.xml" "$WORK/AndroidManifest.xml" <<'PY'
import sys
src=open(sys.argv[1],encoding='utf8').read()
src=src.replace('<manifest xmlns:android="http://schemas.android.com/apk/res/android">','<manifest xmlns:android="http://schemas.android.com/apk/res/android" package="sa.lughaty.app">',1)
open(sys.argv[2],'w',encoding='utf8').write(src)
PY
"$BT/aapt2" compile --dir "$ROOT/android/app/src/main/res" -o "$WORK/resources.zip"
"$BT/aapt2" link -o "$WORK/app-unsigned.apk" -I "$PLATFORM" --manifest "$WORK/AndroidManifest.xml" -A "$ROOT/android/app/src/main/assets" --java "$WORK/gen" --min-sdk-version 24 --target-sdk-version 35 --version-code 1 --version-name 1.0.0 --auto-add-overlay "$WORK/resources.zip"
mkdir -p "$WORK/classes" "$WORK/dex"
"$JAVAC" -source 8 -target 8 -classpath "$PLATFORM" -d "$WORK/classes" "$ROOT/android/app/src/main/java/sa/lughaty/app/MainActivity.java"
mapfile -t CLASS_FILES < <(find "$WORK/classes" -name '*.class' -type f | sort)
"$BT/d8" --lib "$PLATFORM" --min-api 24 --output "$WORK/dex" "${CLASS_FILES[@]}"
(cd "$WORK" && zip -q -j "$WORK/app-unsigned.apk" "$WORK/dex/classes.dex")
"$BT/zipalign" -f 4 "$WORK/app-unsigned.apk" "$WORK/app-aligned.apk"
"$BT/apksigner" sign --ks "$KEYSTORE" --ks-key-alias "$KEY_ALIAS" --ks-pass "pass:$STORE_PASS" --key-pass "pass:$KEY_PASS" --out "$ROOT/android/app/build/outputs/apk/debug/app-debug.apk" "$WORK/app-aligned.apk"
"$BT/apksigner" verify --verbose "$ROOT/android/app/build/outputs/apk/debug/app-debug.apk"
