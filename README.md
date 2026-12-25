# EchoBloom

**Turn a six-second sound into a flower. Invite someone else to grow its next generation.**

LightHouse × Serverpod · Challenge 02 · Superpowers in Your Pocket

## Serverpod Cloud deployment

Team NeuralX · EchoBloom

On Windows with Serverpod CLI installed, run **DEPLOY.cmd** from a clean checkout after restoring dependencies. Sign in through the official Serverpod Console and keep PostgreSQL enabled. For updates, use the same linked project. Open the web URL printed after successful deployment. The API URL serves method calls only.

## Run on this PC

Double-click **START.cmd**. The studio opens at [localhost:8082](http://localhost:8082/). An existing EchoBloom instance opens immediately. A cold start may take a minute. Leave the new console open during the demo. Use Ctrl+C in that console to stop a foreground launch.

This working copy uses the workspace Dart SDK and package cache under `../../work`. Keep that folder if you want to run it without installing Dart. PostgreSQL is managed by Serverpod. The API, Insights and web ports are 8080, 8081 and 8082. Use separate browser windows side by side so both remain visible.

## Fresh checkout or source ZIP

Extract the ZIP first. Use [Dart SDK](https://dart.dev/get-dart) 3.14.5 or compatible Dart 3.14.x on PATH. No Flutter SDK or Docker is needed to run the web client and this server. On Windows run START.cmd. For manual setup from the workspace root use these commands.

```sh
dart pub get
dart tool/setup.dart
cd echobloom_server
dart run bin/main.dart --apply-migrations
```

First run needs internet for packages and the embedded database. Setup creates random local credentials only if config/passwords.yaml is missing. Keep them local. Never commit that file, the .serverpod directory or a copy of the running database. The source ZIP intentionally excludes all three. A fresh run has illustrated examples and an empty shared table.

For schema changes use the matching Serverpod CLI 4.2.0 and its supported toolchain. Run `serverpod generate` and `serverpod create-migration` from echobloom_server. Never edit generated code. [Serverpod project setup](https://docs.serverpod.dev/concepts/cli/commands/create) · [Embedded PostgreSQL](https://docs.serverpod.dev/concepts/data-and-the-database/database/embedded-postgres).

## Three-minute live demo

| Time | Action and narration |
| --- | --- |
| 0:00–0:20 | Put the phone next to a laptop displaying Garden. “If you could leave a flower behind with just your voice, what would yours look like?” |
| 0:20–0:55 | Start recording on the phone. Allow mic access, hum steadily, then clap twice. Show the waveform, opening flower and trait bars. Explain how each sound changes the flower. |
| 0:55–1:20 | Give it a nickname and plant it. Point to the second screen as the flower arrives. Open the flower on that screen. |
| 1:20–2:10 | Invite a judge to cross-pollinate it. Record a different voice, then show the parent and child together. Ask which trait stayed the same. The outer petal count is inherited. |
| 2:10–2:40 | Plant the hybrid. Open Hybrids, follow the parent link and download the art. Show the five-number signature in the code. No audio file is uploaded. |
| 2:40–3:00 | “A room of strangers can grow a garden together without leaving a recording behind.” Suggest an event installation or a class activity. |

**Backup** — use Try a sample, Plant in garden, Cross-pollinate, Use sample. These are simulated measurements, clearly marked in the interface. Use a real microphone for the main demo.

## Real Android phone

A phone's localhost means the phone itself. Use the deployed HTTPS site, or connect a trusted Android test device over USB with authorized ADB debugging. When Android platform tools are installed and the phone is connected, run these on the laptop.

```sh
adb reverse tcp:8082 tcp:8082
adb reverse tcp:8080 tcp:8080
```

Open http://localhost:8082 in Chrome on the phone. Avoid a plain HTTP Wi-Fi address for mic capture. Check microphone permission, a quiet recording, a hum, a clap sequence, cancel, reload and publication to the laptop. To remove the mappings after testing run `adb reverse --remove tcp:8082` and `adb reverse --remove tcp:8080`. Physical-device validation is still required.

## Architecture and limits

- A responsive HTML/JS client uses Web Audio, Canvas and a rendering worker. The server serves the files from web/ and implements the gallery API. This is a browser client with a generated Dart client available for a future native application.
- listen.mjs samples a 2,048-point analyser. Autocorrelation estimates pitch, RMS measures relative level, transient count approximates rhythm, and spectral centroid approximates brightness. The color falls back to brightness for unpitched sounds. These are creative mappings, not calibrated acoustic measurements.
- botany.mjs projects curved petal surfaces into 2D. A deterministic seed controls folds and pollen. Only pitch, level, rhythm, texture and seed cross the network with title, display name, source and optional parent ID. Raw mic audio is not persisted or sent. The values and nickname are public and user-supplied. They do not verify identity.
- Serverpod garden.plant validates inputs and parent existence, calculates inheritance and inserts a PostgreSQL row. A hybrid retains the parent's outer petal count, blends its pitch 65/35 and takes texture and level from the new sound. garden.latest reads pages of 32 rows. Visible tabs poll about every 3.2 seconds. garden.find resolves shared links and lineage.
- Favorites, display name and My blooms are local to a browser profile. Community data survives a reload. Examples are illustrative. This anonymous demo has no editing, deletion or moderation. Add rate limits, abuse reporting and retention controls before an unrestricted public rollout.
- Fonts and icons are served locally. Manrope, Instrument Serif and Lucide licenses are included in web/.

## Verification

From echobloom_server run `dart test` for the two transactional integration tests. Use `node --test test/signal.test.mjs` with Node 22+ for three sensor-processing tests. Use `dart analyze` for static checks. The browser does not require Node.

## Submission checklist

1. Test the real phone and clear device permissions before the on-stage permission walkthrough.
2. Use your event account with Serverpod Cloud. From the workspace root use `serverpod cloud auth login`, then `serverpod cloud launch` with the database enabled. For revisions use `serverpod cloud deploy`. Configure secrets through Cloud and verify logs.
3. Verify the assigned web and API domains. The client maps the default PROJECT.serverpod.space to PROJECT.api.serverpod.space. For custom domains adjust the API base in web/app.mjs. Test a fresh session from a second device over HTTPS.
4. Publish the clean source to your own GitHub repository after checking the file list. Submit the accessible repository URL and Serverpod Cloud URL or project ID. Neither service is provisioned by this local launcher.
