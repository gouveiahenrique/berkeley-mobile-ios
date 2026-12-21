# Definition of Done

Every task is only complete when all commands below pass with zero errors.

Before marking any task complete, run each command in order, wait for it to finish, and paste the full terminal output in your response. A task without this output is incomplete.

## Commands

This repository has no `package.json` or `pyproject.toml`. It has the workspace `berkeley-mobile.xcworkspace` with shared scheme `berkeley-mobile` (`berkeley-mobile.xcodeproj/xcshareddata/xcschemes/berkeley-mobile.xcscheme`).

```bash
# Lint: Not found in codebase (no SwiftLint or other lint configuration)

# Tests: Not found in codebase (no test targets)

# Build
xcodebuild -workspace berkeley-mobile.xcworkspace -scheme berkeley-mobile -destination 'generic/platform=iOS Simulator' build
```

## Rules
- Run all commands even if an earlier one fails.
- Do not suppress, skip, or ignore any failure.
- Fix the root cause and re-run from step 1 until all commands pass.
- If a command is not applicable for the change, explain why.
