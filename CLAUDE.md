# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install        # Install dependencies
npm start          # Start Expo dev server (opens QR code for Expo Go)
npm run android    # Start with Android emulator
npm run ios        # Start with iOS simulator
npm run web        # Start in web browser
npm run lint       # Run Expo linter
```

## Architecture

This is a React Native + Expo app called **FleetTrack** — a vehicle fleet management demo. It uses `@react-navigation` (not expo-router, despite expo-router being installed) with a custom navigator setup.

**Entry point:** `index.js` → `App.tsx` → `src/navigation/AppNavigator.tsx`

**Navigation structure (AppNavigator.tsx):**
- Root: `NativeStackNavigator` with two screens:
  - `Login` → `LoginScreen` (demo mode; any credentials accepted)
  - `MainTabs` → bottom tab navigator with three tabs:
    - `FleetOverview` → `FleetOverviewScreen`
    - `Alerts` → `AlertsScreen`
    - `Settings` → `SettingsScreen`

**Data layer:** Static arrays in `src/data/` — no API or backend. `vehicles.ts` exports `Vehicle[]`, `alerts.ts` exports `Alert[]`. All data mutations are local React state only.

**State management:** No global store. Vehicle status changes in `FleetOverviewScreen` are managed via `useState` + a callback prop passed into `VehicleCard`. Alert read/unread counts are computed at module level (not reactive).

**Type alias:** `@/*` maps to `src/*` (configured in `tsconfig.json`). Use `@/components/...`, `@/screens/...`, etc. in imports.

**Key types** (`src/types/vehicle.ts`):
- `Vehicle`: id, name, plateNumber, status (`'Active' | 'idle' | 'Inactive'`), connectivity (`'online' | 'offline'`), driverName, lastUpdate, ignition, speed, locationText
- `Alert`: id, type (`'speeding' | 'idle' | 'offline'`), vehicleName, plateNumber, driverName, timestamp, description, read

**Styling:** All styles use React Native `StyleSheet.create` with hardcoded hex values. Primary brand color is `#2563EB` (blue), background is `#F1F5F9` (slate-100). No theming system or style utilities — styles are colocated in each component/screen file.
