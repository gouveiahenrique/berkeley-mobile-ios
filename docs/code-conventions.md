# Code Conventions (observed)

## Naming
- App-specific types use a `BM` prefix: `BMConstants`, `BMError`, `BMNetworkingManager`, `BMLocationManager`, `BMEventManager`, `BMColor`, `BMFont`, `BMGym`, `BMLibrary`, `BMActionButton`.
- Feature view models end in `ViewModel` (`HomeViewModel`, `SafetyViewModel`, `EventsViewModel`); data fetchers end in `DataSource` (`GymDataSource`).
- Capability protocols are named `Has...`/`Can...` (`HasName`, `HasLocation`, `HasOpenTimes`, `CanFavorite`) in `Data/ItemProtocols/`.
- Extension files are named `Type+Extension.swift` / `Type+Extensions.swift` / `Type+Ext.swift` (`Date+Extension.swift`, `UIView+Extensions.swift`, `Logger+Ext.swift`).
- Color extensions are split per feature (`Colors+Event.swift`, ...).
- Firestore collection names are file-private constants prefixed `k` (`kGymsEndpoint`, `kLibrariesEndpoint`).

## File organization
- Folders are grouped by feature (`Home/Dining`, `Home/Fitness`, `Events`, `Safety`, `Today`), with `*DataSource/` subfolders holding models and fetch logic.
- `// MARK: -` section comments and Xcode file header comments are used throughout.

## Patterns
- Singletons via `static let shared` (`DataManager`, `BMNetworkingManager`, `BMLocationManager`).
- Dependency injection through Factory `Container` extensions and `@Injected(\.name)`.
- UIKit shell with SwiftUI screens hosted in `UIHostingController`; some SwiftUI views are paired with `ObservableObject`-style view models (`*ViewModel`).
- Swift concurrency (`async throws`, `Task`, `@MainActor` factories) is used in newer files; completion-handler/`DispatchGroup` code is used in `DataManager` and the `DataSource` implementations.
- Debug-only code is guarded with `#if DEBUG`.
- Linter/formatter configuration (e.g. SwiftLint): Not found in codebase.
