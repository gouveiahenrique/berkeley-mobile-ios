# Testing Standards

- Test targets: not found in `berkeley-mobile.xcodeproj/project.pbxproj` (no occurrence of "Tests").
- Test source files: none found among tracked files outside `Pods/`.
- CodeGraph blast-radius output reported "no tests found within 3 caller hops" for the inspected symbols (`DataManager`, `BMNetworkingManager`, `BMError`, `BMConstants`, `GymDataSource`, `NewsDataViewModel`).
- Test frameworks, fixtures, mocks, naming conventions, UI/e2e tests, CI test execution: Not found in codebase.
- Debug-only tooling: `DebugView`/`DebugViewModel` (compiled under `#if DEBUG`), opened by shaking the device in `TabBarController`.
- SwiftUI `#Preview` is used in the widget (`GymOccupancyWidget.swift`).
