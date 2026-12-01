<!-- steering-agent-last-run: 2026-12-01 18:16 UTC -->
# API and Communication Standards

Repository type is a mobile client; this document covers its networking layer. The repository does not implement server endpoints.

## Backend
The application reads from Google Cloud Firestore (`README.md`; `import Firebase` / `Firestore.firestore()` in the sources). No REST/GraphQL client was found in the inspected areas; Firestore calls use `db.collection(...).getDocuments()`.

## Firestore collections referenced in code
| Collection name | Defined in |
|---|---|
| `"Safety Logs"`, `"Resource Categories"` | `BMConstants` (`Data/BMConstants.swift`), read by `BMNetworkingManager` |
| `"Daily Cal News"` | `Today/Tiles/News Tile/NewsDataViewModel.swift` (`kNewsDataEndpoint`) |
| `"Feedback Form Config"` (`kFeedbackFormConfigEndpoint`); responses collection named by `kFeedbackResponsesCollection` (value not inspected) | `FeedbackForm/FeedbackFormViewModel.swift` |
| `"Guides"` | `Home/Guides/GuidesViewModel.swift` |
| `"Gym Classes"` | `Home/Fitness/GymClassDataSource/GymClassDataSource.swift` |
| Gyms, libraries, map, dining halls, dining additional data, events, gym occupancy | `kGymsEndpoint`, `kLibrariesEndpoint`, `kMapEndpoint`, `kDiningHallEndpoint`, `kDiningHallAdditionalDataEndpoint`, `kEventsDataServiceEndpoint`, `Constants.gymOccupancyCollectionName` (string values not inspected) |

## Access patterns observed
1. **`DataSource` protocol** (`Data/DataSource.swift`): `static func fetchItems(_ completion:)` and `static var fetchDispatch: DispatchGroup`. Implemented by `MapDataSource`, `LibraryDataSource`, `GymDataSource`, `GymClassDataSource`. Callback-based.
2. **`DataManager`** (`Data/DataManager.swift`): singleton; fetches sources listed in `kDataSources` (`MapDataSource`, `LibraryDataSource`, `GymDataSource`), caches results in an `AtomicDictionary` keyed by type name, re-fetches via `fetchIfNecessary()` only when `fetchInterval` (3600 s) has elapsed.
3. **`BMNetworkingManager`** (`Data/BMNetworkingManager.swift`): `async throws` methods `fetchSafetyLogs()` and `fetchResourcesCategories()`; decode with `document.data(as:)` using `compactMap { try? ... }` (undecodable documents are dropped) and sort results.
4. **View-model direct access**: several view models (`NewsDataViewModel`, `GuidesViewModel`, `DiningHallsViewModel`, `EventsViewModel`, `FeedbackFormViewModel`, `GymOccupancyViewModel`) call Firestore themselves, using `async/await`.

## Models and contracts
Models are Swift `Codable` types decoded from Firestore, e.g. `BMSafetyLog` with `CodingKeys` mapping `date` ↔ `"date_time"` (`Safety/SafetyViewModel.swift`).

## Writes
`FeedbackFormViewModel` writes feedback responses to Firestore (`db.collection(kFeedbackResponsesCollection)`).

## Authentication
`Firebase/Auth` and `GoogleSignIn` are declared in the `Podfile`; `GoogleSignIn` is imported in `AppDelegate.swift`. Sign-in flows were not inspected.

## Errors
- `BMError` (`Data/BMError.swift`) is a `LocalizedError` enum covering calendar errors only (4 cases).
- Firestore fetch failures in view models use `try?` or `try`; handling varies per call site.

## Push notifications
FCM through `FirebaseMessaging`; `AppDelegate` is `MessagingDelegate` and posts a `Notification.Name("FCMToken")` on token receipt.

## Other external integrations
EventKit (calendar add/remove, `BMEventManager`), CoreLocation/MapKit (`BMLocationManager`, `MapViewController`). A weather tile exists (`Today/Tiles/Weather Tile`); its data source was not inspected.
