<!-- steering-agent-last-run: 2026-12-08 18:43 UTC -->
# Definition of Done

Every task is only complete when all commands below pass with zero errors.
Before marking any task complete, run each command in order, wait for it to finish, and paste the full terminal output in your response. A task without this output is incomplete.

## Commands

```bash
# Install dependencies (Podfile)
pod install

# Lint: no lint tool or script found in the repository (Not found in codebase)

# Tests: no test target found in the repository (Not found in codebase)

# Build (workspace and shared scheme "berkeley-mobile")
xcodebuild -workspace berkeley-mobile.xcworkspace -scheme berkeley-mobile -destination 'generic/platform=iOS Simulator' build
```

## Rules
- Run all commands even if an earlier one fails.
- Do not suppress, skip, or ignore any failure.
- Fix the root cause and re-run from step 1 until all commands pass.
- If a command is not applicable for the change, explain why.
