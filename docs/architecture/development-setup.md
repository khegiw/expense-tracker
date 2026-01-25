# Development Setup

Local development environment and commands.

## Prerequisites

```bash
node --version    # v18.x or v20.x LTS
npm --version     # v9.x or v10.x

# iOS: Xcode 15+ (macOS only)
# Android: Android Studio with SDK 34+

npx expo --version
```

## Initial Setup

```bash
git clone <repository-url>
cd budget-tracker
npm install

npx expo start

npx expo start --ios      # iOS Simulator
npx expo start --android  # Android Emulator
```

## Development Commands

```bash
npm start                  # Start Expo development server

npm run ios                # Start iOS simulator
npm run android            # Start Android emulator

npm test                   # Run all tests
npm test -- --watch        # Watch mode
npm test -- --coverage     # With coverage report

npm run lint               # Run ESLint
npm run lint:fix           # Fix auto-fixable issues
npm run format             # Run Prettier
npm run typecheck          # TypeScript type checking

npx eas build --platform ios --profile preview
npx eas build --platform android --profile preview
```

## Package.json Scripts

```json
{
  "scripts": {
    "start": "expo start",
    "ios": "expo start --ios",
    "android": "expo start --android",
    "test": "jest",
    "lint": "eslint . --ext .ts,.tsx",
    "lint:fix": "eslint . --ext .ts,.tsx --fix",
    "format": "prettier --write \"**/*.{ts,tsx,json}\"",
    "typecheck": "tsc --noEmit"
  }
}
```

## Environment Configuration

No environment variables required for MVP (local-only storage).

## Recommended VS Code Extensions

- ESLint
- Prettier
- React Native Tools
- TypeScript Importer
