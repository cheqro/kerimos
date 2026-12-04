# Kerimos 🌟

**Funny stories. Three languages. One little moment of joy.**

Kerimos is a playful, modern reading app built with Expo and React Native. It features short humorous stories in **French, Arabic and English**, with language switching, categories, search, favourites, random discovery and light/dark themes.

## Features
- 🇫🇷 French, 🇲🇦 Arabic and 🇬🇧 English interface and stories
- Arabic right-to-left reading layout
- Story categories, search and favourites
- Random story discovery
- Light and dark themes
- Responsive Android and iOS app

## Run locally
1. Install Node.js LTS.
2. Run `npm install`.
3. Run `npx expo start`.
4. Open with Expo Go or an Android/iOS simulator.

## Android release
1. Install EAS CLI: `npm install -g eas-cli`.
2. Sign in: `eas login`.
3. Build: `eas build --platform android --profile production`.
4. Upload the generated `.aab` to Google Play Console.

## App identity
- Expo slug: `kerimos`
- Android application ID: `com.kerimos.stories`
- iOS bundle ID: `com.kerimos.stories`

## Current scope
This is an MVP. Stories are bundled locally; no account, cloud sync, analytics, ads or external backend is configured. Before a public release, add a privacy policy if the app later collects data or integrates third-party SDKs, and complete Google Play's current testing and store requirements.
