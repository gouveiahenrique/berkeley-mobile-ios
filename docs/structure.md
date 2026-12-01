<!-- steering-agent-last-run: 2026-12-01 18:16 UTC -->
# Repository Structure

## Top level
| Path | Contents |
|---|---|
| `berkeley-mobile/` | App target source |
| `BerkeleyMobileWidget/` | WidgetKit extension (`BerkeleyMobileWidgetBundle.swift`, `GymOccupancyWidget.swift`, `Assets.xcassets`, `Info.plist`) |
| `berkeley-mobile.xcodeproj`, `berkeley-mobile.xcworkspace` | Xcode project and CocoaPods workspace |
| `Podfile`, `Podfile.lock`, `Pods/` | CocoaPods dependencies |
| `app_preview_images/` | Screenshots referenced by `README.md` |
| `README.md`, `CONTRIBUTING.md`, `LICENSE.md` | Project documentation (license: ECL 2.0 per README) |

## `berkeley-mobile/` modules
| Folder | Responsibility (from file names/contents) |
|---|---|
| root files | `AppDelegate.swift`, `AppDelegate+Migration.swift`, `SceneDelegate.swift`, `TabBarController.swift`, `MainContainerViewController.swift`, `BerkeleyMobile+Injection.swift`, `Info.plist`, entitlements |
| `Data/` | `DataManager`, `DataSource` protocol, `BMNetworkingManager`, `BMEventManager`, `BMLocationManager`, `BMConstants`, `BMError`, `SortingFunctions`; `ItemProtocols/` (`HasName`, `HasLocation`, `SearchItem`, `CanFavorite`, ...), `PropertyWrappers/Display.swift` |
| `Home/` | Map and home drawer: `Dining/`, `Fitness/` (`GymDataSource`, `GymClassDataSource`, `GymOccupancy`), `Guides/`, `Libraries/`, `Map/` (`MapDataSource`, `MapViewController`), `Search/`, `Home Drawer/`, `HomeView`, `HomeViewModel` |
| `Today/` | Today tab: `TodayView`, tile layout, `Tiles/News Tile`, `Tiles/Weather Tile` |
| `Safety/` | Safety tab views and `SafetyViewModel` (contains `BMSafetyLog`) |
| `Resources/` | Resources tab views and `ResourcesViewModel` |
| `Events/` | Events/calendar views; `EventDataSource/EventsViewModel` |
| `FeedbackForm/` | `FeedbackFormView`, `FeedbackFormViewModel`, `FeedbackFormPresenter` |
| `Drawer/` | Drawer view controllers and delegates |
| `Common/` | Shared UI components (`BMAlert`, `CardView`, `BMCachedAsyncImageView`, `DetailView/`, `FilterView/`, `ReviewPrompter`, ...) |
| `Utils/` | Extensions (`Date+Extension`, `UIView+Extensions`, ...), `AtomicDictionary`, `WeeklyHours`, `DayOfWeek` |
| `Debug/` | `DebugView`, `DebugViewModel` |
| `Assets/`, `Assets.xcassets/` | Colors, fonts (`Fonts.swift`), images |

## Boundaries and dependencies
- `AppDelegate` → `DataManager` (singleton) → `DataSource` implementations (`MapDataSource`, `LibraryDataSource`, `GymDataSource`) listed in `kDataSources`.
- `SceneDelegate` → `TabBarController` → tab roots (`TodayView`, `MainContainerViewController`, `SafetyView`, `ResourcesView`).
- View models are provided through `Container` in `BerkeleyMobile+Injection.swift`.
- The widget target is a separate target with its own source folder; its Pod dependency is `Firebase/Firestore`.
- Test directories: Not found in codebase (see `docs/testing-standards.md`).
