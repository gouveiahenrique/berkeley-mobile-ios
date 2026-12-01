<!-- steering-agent-last-run: 2026-12-01 18:16 UTC -->
# Definition of Done

Every task is only complete when all commands below pass with zero errors.
Before marking any task complete, run each command in order, wait for it to finish, and paste the full terminal output in your response. A task without this output is incomplete.

## Discovery notes
- No `package.json` or `pyproject.toml` exists; build tooling is Xcode/CocoaPods (`Podfile`, `berkeley-mobile.xcworkspace`, shared scheme `berkeley-mobile`).
- Lint: no SwiftLint or other lint configuration was found in the repository. No lint command is defined.
- Tests: the shared scheme has an empty `<Testables>` block and no test target exists, so `xcodebuild test` has no tests to run.
- The `xcodebuild` commands below are composed from the workspace and scheme names found in the repository; they are not defined as scripts in the repository. They require macOS with Xcode, and `berkeley-mobile/GoogleService-Info.plist` (git-ignored) must be present locally.

## Commands
```bash
# Install dependencies
pod install

# Build
xcodebuild -workspace berkeley-mobile.xcworkspace -scheme berkeley-mobile -destination 'generic/platform=iOS Simulator' build

# Test (scheme currently has no testables)
xcodebuild -workspace berkeley-mobile.xcworkspace -scheme berkeley-mobile -destination 'platform=iOS Simulator,name=iPhone 15' test
```

## Rules
- Run all commands even if an earlier one fails.
- Do not suppress, skip, or ignore any failure.
- Fix the root cause and re-run from step 1 until all commands pass.
- If a command is not applicable for the change, explain why.
