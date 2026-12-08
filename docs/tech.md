<!-- steering-agent-last-run: 2026-12-08 18:43 UTC -->
# Technical Overview

## Classification
- Mobile application (iOS), Swift. Repository: `berkeley-mobile-ios`; README describes it as the official Berkeley Mobile iOS app (ASUC OCTO).
- Xcode project `berkeley-mobile.xcodeproj` / workspace `berkeley-mobile.xcworkspace`; targets: `berkeley-mobile` (application, product `Berkeley.app`) and `BerkeleyMobileWidgetExtension` (app extension).
- `SWIFT_VERSION = 5.0` in `project.pbxproj`. Deployment targets found in `project.pbxproj`: 13.0, 17.0 and 18.0 (per build configuration).

## Frameworks and dependencies
- UI: SwiftUI (`import SwiftUI` in 66 files) mixed with UIKit (66 files). SwiftUI views are hosted in UIKit via `UIHostingController` (`TabBarController.swift`, `MainContainerViewController.swift`). Map: `MapViewController` (MapKit).
- CocoaPods (`Podfile`): `Firebase/Analytics`, `Firebase`, `FirebaseMessaging`, `Firebase/Firestore`, `Firebase/Auth`, `GoogleSignIn` for target `berkeley-mobile`; `Firebase/Firestore` for the widget target.
- Swift Package Manager references in `project.pbxproj`: `https://github.com/hmlongco/Factory.git` (imported as `FactoryKit`) and `https://github.com/joogps/Glur.git`.

## Runtime architecture
- Entry: `AppDelegate` (`@UIApplicationMain`) calls `FirebaseApp.configure()`, `checkForUpdate()`, `DataManager.shared.fetchAll()`, `BMLocationManager.shared.requestLocation()`, registers for remote notifications and sets `Messaging` / `UNUserNotificationCenter` delegates. `SceneDelegate` creates `TabBarController`.
- `TabBarController` hosts four tabs: Home (`MainContainerViewController` → `HomeView` + `MapViewController`), Today (`TodayView`), Safety (`SafetyView`), Resources (`ResourcesView`).
- State: `ObservableObject` view models, created through FactoryKit `Container` extensions in `BerkeleyMobile+Injection.swift` and consumed with `@Injected`.
- Data: Cloud Firestore (see api-standards.md). Local persistence found: `UserDefaults` (`UserDefaults+Extension.swift`, `AppDelegate+Migration.swift`), Firestore offline persistence (cleared in `clearCache`).
- Native integrations found: CoreLocation (`BMLocationManager`), EventKit-based calendar handling (`BMEventManager`), Firebase Cloud Messaging push (topic `all`), WidgetKit (`GymOccupancyWidget`, reloaded from `FitnessView.swift` via `WidgetCenter`).
- Migrations: `AppDelegate+Migration.swift` stores `LatestLaunchedVersion` in `UserDefaults` and clears Analytics/Firestore caches when upgrading from a version below 10.0.1.
- Debug-only: shake gesture presents `DebugView` under `#if DEBUG` (`TabBarController`).

## Deployment
- App Store distribution is stated in README. CI/CD configuration: Not found in codebase.
- `GoogleService-Info.plist` is stated in README as not included in the repository.
