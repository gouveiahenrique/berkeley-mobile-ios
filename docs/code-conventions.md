<!-- steering-agent-last-run: 2026-12-01 18:16 UTC -->
# Code Conventions

Observed in the inspected files; no linter/formatter config (`.swiftlint.yml`, etc.) was found.

## Naming
- App-owned types use the `BM` prefix: `BMConstants`, `BMError`, `BMNetworkingManager`, `BMEventManager`, `BMLocationManager`, `BMSafetyLog`, `BMDiningHall`, `BMAlert`, `BMColor`, `BMFont`.
- Protocol names for item capabilities use `Has*` / `Can*`: `HasName`, `HasLocation`, `HasOpenTimes`, `CanFavorite` (`Data/ItemProtocols/`).
- File-private endpoint/config constants use the `k` prefix: `kDataSources`, `kGuidesEndpoint`, `kNewsDataEndpoint`, `kGymClassesEndpoint`, `kLatestLaunchedVersionKey`.
- Extensions are in files named `Type+Extension.swift`, `Type+Extensions.swift`, or `Type+Ext.swift` under `Utils/`; `AppDelegate+Migration.swift` is a feature-specific extension file.
- View models are named `*ViewModel`; SwiftUI views `*View`; UIKit controllers `*ViewController`.

## File organization
- Feature folders (`Home/`, `Today/`, `Safety/`, `Resources/`, `Events/`, `FeedbackForm/`) contain views and view models together (e.g. `Safety/SafetyViewModel.swift` also holds the `BMSafetyLog` model).
- Section separators use `// MARK: -` comments.
- Files carry Xcode-style header comments (file name, author, copyright "ASUC OCTO").

## Patterns
- Singletons via `static let shared` (`DataManager`, `BMNetworkingManager`, `BMLocationManager`).
- Dependency injection with FactoryKit `Container` extensions (`.shared` / `.singleton` scopes) and `@Injected` / `@InjectedObservable` (`BerkeleyMobile+Injection.swift`).
- Both callback-based (`DataSource.fetchItems`) and `async/await` (`BMNetworkingManager`, `BMEventManager`) asynchronous styles are present.
- UIKit shell with SwiftUI screens hosted through `UIHostingController`.
- Localized error messages via `NSLocalizedString` in `BMError`.
- Debug-only code is wrapped in `#if DEBUG`.
- Version-gated migrations in `AppDelegate+Migration.swift` (comment states old migrations are not to be trimmed).
- Adding a new global data source: append to `kDataSources` in `DataManager.swift` (per the doc comment there).
