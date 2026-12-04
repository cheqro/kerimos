# F-Droid preparation

Kerimos is intended to be submitted to the official F-Droid repository.

## Current status

- [x] Public source repository
- [x] MIT license
- [x] Basic English and French Fastlane listing metadata
- [ ] Generate and commit a stable Android Gradle project (Expo prebuild)
- [ ] Add and verify a dependency lockfile
- [ ] Verify every runtime and build dependency license
- [ ] Build a release APK from a clean checkout using command-line tools
- [ ] Test installation and basic functionality on Android
- [ ] Create a signed release tag and source archive
- [ ] Prepare and validate the F-Droid metadata recipe in the fdroiddata repository
- [ ] Submit a merge request to F-Droid and address maintainer feedback

## Important

The current app is an Expo-managed React Native project. It does not yet contain a committed native Android Gradle project or a verified F-Droid build recipe. Therefore it is **not ready for F-Droid submission yet**. F-Droid must build the app from source; an APK or AAB produced only by a remote build service is not a substitute for a verifiable source build.

No submission has been made to F-Droid. Inclusion is subject to F-Droid's review and acceptance.

## Official guidance

- https://f-droid.org/docs/Inclusion_Policy/
- https://f-droid.org/docs/Submitting_to_F-Droid_Quick_Start_Guide/
- https://f-droid.org/docs/Inclusion_How-To/
