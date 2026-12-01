<!-- steering-agent-last-run: 2026-12-01 18:16 UTC -->
# Technical Overview

## Repository classification
- Type: Mobile application (iOS), with a WidgetKit extension target.
- Language: Swift (`SWIFT_VERSION = 5.0` in `berkeley-mobile.xcodeproj/project.pbxproj`).
- UI frameworks: UIKit (`AppDelegate`, `SceneDelegate`, `TabBarController`, `MapViewController`) and SwiftUI (`TodayView`, `SafetyView`, `ResourcesView`, hosted via `UIHostingController` in `berkeley-mobile/TabBarController.swift`).
- Deployment targets found in the project file: `IPHONEOS_DEPLOYMENT_TARGET` values 13.0, 17.0 and 18.0 appear across build configurations.

## Purpose (from evidence)
`README.md` describes Berkeley Mobile as the official iOS app of the ASUC OCTO, providing library and gym information, dining hall menus and campus resources. The code implements tabs for Today, Map/Home, Safety and Resources.

## Targets
Defined in `berkeley-mobile.xcodeproj`:
- `berkeley-mobile` (app; product `Berkeley.app` per the shared scheme `berkeley-mobile.xcscheme`).
- `BerkeleyMobileWidgetExtension` (sources in `BerkeleyMobileWidget/`: `BerkeleyMobileWidgetBundle.swift`, `GymOccupancyWidget.swift`).

## Dependencies
CocoaPods (`Podfile`, `Podfile.lock`, `Pods/`):
- App target: `Firebase/Analytics`, `Firebase`, `FirebaseMessaging`, `Firebase/Firestore`, `Firebase/Auth`, `GoogleSignIn`.
- Widget target: `Firebase/Firestore`.

Swift Package Manager (`XCRemoteSwiftPackageReference` entries in `project.pbxproj`):
- `Factory` (`https://github.com/hmlongco/Factory.git`), imported as `FactoryKit`.
- `Glur` (`https://github.com/joogps/Glur.git`).

System frameworks imported in the code include MapKit, EventKit, UserNotifications.

## Runtime architecture
- Entry point: `@UIApplicationMain class AppDelegate` (`berkeley-mobile/AppDelegate.swift`). On launch it calls `FirebaseApp.configure()`, increments an app-launch counter in `UserDefaults`, runs `checkForUpdate()` (migrations), `DataManager.shared.fetchAll()`, `BMLocationManager.shared.requestLocation()`, and registers for remote notifications (FCM via `Messaging`). It subscribes to the FCM topic `"all"`.
- Scene: `SceneDelegate` creates a `UIWindow` whose root is `TabBarController`; on foreground it calls `DataManager.shared.fetchIfNecessary()`.
- Dependency injection: `Container` extensions in `berkeley-mobile/BerkeleyMobile+Injection.swift` (FactoryKit) with `@Injected` / `@InjectedObservable` property wrappers.
- Data layer: see `docs/api-standards.md`.
- Persistence: `UserDefaults` (version tracking, launch count), Firestore persistence cache (cleared in `AppDelegate+Migration.swift`). Further persistence mechanisms were not inspected in detail.
- Push notifications: tapping a notification selects tab index 2 of `TabBarController`.
- Debug: `DebugView` is presented on shake inside `#if DEBUG` in `TabBarController`.

## Configuration and secrets
`berkeley-mobile/GoogleService-Info.plist` is listed in `.gitignore`; `README.md` states the production backend key and plist are not included in the repository.

## Build/deploy tooling
No CI configuration (e.g. `.github/`) and no Fastlane files were found in the inspected repository areas.
