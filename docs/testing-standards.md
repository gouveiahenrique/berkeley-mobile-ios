<!-- steering-agent-last-run: 2026-12-01 18:16 UTC -->
# Testing Standards

## Findings
- The Xcode project defines two native targets: `berkeley-mobile` and `BerkeleyMobileWidgetExtension`. No unit-test or UI-test target was found in `project.pbxproj` (zero matches for `XCTest` / `unit-test`).
- The shared scheme `berkeley-mobile.xcscheme` has an empty `<Testables>` block.
- No test directories or files matching `*Tests*` were found outside `Pods/`.
- CodeGraph reported "no tests found within 3 caller hops" for the data-layer symbols queried (`fetchAll`, `fetchIfNecessary`, `fetch`, `BMError`).

## Testing frameworks, fixtures, mocks, naming conventions
Not found in codebase.

## Related non-test patterns
- SwiftUI previews with inline sample data exist (e.g. `BMDiningHall(...)` literals in `Home/Home Drawer/BMHomeSectionListView.swift` and `HomeSectionListRowView.swift`; a preview in `Common/BMCachedAsyncImageView.swift`). These are preview fixtures, not tests.
- A `DebugView` / `DebugViewModel` (`Debug/`) is presented on shake under `#if DEBUG` in `TabBarController`.
