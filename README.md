# Mini Audio Feed

A simple React Native Expo app that shows an audio feed, lets users play audio posts, and add new posts with a caption, audio file, and cover image.

## Tech Stack

- React Native
- Expo
- TypeScript
- `expo-av`
- `expo-document-picker`
- `expo-image-picker`

## Create The Project

If you want to create this project from scratch:

```bash
npx create-expo-app mini-audio-feed --template blank-typescript
cd mini-audio-feed
```

Install the main app dependencies:

```bash
npx expo install expo-av
npx expo install expo-document-picker
npx expo install expo-image-picker
npm install lucide-react-native
```

## Install Dependencies

If the project already exists and you just want to install everything:

```bash
cd d:\Minifeed\mini-audio-feed
npm install
```

## Run The Project

Start the Expo development server:

```bash
cd d:\Minifeed\mini-audio-feed
npm start
```

Or use the available platform scripts:

```bash
npm run android
npm run ios
npm run web
```

## Project Structure

```text
mini-audio-feed/
|-- App.tsx
|-- app.json
|-- eas.json
|-- package.json
|-- src/
|   |-- components/
|   |-- data/
|   |-- hooks/
|   |-- screens/
|   `-- types/
`-- assets/
```

## Convert The Project Into APK

This project already uses EAS build configuration for APK output in the `preview` profile.

Current `eas.json` behavior:

- `preview` builds an Android `.apk`
- `production` builds an Android `.aab`

### 1. Install EAS CLI

```bash
npm install -g eas-cli
```

### 2. Login To Expo

```bash
eas login
```

### 3. Configure EAS Build

Run this once if needed:

```bash
cd d:\Minifeed\mini-audio-feed
eas build:configure
```

### 4. Build APK

Run this command to generate an APK:

```bash
cd d:\Minifeed\mini-audio-feed
eas build -p android --profile preview
```

### 5. Build AAB For Production

If you want a Play Store bundle instead:

```bash
cd d:\Minifeed\mini-audio-feed
eas build -p android --profile production
```

## Notes

- Use the `preview` profile when you want an installable APK file.
- Use the `production` profile when you want an AAB for Play Store submission.
- Make sure `eas.json` is saved before starting a build.
