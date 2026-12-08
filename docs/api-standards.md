<!-- steering-agent-last-run: 2026-12-08 18:43 UTC -->
# API and Communication Standards

Mobile client; no server code in the repository. Statements below describe the client networking layer.

## Backend: Cloud Firestore
- README: data comes from Google Cloud Firestore; production key and `GoogleService-Info.plist` are not in the repository.
- Two access patterns exist in code:
  1. **`DataSource` protocol** (`Data/DataSource.swift`): `static func fetchItems(_ completion:)` plus `static var fetchDispatch: DispatchGroup`. Implementations call `Firestore.firestore().collection(...).getDocuments` and parse `[String: Any]` dictionaries manually: `MapDataSource` ("Map Marker"), `LibraryDataSource` ("Libraries"), `GymDataSource` ("Gyms"), `GymClassDataSource` ("Gym Classes"). `DataManager` (`kDataSources`: Map, Library, Gym) caches results in an `AtomicDictionary` and uses `fetchInterval` of 3600 s in `fetchIfNecessary()`.
  2. **`BMNetworkingManager`** (`Data/BMNetworkingManager.swift`): async/throwing `fetchSafetyLogs()` and `fetchResourcesCategories()`, decoding with `doc.data(as:)` (`BMSafetyLog`, `BMResourceCategory`); collection names in `BMConstants` ("Safety Logs", "Resource Categories").
- Field names read in data sources include `name`, `description`, `address`, `phone`, `picture`, `latitude`, `longitude`, `open_close_array`, `link`, `tag`.

## Other communication
- Image/icon download: `URLSession.shared` in `Common/Images/ImageLoader.swift` and `Home/Dining/MenuItemIconCacheManager.swift`.
- Push: Firebase Cloud Messaging; token posted via `NotificationCenter` name `FCMToken`; subscribes to topic `all` (`AppDelegate.swift`).
- Location updates broadcast with `Notification.Name.locationUpdated` (`BMLocationManager`).
- Widget reads Firestore itself (`Firebase/Firestore` pod on widget target).

## Errors
- Data sources log with `print("[Error @ ...]")` and, in `GymDataSource`, `LibraryDataSource`, `GymClassDataSource`, return without calling the completion on error.
- `BMError` (`LocalizedError`) covers calendar errors only.
- Authentication in repository code (Firebase Auth / GoogleSignIn pods declared; usage not verified in this run): Not found in inspected areas.
