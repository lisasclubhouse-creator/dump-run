DUMP RUN — Phone-first installable web game

CONTENTS
- index.html: complete game
- manifest.webmanifest: installable app metadata
- service-worker.js: offline caching
- icon-192.png and icon-512.png: Android app icons
- icon.svg: vector icon

TO INSTALL ON ANDROID
1. Publish these files to an HTTPS static website.
2. Open the website in Chrome on your Android phone.
3. Tap the three-dot menu, then "Install app" or "Add to Home screen".
4. Launch DUMP RUN from the new home-screen icon.

The first visit needs an internet connection. After the service worker caches the files, the game can launch offline.

This is a Progressive Web App (PWA), not an APK. It does not require a Play Store account.
