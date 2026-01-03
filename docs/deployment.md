# Running on Different Platforms

This guide covers how to run and build the Christmas Gift Box 3D app on various platforms including web browsers, desktop (macOS, Windows, Linux), and mobile (Android, iOS).

---

## Web Browser (Frontend Only)

### Development Mode
Run the React app in the browser without Tauri wrapper:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev
```

This will start Vite dev server at `http://localhost:5173` (or similar port).

**Note**: Tauri-specific APIs (`@tauri-apps/api`) won't work in browser mode. You'll need to mock or conditionally disable them.

### Production Build (Static Web)
```bash
# Build frontend only
npm run build
# or
pnpm build
# or
yarn build

# Output will be in dist/ folder
# Serve with any static server
npx serve dist
# or
python3 -m http.server 8000 --directory dist
```

### Deploy to Web Hosting
```bash
# After building, deploy dist/ folder to:
# - Netlify: drag & drop or CLI
# - Vercel: vercel deploy
# - GitHub Pages: push to gh-pages branch
# - Any static hosting service
```

---

## macOS Desktop Application

### Development Mode
```bash
# Run Tauri app in development
npm run tauri dev
# or
pnpm tauri dev
# or
yarn tauri dev
```

This opens a native macOS window with your app.

### Build Production App
```bash
# Build for macOS
npm run tauri build
# or
pnpm tauri build
# or
yarn tauri build
```

**Output Locations**:
- **DMG Installer**: `src-tauri/target/release/bundle/dmg/`
- **App Bundle**: `src-tauri/target/release/bundle/macos/`
- **Binary**: `src-tauri/target/release/`

### Build for Specific Architecture
```bash
# Build for Apple Silicon (M1/M2/M3)
npm run tauri build -- --target aarch64-apple-darwin

# Build for Intel x86_64
npm run tauri build -- --target x86_64-apple-darwin

# Build Universal Binary (both architectures)
npm run tauri build -- --target universal-apple-darwin
```

### Code Signing (macOS)
```bash
# For distribution outside App Store, you need to sign
# First, install certificate in Keychain

# Sign the app
codesign --deep --force --verify --verbose \
  --sign "Developer ID Application: Your Name" \
  src-tauri/target/release/bundle/macos/christmas-gift-app.app

# Verify signature
codesign --verify --deep --strict --verbose=2 \
  src-tauri/target/release/bundle/macos/christmas-gift-app.app

# Notarize (required for macOS 10.15+)
# Use Xcode's notarytool or third-party service
xcrun notarytool submit \
  src-tauri/target/release/bundle/dmg/christmas-gift-app.dmg \
  --apple-id "your@email.com" \
  --password "app-specific-password" \
  --team-id "TEAM_ID"
```

---

## Windows Desktop Application

**Note**: To build Windows apps from macOS/Linux, you need cross-compilation setup or a Windows machine/VM.

### On Windows Machine

#### Development Mode
```powershell
# PowerShell or Command Prompt
npm run tauri dev
# or
pnpm tauri dev
# or
yarn tauri dev
```

#### Build Production App
```powershell
# Build for Windows
npm run tauri build
# or
pnpm tauri build
# or
yarn tauri build
```

**Output Locations**:
- **MSI Installer**: `src-tauri\target\release\bundle\msi\`
- **NSIS Installer**: `src-tauri\target\release\bundle\nsis\`
- **Executable**: `src-tauri\target\release\christmas-gift-app.exe`

#### Build for Specific Windows Target
```powershell
# Build for 64-bit Windows
npm run tauri build -- --target x86_64-pc-windows-msvc

# Build for 32-bit Windows (if needed)
rustup target add i686-pc-windows-msvc
npm run tauri build -- --target i686-pc-windows-msvc
```

### Cross-Compile from macOS/Linux to Windows

#### Install Cross-Compilation Tools
```bash
# Add Windows target
rustup target add x86_64-pc-windows-msvc

# Install cargo-xwin for cross-compilation (Linux/macOS)
cargo install cargo-xwin

# Or use MinGW
rustup target add x86_64-pc-windows-gnu
```

#### Build for Windows from Unix
```bash
# Using cargo-xwin (recommended)
cargo xwin build --release --target x86_64-pc-windows-msvc

# Or use wine for testing (Linux only)
npm run tauri build -- --target x86_64-pc-windows-gnu
```

**Note**: Cross-compilation can be complex. Using a Windows VM or CI/CD (GitHub Actions) is often easier.

---

## Linux Desktop Application

### Development Mode
```bash
# Run Tauri app in development
npm run tauri dev
# or
pnpm tauri dev
# or
yarn tauri dev
```

### Build Production App
```bash
# Build for Linux
npm run tauri build
# or
pnpm tauri build
# or
yarn tauri build
```

**Output Locations**:
- **AppImage**: `src-tauri/target/release/bundle/appimage/`
- **Deb Package**: `src-tauri/target/release/bundle/deb/`
- **RPM Package**: `src-tauri/target/release/bundle/rpm/` (if configured)
- **Binary**: `src-tauri/target/release/christmas-gift-app`

### Build Specific Package Types
```bash
# Configure in src-tauri/tauri.conf.json first
# Under "tauri" > "bundle" > "targets"

