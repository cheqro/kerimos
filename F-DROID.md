# F-Droid preparation

Kerimos is intended to be submitted to the official F-Droid repository.

## Current status

- [x] Public source repository
- [x] MIT license
- [x] Basic English and French Fastlane listing metadata
- [x] GitHub Actions workflow added to generate the Android project with Expo Prebuild and compile debug/release APK variants
- [ ] Run and verify the Android workflow successfully
- [ ] Review the generated Android project and commit it to the source repository
- [ ] Verify and commit the npm dependency lockfile
- [ ] Verify every runtime and build dependency license
- [ ] Build a release APK from a clean checkout using command-line tools
- [ ] Test installation and basic functionality on Android
- [ ] Create a signed release tag and source archive
- [ ] Prepare and validate the F-Droid metadata recipe in the fdroiddata repository
- [ ] Submit a merge request to F-Droid and address maintainer feedback

## Run the Android preparation workflow

1. Open the repository's **Actions** tab.
2. Select **Generate Android native project**.
3. Select **Run workflow** on the `main` branch.
4. Wait for the workflow to finish.
5. Download the `kerimos-android-debug` artifact to test the app on an Android device.
6. Review the `chore/android-prebuild` branch. It should contain the generated Android Gradle project and `package-lock.json`.

The workflow also uploads an unsigned release APK for diagnostic purposes. It is not a signed, publishable release and is not an F-Droid submission.

## Important

The current app is an Expo-managed React Native project. Adding the workflow does not mean that the generated native project has already been built or verified. The workflow must complete successfully, and its generated files and dependencies must be reviewed before Kerimos can be considered ready for F-Droid.

F-Droid must build the app from source. An APK or AAB produced only by a remote build service is not a substitute for a verifiable source build.

No submission has been made to F-Droid. Inclusion is subject to F-Droid's review and acceptance.

## Official guidance

- https://f-droid.org/docs/Inclusion_Policy/
- https://f-droid.org/docs/Submitting_to_F-Droid_Quick_Start_Guide/
- https://f-droid.org/docs/Inclusion_How-To/
