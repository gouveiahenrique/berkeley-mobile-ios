# Repository Structure

## Top level
| Path | Contents |
|---|---|
| `berkeley-mobile/` | Main iOS app source |
| `BerkeleyMobileWidget/` | WidgetKit extension (`BerkeleyMobileWidgetBundle.swift`, `GymOccupancyWidget.swift`, assets, `Info.plist`) |
| `berkeley-mobile.xcodeproj/` | Xcode project; shared scheme `berkeley-mobile` |
| `berkeley-mobile.xcworkspace/` | Workspace (CocoaPods) |
| `Podfile`, `Podfile.lock`, `Pods/` | CocoaPods dependencies (`Pods/` is committed) |
| `README.md`, `CONTRIBUTING.md`, `LICENSE.md` | Project docs |
| `app_preview_images/` | README screenshots |
| `.git.bfg-report/` | Tracked BFG cleanup report |

## `berkeley-mobile/` modules
| Folder | Responsibility (from file contents) |
|---|---|
| `AppDelegate*.swift`, `SceneDelegate.swift`, `TabBarController.swift`, `MainContainerViewController.swift` | App lifecycle, tab root, Home container |
| `BerkeleyMobile+Injection.swift` | Factory `Container` registrations |
| `Assets/` | `Colors/` (`BMColor` extensions per feature), `Fonts.swift`, Apercu `.otf` fonts |
| `Common/` | Reusable views (`BMActionButton`, `BMAlert`, `CardView`, `DetailView/`, `FilterView/`, `Images/ImageLoader.swift`, `ReviewPrompter`) |
| `Data/` | `DataManager`, `DataSource` protocol, `BMNetworkingManager`, `BMLocationManager`, `BMEventManager`, `BMConstants`, `BMError`, `ItemProtocols/` (`HasName`, `HasLocation`, `SearchItem`, ...) |
| `Drawer/` | Drawer view controllers and delegates |
| `Home/` | `Dining/`, `Fitness/` (incl. `GymOccupancy/`), `Guides/`, `Libraries/`, `Map/`, `Search/`, `Home Drawer/`, `HomeViewModel` |
| `Events/` | Events list/calendar views and `EventDataSource/EventsViewModel` |
| `Today/` | Today tab; `Tiles/News Tile`, `Tiles/Weather Tile` |
| `Safety/` | Safety tab views and `SafetyViewModel` |
| `Resources/` | Resources tab views and `ResourcesViewModel` |
| `FeedbackForm/` | Feedback form presenter, view, view model |
| `Debug/` | `DebugView`, `DebugViewModel` (injected under `#if DEBUG`) |
| `Utils/` | Extensions (`Date`, `String`, `UIView`, ...), `AtomicDictionary`, `WeeklyHours`, `Logger+Ext` |

## Dependencies and boundaries
- Feature folders reach data through `DataManager`/`DataSource` implementations (`MapDataSource`, `LibraryDataSource`, `GymDataSource`), through `BMNetworkingManager` (safety logs, resource categories), or directly through `Firestore.firestore()` inside view models (`DiningHallsViewModel`, `EventsViewModel`, `GuidesViewModel`, `NewsDataViewModel`, `FeedbackFormViewModel`, `GymOccupancyViewModel`).
- The widget target uses `GymOccupancyViewModel` and `BMFont` from the app sources (referenced in `GymOccupancyWidget.swift`); target membership of those files was not inspected.
- Test directories: Not found in codebase.