# Then build
npm run tauri build

# To build only AppImage
npm run tauri build -- --bundles appimage

# To build only Deb
npm run tauri build -- --bundles deb
```

### Install Built Package
```bash
# AppImage (portable, no installation)
chmod +x src-tauri/target/release/bundle/appimage/*.AppImage
./src-tauri/target/release/bundle/appimage/*.AppImage

# Debian/Ubuntu (.deb)
sudo dpkg -i src-tauri/target/release/bundle/deb/*.deb

# Fedora/RHEL (.rpm)
sudo rpm -i src-tauri/target/release/bundle/rpm/*.rpm
```

---

## Android Mobile Application

Tauri Mobile support is in **beta** but available for Android.

### Prerequisites for Android

#### macOS Setup
```bash
# Install Java Development Kit
brew install openjdk@17

# Add to PATH
export JAVA_HOME=/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home
echo 'export JAVA_HOME=/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home' >> ~/.zshrc

# Install Android Studio (download from official site)
# Or install Android SDK via command line
brew install --cask android-studio

# Install Android NDK via Android Studio SDK Manager
# Or via command line
sdkmanager "ndk;25.1.8937393"
```

#### Linux Setup
```bash
# Install Java
sudo apt install openjdk-17-jdk  # Debian/Ubuntu
sudo dnf install java-17-openjdk  # Fedora

# Set JAVA_HOME
export JAVA_HOME=/usr/lib/jvm/java-17-openjdk-amd64
echo 'export JAVA_HOME=/usr/lib/jvm/java-17-openjdk-amd64' >> ~/.bashrc

# Install Android Studio
# Download from https://developer.android.com/studio
# Extract and run studio.sh

# Or install Android SDK command-line tools
mkdir -p ~/Android/Sdk/cmdline-tools
cd ~/Android/Sdk/cmdline-tools
wget https://dl.google.com/android/repository/commandlinetools-linux-9477386_latest.zip
unzip commandlinetools-linux-9477386_latest.zip
mv cmdline-tools latest

# Set Android environment variables
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/cmdline-tools/latest/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

### Initialize Tauri Mobile

```bash
# Install Tauri CLI with mobile support
cargo install tauri-cli --version "^2.0.0-beta" --features mobile

# Initialize Android project
npm run tauri android init
# or
cargo tauri android init

# This creates android/ folder with Gradle project
```

### Configure Android Targets

```bash
# Add Android Rust targets
rustup target add aarch64-linux-android   # ARM64 (most modern devices)
rustup target add armv7-linux-androideabi # ARMv7 (older devices)
rustup target add i686-linux-android      # x86 (emulators)
rustup target add x86_64-linux-android    # x86_64 (emulators)
```

### Development Mode (Android)

```bash
# Connect Android device via USB (enable USB debugging)
# Or start Android emulator

# Check connected devices
adb devices

# Run on connected device/emulator
npm run tauri android dev
# or
cargo tauri android dev

# Select device if multiple are connected
npm run tauri android dev -- --device <device-id>
```

### Build Android APK

```bash
# Build debug APK
npm run tauri android build --debug
# or
cargo tauri android build --debug

# Build release APK (for distribution)
npm run tauri android build
# or
cargo tauri android build

# Output location:
# src-tauri/gen/android/app/build/outputs/apk/
```

### Build Android App Bundle (AAB) for Play Store

```bash
# Build release bundle
npm run tauri android build -- --apk-bundles

# Output: src-tauri/gen/android/app/build/outputs/bundle/release/
```

### Sign Android APK (for release)

```bash
# Generate keystore (first time only)
keytool -genkey -v -keystore ~/christmas-gift.keystore \
  -alias christmas-gift -keyalg RSA -keysize 2048 -validity 10000

# Sign APK
jarsigner -verbose -sigalg SHA256withRSA -digestalg SHA-256 \
  -keystore ~/christmas-gift.keystore \
  src-tauri/gen/android/app/build/outputs/apk/release/app-release-unsigned.apk \
  christmas-gift

# Align APK
zipalign -v 4 \
  src-tauri/gen/android/app/build/outputs/apk/release/app-release-unsigned.apk \
  christmas-gift-app.apk
```

### Install APK on Device

```bash
# Install via adb
adb install src-tauri/gen/android/app/build/outputs/apk/debug/app-debug.apk

# Or drag & drop APK to device and install manually
```

---

## iOS Mobile Application (macOS only)

Tauri also supports iOS, but requires macOS for development.

### Prerequisites for iOS (macOS only)

```bash
# Install Xcode from App Store (required)
# Then install command line tools
xcode-select --install

# Accept Xcode license
sudo xcodebuild -license accept

# Install CocoaPods
sudo gem install cocoapods

# Install iOS simulator (via Xcode)
# Or via command line
xcodebuild -downloadPlatform iOS
```

### Initialize iOS Project

```bash
# Initialize iOS project
npm run tauri ios init
# or
cargo tauri ios init

# This creates ios/ folder with Xcode project
```

### Configure iOS Targets

```bash
# Add iOS Rust targets
rustup target add aarch64-apple-ios       # ARM64 (real devices)
rustup target add x86_64-apple-ios        # Simulator (Intel Macs)
rustup target add aarch64-apple-ios-sim   # Simulator (Apple Silicon)
```

### Development Mode (iOS)

```bash
# Run in iOS Simulator
npm run tauri ios dev
# or
cargo tauri ios dev

# Run on connected iOS device
npm run tauri ios dev -- --device
# Note: Requires signing certificate and provisioning profile
```

### Build iOS App

```bash
# Build for iOS (debug)
npm run tauri ios build --debug
# or
cargo tauri ios build --debug

# Build for iOS (release, requires signing)
npm run tauri ios build
# or
cargo tauri ios build

# Output location:
# src-tauri/gen/ios/build/Build/Products/
```

### Open in Xcode (for detailed configuration)

```bash
# Open iOS project in Xcode
open src-tauri/gen/ios/*.xcodeproj

# Then build/run from Xcode interface
# Configure signing, capabilities, and icons in Xcode
```

---

## CI/CD Multi-Platform Builds

Use GitHub Actions to build for all platforms automatically.

### Create `.github/workflows/build.yml`

```yaml
name: Build Multi-Platform

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build-web:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm install
      - run: npm run build
      - uses: actions/upload-artifact@v3
        with:
          name: web-build
          path: dist/

  build-macos:
    runs-on: macos-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - uses: dtolnay/rust-toolchain@stable
      - run: npm install
      - run: npm run tauri build
      - uses: actions/upload-artifact@v3
        with:
          name: macos-build
          path: src-tauri/target/release/bundle/

  build-windows:
    runs-on: windows-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - uses: dtolnay/rust-toolchain@stable
      - run: npm install
      - run: npm run tauri build
      - uses: actions/upload-artifact@v3
        with:
          name: windows-build
          path: src-tauri/target/release/bundle/

  build-linux:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - uses: dtolnay/rust-toolchain@stable
      - run: |
          sudo apt update
          sudo apt install -y libwebkit2gtk-4.0-dev \
            build-essential curl wget file libssl-dev \
            libgtk-3-dev libayatana-appindicator3-dev \
            librsvg2-dev
      - run: npm install
      - run: npm run tauri build
      - uses: actions/upload-artifact@v3
        with:
          name: linux-build
          path: src-tauri/target/release/bundle/
```

---

## Platform-Specific Considerations

### Web Browser
- **Pros**: No installation, accessible anywhere, easy deployment
- **Cons**: No native APIs, limited file system access, no notifications
- **Performance**: Good for most use cases, WebGL works well

### Desktop (macOS/Windows/Linux)
- **Pros**: Native performance, full system access, offline capable
- **Cons**: Separate builds for each platform, larger file sizes
- **Performance**: Excellent, native rendering

### Mobile (Android/iOS)
- **Pros**: Runs on mobile devices, touch-optimized
- **Cons**: Tauri mobile is still beta, may have limitations
- **Performance**: Good, but 3D rendering may be demanding on older devices

### Recommendations
- Start with **macOS/Linux** desktop for development (easiest)
- Test **web version** for broader accessibility
- Add **Windows** support for wider desktop audience
- Consider **mobile** after desktop version is stable
- Use **CI/CD** for automated multi-platform builds

---

## Quick Reference

### Command Summary

| Platform | Development | Build |
|----------|-------------|-------|
| **Web** | `npm run dev` | `npm run build` |
| **macOS** | `npm run tauri dev` | `npm run tauri build` |
| **Windows** | `npm run tauri dev` | `npm run tauri build` |
| **Linux** | `npm run tauri dev` | `npm run tauri build` |
| **Android** | `npm run tauri android dev` | `npm run tauri android build` |
| **iOS** | `npm run tauri ios dev` | `npm run tauri ios build` |

### Output Locations

| Platform | Output Location |
|----------|----------------|
| **Web** | `dist/` |
| **macOS** | `src-tauri/target/release/bundle/dmg/` |
| **Windows** | `src-tauri/target/release/bundle/msi/` |
| **Linux** | `src-tauri/target/release/bundle/appimage/` |
| **Android** | `src-tauri/gen/android/app/build/outputs/apk/` |
| **iOS** | `src-tauri/gen/ios/build/Build/Products/` |

