# Quick Setup Guide

## First-Time Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm start
```

### 3. Run on Device/Simulator

**iOS (macOS only):**
- Press `i` in terminal, or
- Run `npm run ios`

**Android:**
- Press `a` in terminal, or
- Run `npm run android`

**Physical Device:**
- Install Expo Go app on your device
- Scan QR code from terminal
- Or press `s` to show QR code

## Development Workflow

### Making Changes
1. Edit files in `app/`, `components/`, `services/`, etc.
2. Save files - changes will reload automatically
3. Use Fast Refresh for most UI changes

### Running Checks
```bash
# Lint code
npm run lint

# Type check
npx tsc --noEmit
```

### Common Tasks

**Add new screen:**
1. Create file in `app/` directory
2. Expo Router automatically creates route
3. Use `router.push('/filename')` to navigate

**Add new component:**
1. Create in `components/` directory
2. Export as default or named export
3. Import and use in screens

**Access database:**
```typescript
import { getDatabase } from '../services/database';
const db = getDatabase();
```

**Use store:**
```typescript
import { useAppStore } from '../stores/useAppStore';
const expenses = useAppStore((state) => state.expenses);
```

## Troubleshooting

**Metro not updating:**
```bash
npm start -c
```

**Clear everything:**
```bash
rm -rf node_modules
npm install
```

**iOS build fails:**
```bash
cd ios && pod install && cd ..
```

**Can't connect to device:**
- Ensure device and computer on same network
- Check firewall settings
- Try using USB connection for Android

## File Structure Notes

- `app/` - File-based routing (filename = route)
- `components/` - Reusable components
- `services/` - Database operations
- `stores/` - State management
- `types/` - TypeScript definitions
- `constants/` - Colors, spacing, fonts
- `utils/` - Helper functions

## Testing Checklist

Before committing changes:
- [ ] App runs without crashes
- [ ] Linting passes (`npm run lint`)
- [ ] TypeScript checks pass (`npx tsc --noEmit`)
- [ ] Tested on at least one platform (iOS or Android)
- [ ] New features work as expected
- [ ] Existing features not broken
