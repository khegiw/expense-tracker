# Running Development Build for SDK 54

## Important: Expo Go is NOT compatible with React Native 0.76

Expo SDK 54 uses React Native 0.76 with the New Architecture enabled by default. **This does not work with Expo Go**. You must create a development build.

## Quick Start (Recommended)

### Option 1: Use iOS Simulator (Easiest)

```bash
# Clean start
npx expo start --clear

# Press 'i' to open in iOS Simulator
```

This will automatically create a development build for iOS simulator.

### Option 2: Use Android Emulator

```bash
# Clean start
npx expo start --clear

# Press 'a' to open in Android Emulator
```

This will automatically create a development build for Android emulator.

## Creating Development Build for Physical Device

### Prerequisites
- macOS for iOS builds
- Android Studio for Android builds

### iOS Development Build

```bash
# Install EAS CLI if not already installed
npm install -g eas-cli

# Login to Expo
eas login

# Build development client
eas build --profile development --platform ios

# After build completes, install on device:
# 1. Download from email link or EAS dashboard
# 2. Install TestFlight app on your device
# 3. Open TestFlight link and install
```

### Android Development Build

```bash
# Build development client
eas build --profile development --platform android

# After build completes, install on device:
# 1. Download APK from email link or EAS dashboard
# 2. Transfer to device and install
```

## Local Development Build (Advanced)

### iOS Local Build

```bash
# Generate native code
npx expo prebuild --clean

# Install iOS pods
cd ios && pod install && cd ..

# Open in Xcode
open ios/BudgetTracker.xcworkspace

# Run from Xcode (⌘R)
```

### Android Local Build

```bash
# Generate native code
npx expo prebuild --clean

# Open in Android Studio
# android/ folder
# Run from Android Studio
```

## Troubleshooting

### "PlatformConstants" error
This means you're trying to use Expo Go with React Native 0.76. Create a development build instead.

### Build fails
- Clear caches: `npx expo start --clear`
- Remove node_modules: `rm -rf node_modules && npm install`
- Clear prebuild: `rm -rf ios android`

### iOS simulator issues
```bash
# Reset iOS simulators
xcrun simctl erase all
```

### Android emulator issues
```bash
# Wipe Android emulator data
# In Android Studio: AVD Manager -> Wipe Data
```

## Current Limitations

- **No Expo Go support** - Must use development build or simulator/emulator
- **iOS requires Mac** - No Windows/Linux iOS development
- **Build time** - First development build takes 10-20 minutes
