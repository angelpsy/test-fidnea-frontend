# Fidnea - Frontend

Task management mobile application built with React Native (Expo).

## Tech Stack
- **Framework**: Expo / React Native (SDK 51+)
- **Language**: TypeScript
- **State Management**: TanStack Query (React Query)
- **Form Handling**: React Hook Form + Zod
- **UI Components**: React Native Paper + NativeWind (Tailwind CSS)

## Environment Variables

This project uses Expo's built-in support for environment variables. 

- Create a `.env` file in the root of the `frontend/` directory (already created).
- Prefix all variables with `EXPO_PUBLIC_` to make them accessible in the application.
- Example: `EXPO_PUBLIC_API_URL=http://localhost:3000`

> [!IMPORTANT]
> Never commit `.env` files to Git. Use `.env.example` as a template for other developers.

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
