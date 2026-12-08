<!-- steering-agent-last-run: 2026-12-08 18:43 UTC -->
# Repository Structure

## Top level
- `berkeley-mobile/` — main app target sources (174 Swift files).
- `BerkeleyMobileWidget/` — WidgetKit extension (`BerkeleyMobileWidgetBundle.swift`, `GymOccupancyWidget.swift`, assets, `Info.plist`).
- `berkeley-mobile.xcodeproj/`, `berkeley-mobile.xcworkspace/` — Xcode project/workspace; shared scheme `berkeley-mobile`.
- `Podfile`, `Podfile.lock`, `Pods/` — CocoaPods dependencies (Pods directory is tracked in git).
- `README.md`, `CONTRIBUTING.md`, `LICENSE.md`, `app_preview_images/`, `.git.bfg-report/`.

## berkeley-mobile/ modules
| Path | Responsibility (from code) |
|---|---|
| `AppDelegate*.swift`, `SceneDelegate.swift`, `TabBarController.swift`, `MainContainerViewController.swift` | App lifecycle, root tab bar, home container |
| `BerkeleyMobile+Injection.swift` | FactoryKit `Container` registrations for view models |
| `Data/` | `DataManager`, `DataSource` protocol, `BMNetworkingManager`, `BMLocationManager`, `BMEventManager`, `BMConstants`, `BMError`; `ItemProtocols/` (`HasName`, `HasLocation`, `SearchItem`, …); `PropertyWrappers/` |
| `Home/` | `HomeView`/`HomeViewModel`; subfolders `Map`, `Dining`, `Fitness` (incl. `GymOccupancy`), `Libraries`, `Guides`, `Search`, `Home Drawer`; per-feature `*DataSource` folders |
| `Today/` | `TodayView`, tile layout, `Tiles/News Tile`, `Tiles/Weather Tile` |
| `Safety/` | Safety log list/map views and `SafetyViewModel` |
| `Resources/` | Resource categories views and `ResourcesViewModel` |
| `Events/` | Events/calendar views, `EventDataSource/` |
| `Drawer/` | UIKit drawer controllers and delegates |
| `Common/` | Shared UI components (`CardView`, `BMAlert`, `ReviewPrompter`, `FilterView/`, `DetailView/`, `Images/`) |
| `FeedbackForm/` | Feedback form presenter, view, view model |
| `Debug/` | `DebugView`, `DebugViewModel` |
| `Utils/` | Extensions and helpers (`AtomicDictionary`, `Date+Extension`, `WeeklyHours`, …) |
| `Assets*`, `Resources`-style files | `Assets.xcassets`, `Assets/Fonts`, `Assets/Colors`, `Base.lproj`, `Info.plist`, entitlements |

## Dependency boundaries observed
- Views and view models obtain collaborators via `@Injected(\.name)` (FactoryKit).
- `DataManager` depends on `DataSource` types (`MapDataSource`, `LibraryDataSource`, `GymDataSource`); `BMNetworkingManager` is used by `SafetyViewModel` and `ResourcesViewModel`.
- The widget target has its own source folder and a separate Podfile target.
