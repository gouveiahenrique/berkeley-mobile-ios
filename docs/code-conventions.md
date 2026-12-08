<!-- steering-agent-last-run: 2026-12-08 18:43 UTC -->
# Code Conventions (observed)

## Naming
- App types use the `BM` prefix: `BMGym`, `BMLibrary`, `BMDiningHall`, `BMError`, `BMConstants`, `BMColor`, `BMFont`, `BMLocationManager`.
- Data sources: `<Feature>DataSource`; view models: `<Feature>ViewModel`; SwiftUI views: `<Feature>View`.
- Extensions are in files named `Type+Extension.swift` / `+Ext` / `+Extensions` under `Utils/`.
- File-level constants use a `k` prefix (`kGymsEndpoint`, `kDataSources`, `kLatestLaunchedVersionKey`), `fileprivate`.
- Item capabilities are small protocols prefixed `Has` (`HasName`, `HasLocation`, `HasImage`, …) in `Data/ItemProtocols/`.

## Patterns
- MVVM-style: `ObservableObject` view models with `@Published`; DI via FactoryKit (`Container` extensions, `.shared` / `.singleton` scopes, `@Injected`).
- Singletons: `DataManager.shared`, `BMLocationManager.shared`, `BMNetworkingManager.shared`.
- Newer code uses `async/await` (`BMNetworkingManager`, `@MainActor` closures in the container); older `DataSource` code uses completion handlers.
- SwiftUI embedded in UIKit through `UIHostingController`.
- `// MARK: -` sections for organizing extensions/delegates; doc comments (`///`) on public helpers.
- Debug-only code wrapped in `#if DEBUG`.
- File headers use the Xcode template comment block.
- Lint/format configuration (e.g. SwiftLint): Not found in codebase.
