# Budget Tracker

A personal finance tracking mobile application built with React Native and Expo.

## Features

- Expense and income tracking
- Asset management
- Category-based expense organization
- Monthly summaries with trend analysis
- Cash position calculation
- SQLite local database storage
- Clean, intuitive mobile interface

## Tech Stack

- **Framework:** React Native 0.76+ with Expo SDK 54
- **Navigation:** Expo Router 4.x (file-based routing)
- **Language:** TypeScript 5.6+
- **Database:** expo-sqlite 15.x (local SQLite)
- **State Management:** Zustand 4.x
- **Date Handling:** date-fns 3.x
- **Styling:** React Native StyleSheet with custom design tokens
- **Code Quality:** ESLint 9.x with TypeScript support

## Prerequisites

Before you begin, ensure you have the following installed:

### Required
- **Node.js** 18.x or higher ([Download](https://nodejs.org/))
- **npm** (comes with Node.js) or **yarn** / **pnpm**
- **Git** ([Download](https://git-scm.com/))

### Platform-Specific

#### For iOS Development (macOS only)
- **Xcode** 15.x or higher ([Install from Mac App Store](https://apps.apple.com/app/xcode/id497799835))
- **CocoaPods** (install via terminal):
  ```bash
  sudo gem install cocoapods
  ```
- **iOS Simulator** (included with Xcode)

#### For Android Development
- **Android Studio** ([Download](https://developer.android.com/studio))
- **Android SDK** (API Level 34+ recommended)
- **Java Development Kit (JDK)** 11 or higher
- **ANDROID_HOME** environment variable configured

**Recommended:** Use **Android Studio's AVD Manager** to create and manage virtual devices.

#### For Expo Development (All Platforms)
- **Expo CLI** (installed automatically with project dependencies)
- **Expo Go** app on your physical device (iOS/Android)
  - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
  - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd budget-tracker
```

### 2. Install Dependencies

Using npm:
```bash
npm install
```

Or using yarn:
```bash
yarn install
```

### 3. Initial Setup

No additional configuration is required. The app uses Expo's managed workflow, which handles most configuration automatically.

## Development

### Start Development Server

```bash
npm start
```

Or use the Expo CLI directly:
```bash
npx expo start
```

### Development Options

When the development server starts, you'll see a QR code and options:

#### Press `a` - Android
Opens the app in an Android emulator or connected device.

#### Press `i` - iOS
Opens the app in an iOS simulator (macOS only).

#### Press `w` - Web
Opens the app in a web browser (limited functionality).

#### Press `s` - Scan QR Code
Scan the QR code with Expo Go app on your physical device.

### Platform-Specific Commands

```bash
# iOS Simulator (macOS only)
npm run ios

# Android Emulator
npm run android
```

### Code Quality

Run linter to check code quality:
```bash
npm run lint
```

Run TypeScript type checking:
```bash
npx tsc --noEmit
```

## Project Structure

```
budget-tracker/
├── app/                      # Expo Router pages (file-based routing)
│   ├── (tabs)/              # Bottom tab navigation screens
│   ├── add/                 # Add expense/income/asset screens
│   ├── edit/                # Edit screens (dynamic routes)
│   ├── categories/          # Category management
│   ├── summary.tsx          # Summary screen
│   └── _layout.tsx          # Root layout
├── components/
│   ├── forms/               # Reusable form components
│   ├── home/                # Home screen components
│   ├── lists/               # List components
│   ├── summary/             # Summary screen components
│   └── ui/                  # Base UI components
├── constants/               # Design tokens (colors, spacing, etc.)
├── services/                # Data layer (database, CRUD operations)
├── stores/                  # Zustand state management
├── types/                   # TypeScript type definitions
├── utils/                   # Utility functions
└── hooks/                   # Custom React hooks
```

## Building for Production

### Pre-Build Checklist

1. Update app version in `app.json`:
   ```json
   {
     "expo": {
       "version": "1.0.0"
     }
   }
   ```

2. Test thoroughly on target platforms
3. Run linting and type checking
4. Remove any development-only dependencies

### Build Options

#### Option 1: Expo EAS Build (Recommended)

Expo Application Services (EAS) provides cloud-based builds for both testing and production.

**Install EAS CLI:**
```bash
npm install -g eas-cli
```

**Login to Expo:**
```bash
eas login
```

**Configure EAS:**
```bash
eas build:configure
```

**Build Profiles:**

```bash
# Development build (internal testing)
eas build --profile development --platform all

# Preview build (beta testing)
eas build --profile preview --platform all

# Production build (app store submission)
eas build --profile production --platform all
```

**Platform-specific builds:**
```bash
# iOS only
eas build --platform ios

# Android only
eas build --platform android
```

**Install EAS Build Config:**

Create `eas.json` in project root:
```json
{
  "cli": {
    "version": ">= 5.2.0"
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal",
      "ios": {
        "simulator": true
      }
    },
    "production": {
      "ios": {
        "autoIncrement": true
      },
      "android": {
        "autoIncrement": true
      }
    }
  }
}
```

#### Option 2: Local Builds (Requires Platform Setup)

**Prerequisites:**
- iOS: Xcode installed and configured
- Android: Android Studio installed with SDK

**Build Process:**

```bash
# Generate native code
npx expo prebuild

# iOS
cd ios
pod install
# Then open BudgetTracker.xcworkspace in Xcode and build

# Android
# Open android/ folder in Android Studio and build
```

#### Option 3: Expo Application (Expo Go Compatible)

For quick testing without full builds, use the Expo Go app:

```bash
npm start
# Scan QR code with Expo Go app
```

## Testing

### Manual Testing

1. **Install on Device:**
   - Use EAS build and install via TestFlight (iOS) or direct APK (Android)
   - Or use Expo Go for development builds

2. **Test Critical Paths:**
   - Create/edit/delete categories
   - Add/edit/delete expenses
   - Add/edit/delete income
   - Add/edit/delete assets
   - View home screen totals
   - View summary screen
   - Navigate between screens

3. **Test Edge Cases:**
   - Empty states (no data)
   - Invalid inputs (negative numbers, empty fields)
   - Large data sets (many entries)
   - Database persistence (app restart)

### Test Data

Use the app to create test data:
- 5-10 categories
- 20+ expenses across different categories
- 5-10 income entries
- 3-5 assets
- Entries spanning multiple months

## Deployment

### iOS App Store

1. **Apple Developer Account** required ($99/year)
2. **Create App ID** in Apple Developer Portal
3. **Configure Certificates & Provisioning Profiles**
4. **Build with EAS:**
   ```bash
   eas build --platform ios --profile production
   ```
5. **Submit to App Store Connect:**
   ```bash
   eas submit --platform ios --latest
   ```

### Google Play Store

1. **Google Play Developer Account** required ($25 one-time)
2. **Create App** in Google Play Console
3. **Build with EAS:**
   ```bash
   eas build --platform android --profile production
   ```
4. **Upload to Play Console:**
   - Download the APK/AAB from EAS
   - Upload via Google Play Console
5. **Complete store listing** and submit for review

## Troubleshooting

### Common Issues

#### Metro Bundler Issues
```bash
# Clear cache
npx expo start -c

# Reset completely
rm -rf node_modules
npm install
```

#### iOS Build Issues
```bash
# Reinstall pods
cd ios && pod install && cd ..

# Clean build in Xcode
# Product > Clean Build Folder
```

#### Android Build Issues
```bash
# Clean Gradle
cd android && ./gradlew clean && cd ..

# Check Android SDK installation
# Ensure ANDROID_HOME is set correctly
```

#### Database Issues
The app uses a local SQLite database. Data persists between app launches but is lost when:
- App is uninstalled and reinstalled
- App data is cleared in device settings

### Getting Help

- Check [Expo Documentation](https://docs.expo.dev/)
- Review [React Native Docs](https://reactnative.dev/)
- Search existing [GitHub Issues](https://github.com/expo/expo/issues)

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start development server |
| `npm run ios` | Run on iOS simulator |
| `npm run android` | Run on Android emulator |
| `npm run lint` | Run ESLint |

## License

[Your License Here]

## Contributing

[Your Contributing Guidelines Here]
