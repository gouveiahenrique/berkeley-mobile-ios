# API and Communication Standards

Repository type: mobile client. The repository defines no server routes; this document covers the networking layer and external integrations.

## Backend: Cloud Firestore
The app reads Firestore collections through the Firebase SDK (`Firestore.firestore()`). Collections found in source:

| Collection | Location |
|---|---|
| `Gyms` | `GymDataSource` |
| `Gym Classes` | `GymClassDataSource` |
| `Libraries` | `LibraryDataSource` |
| `Map Marker` | `MapDataSource` |
| `Guides` | `GuidesViewModel` |
| `Dining Halls V2`, `Dining Halls` | `DiningHallsViewModel` |
| `Events` | `EventsViewModel` |
| `Gym Occupancy Meters` | `GymOccupancyViewModel.Constants` |
| `Safety Logs`, `Resource Categories` | `BMConstants`, read by `BMNetworkingManager` |
| `Feedback Form Config` (doc `config-data`), `Feedback Responses` | `FeedbackFormViewModel` (reads config, writes responses by document id) |
| News collection (constant `kNewsDataEndpoint`) | `NewsDataViewModel` |

## Patterns
- `DataSource` protocol (`Data/DataSource.swift`): `static func fetchItems(_:)` with `completionHandler = ([Any]) -> Void`, plus a static `fetchDispatch: DispatchGroup`. `DataManager` fetches `MapDataSource`, `LibraryDataSource`, `GymDataSource` once per source and caches results in an `AtomicDictionary`; `fetchInterval` is 3600 seconds (`fetchIfNecessary`).
- `BMNetworkingManager.shared` exposes `async throws` methods `fetchSafetyLogs()` and `fetchResourcesCategories()`, decoding with `data(as:)`, dropping documents that fail to decode (`compactMap { try? ... }`), and sorting results.
- Several view models use `async` Firestore calls directly with `try?` (e.g. `DiningHallsViewModel`, `NewsDataViewModel`, `EventsViewModel`).
- Legacy `DataSource` implementations parse `[String: Any]` dictionaries by key (e.g. `GymDataSource.parseGym` reads `name`, `description`, `address`, `phone`, `picture`, `open_close_array`, `link`, `latitude`, `longitude`).

## Errors
- Firestore errors in `DataSource` implementations are printed with `print("[Error @ ...]")`.
- `BMError` (`Data/BMError.swift`) is a `LocalizedError` enum for calendar operations only.
- `os.Logger` extension in `Utils/Logger+Ext.swift`.

## Other integrations
- Firebase Messaging: topic `"all"` subscription, `FCMToken` notification posted (`AppDelegate`).
- WeatherKit: `WeatherService.shared` in `WeatherDataViewModel`.
- `URLSession.shared` for image loading (`ImageLoader`, `MenuItemIconCacheManager`).
- Authentication: Firebase Auth and GoogleSignIn are in the `Podfile`; usage in app sources was not confirmed in inspected areas.
- Authorization, request validation, API versioning contracts: Not found in codebase.
- Credentials (`GoogleService-Info.plist`, `Secrets.swift`) are git-ignored.
