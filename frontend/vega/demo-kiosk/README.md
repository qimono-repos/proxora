# Qimono demo-kiosk — Amazon Vega / Fire TV

Canonical project: frontend/vega/demo-kiosk. React Native source overlay, not yet an SDK-generated native project.

1. Install the official Vega SDK and CLI for a supported host and compatible device OS.
2. In a separate temporary directory run:
   ```sh
   vega project generate --template helloWorld --name demo-kiosk --packageId com.qimono.demokiosk --outputDir demo-kiosk
   ```
3. Copy App.tsx, slides/ and assets/ into the generated app, adjusting the app entry import to match the generated template if needed. Preserve its manifest.toml, native files and dependency lockfile.
4. Follow the SDK build/run guide to test on Vega Virtual Device and compatible Fire TV. Confirm TV remote focus, safe area, legibility, timer and offline behavior.
5. Once the actual Android listing is published, generate the QR locally and set qrImage in App.tsx. Verify scanning on a phone. Until then the lower-right box is explicitly a non-scannable placeholder.

Official guides: https://developer.amazon.com/docs/vega/latest/build-an-app and https://developer.amazon.com/docs/vega/latest/run-apps

The app advances every 12 seconds, with previous/pause/next controls. No SDK build or hardware test has been run. Vega is not interchangeable with every Android-based Fire OS device. This demo is isolated from the prediction engine.
