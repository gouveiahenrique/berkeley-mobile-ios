<!-- steering-agent-last-run: 2026-12-08 18:43 UTC -->
# Testing Standards

- Test targets: none found in `project.pbxproj` (native targets are only `berkeley-mobile` and `BerkeleyMobileWidgetExtension`).
- No `XCTest` / `import Testing` / `func test` occurrences found in `berkeley-mobile/` or `BerkeleyMobileWidget/`.
- Scheme `berkeley-mobile` has `buildForTesting = "YES"`, with no test bundle referenced.
- Mocks, fixtures, test utilities, naming conventions: Not found in codebase.
- Sample/preview data exists in production sources (e.g. `BMDiningHall` literals in dining sources, SwiftUI preview usage of `BMCachedAsyncImageView`); this is not test infrastructure.
- `BMLocationManager.notificationCenter` is a `static var`, but no test use was found.
