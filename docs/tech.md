# Technical Overview

## Repository classification
- Type: Mobile application (iOS) with a WidgetKit app extension.
- Languages: Swift (`SWIFT_VERSION = 5.0` in `berkeley-mobile.xcodeproj/project.pbxproj`). Third-party code under `Pods/` includes Objective-C (e.g. `Pods/AppAuth`).
- UI frameworks: UIKit (`AppDelegate`, `SceneDelegate`, `TabBarController`, `MapViewController`) and SwiftUI (`TodayView`, `SafetyView`, `ResourcesView`, hosted via `UIHostingController` in `TabBarController`).
- Deployment targets in the project file: `IPHONEOS_DEPLOYMENT_TARGET` values 13.0, 17.0 and 18.0 appear in different build configurations.

## Purpose (from README.md)
Official repository for the Berkeley Mobile iOS app, a product of ASUC OCTO. The README describes library, gym, dining hall and campus resource information. License: ECL 2.0 (`LICENSE.md`).

## Targets
- `berkeley-mobile` (product type application; bundle id `org.asuc.ASUC`).
- `BerkeleyMobileWidgetExtension` (product type app-extension; bundle id `org.asuc.ASUC.BerkeleyMobileWidget`), source in `BerkeleyMobileWidget/`. Defines `GymOccupancyWidget` (`StaticConfiguration`, `.systemSmall`) showing RSF and Stadium gym occupancy.
- Test targets: Not found in codebase.

## Dependencies
- CocoaPods (`Podfile`): `Firebase/Analytics`, `Firebase`, `FirebaseMessaging`, `Firebase/Firestore`, `Firebase/Auth`, `GoogleSignIn` for the app target; `Firebase/Firestore` for the widget target. `use_frameworks!` is set.
- Swift Package Manager (`project.pbxproj`): `https://github.com/hmlongco/Factory.git` (imported as `FactoryKit`) and `https://github.com/joogps/Glur.git`.
- Apple frameworks observed in source: MapKit, WeatherKit (`WeatherDataViewModel`), WidgetKit, UserNotifications, `os.Logger`.

## Runtime architecture
- Entry point: `AppDelegate` (`@UIApplicationMain`). On launch it calls `FirebaseApp.configure()`, `checkForUpdate()`, `DataManager.shared.fetchAll()`, `BMLocationManager.shared.requestLocation()`, sets Firebase Messaging and `UNUserNotificationCenter` delegates, requests notification authorization and registers for remote notifications. It subscribes to the FCM topic `"all"`.
- Root view controller: `TabBarController` with four tabs: Home (`MainContainerViewController`), Today, Safety, Resources.
- Dependency injection: Factory `Container` extensions in `berkeley-mobile/BerkeleyMobile+Injection.swift` (view models and presenters, scoped `.shared` or `.singleton`), consumed with `@Injected`.
- Data backend: Cloud Firestore (README: "The application pulls data from Google Cloud Firestore"). `GoogleService-Info.plist` and `Secrets.swift` are listed in `.gitignore` and are not in the repository.
- Local migrations: `AppDelegate+Migration.swift` compares `CFBundleShortVersionString` with the `LatestLaunchedVersion` UserDefaults value and clears Analytics data and Firestore persistence for upgrades from versions below 10.0.1.
- Debug: `DebugView` is presented on shake inside `#if DEBUG` in `TabBarController`.

## Deployment / CI
- CI configuration (e.g. `.github`, Fastlane): Not found in inspected repository areas.
