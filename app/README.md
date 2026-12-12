# TankScout Android app

The Android app wraps the full game (the repo's `index.html`) with Capacitor and ships it **inside the app**, so it plays offline. Nothing here changes the web version.

- Every push that changes the game or this folder builds automatically (`.github/workflows/android.yml`).
- Phone download: the "android-latest" release → `TankScout.apk` (or `TankScout-test.apk`).
- Google Play upload file: `TankScout-GooglePlay.aab` (built once the upload-key secrets are set).

Upload-key secrets (repo → Settings → Secrets and variables → Actions): `TS_KEYSTORE_BASE64`, `TS_KEYSTORE_PASSWORD`, `TS_KEY_ALIAS`, `TS_KEY_PASSWORD`. Never commit the key file.

App id: `ca.tankscout.fuelhunters`. Icons, splash and the 512px store icon (`store/play-icon-512.png`) come from the TankScout logo.
