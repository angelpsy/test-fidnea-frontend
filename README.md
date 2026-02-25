# Fidnea - Frontend

Task management mobile application built with React Native (Expo).

## Tech Stack
-   **Framework**: Expo / React Native
-   **Language**: TypeScript
-   **Validation**: Zod
-   **Styling**: Vanilla CSS / React Native Stylesheet

## Getting Started

### Development
1.  Install dependencies: `npm install`.
2.  Start the development server: `npx expo start`.
3.  Open on a physical device with Expo Go or use an emulator.

### Production
To create a production build, use EAS Build:
```bash
npx eas build --profile production --platform [ios|android|all]
```
Alternatively, for a local production build/prebuild:
```bash
npx expo run:ios --configuration Release
npx expo run:android --variant release
```
