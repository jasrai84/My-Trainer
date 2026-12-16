# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

My Trainer: a single-user Hyrox / strength training web app, built to be added to an iPhone home screen (full-screen PWA-style via `manifest.json` and Apple meta tags). Units are kg throughout.

## Rules (from the owner — always follow)

- **Mobile-first for iPhone Safari.** Design and test for a phone-sized screen first, and for Safari's quirks (safe areas, audio, home-screen mode).
- **Large, readable fonts.** Don't shrink text to fit more on screen.
- **No build step.** Keep the app as plain static files: no bundler, npm packages or compile step (see "How it boots").
- **Never break or wipe existing saved data.** Changes to `localStorage` keys or the `logs` shape must stay backward-compatible with data already on the phone. Migrate old data, don't discard it.
- **Explain changes in simple terms.** The owner is learning, so say what changed and why in plain language, without jargon.
- **Don't commit or push unless asked.**

## Running it

There is no build, package manager, linter or test suite. Serve the folder statically and open `index.html`:

```bash
python3 -m http.server 8000
```

It must be served over HTTP (not opened as `file://`), because `index.html` loads `app.js` with `fetch`. React 18, ReactDOM and Babel Standalone come from unpkg, fonts from Google Fonts, so the first load needs network.

## How it boots

`index.html` fetches `app.js` with `cache: "no-store"`, compiles the JSX in the browser with `Babel.transform` (`react` preset, `runtime: "classic"`), then runs it with indirect `eval`. Consequences:

- `app.js` is a plain script, not a module: **no `import`/`export`**. React hooks come from the global `React` (`const { useState, ... } = React;` on line 1). Babel is pinned to `@7` because v8's default automatic runtime injects an `import`.
- No npm packages are available. Icons are hand-written SVG components and charts are a small custom `MiniLineChart` in place of lucide-react / recharts. Keep it dependency-free.
- Startup errors render on screen through `showError` in `index.html`, including an 8-second "did not start" fallback.

## app.js architecture

Everything lives in `app.js`, split into sections marked by `/* ===== SECTION ===== */` banner comments. Styling is inline `style={{...}}` built from the design tokens `C` and `FONT_*`. There is no CSS file.

**Program engine (pure functions).** `buildDaySession(dayKey, week, profile, logs, equipment, template)` produces each day's workout: warmup, strength entries, conditioning finisher or `sim` (Hyrox simulation).
- `PHASES` / `PROGRAM_WEEKS` are **module-level mutable globals**, not React state. `setProgramLength()` rescales `PHASE_TEMPLATE` (26-week baseline) to the block length worked out from block start → race date. `App` must call it before any component reads phases, both on load and whenever the race date, block or import changes.
- Main-lift weight = 1RM × phase intensity curve × `adaptiveFactor` (RPE from the last 2 logged sessions), rounded with `roundBar` / `nearestFrom(KB_WEIGHTS)` / `roundAdjDb`. OHP has its own flat +2.5 kg/week progression.
- `STRENGTH_TEMPLATES`: `default`, `5x5`, `531` and `rpt` only swap the main-lift logic (`buildMainEntries`). `simplesinister` replaces the weekday strength block. `raceprep` and `hyrox2` are fully separate builders (`buildRacePrepDay`, `buildHyrox2Day`) with their own day sets (`getDayDefs`; `isFixedTemplate`).
- Weekly finishers use `seededShuffle` seeded by the week number, so they vary week to week but stay stable when you revisit a week. Exercises adapt to `equipment` flags (for example rower vs ski erg, wall balls).

**Storage.** `loadKey` / `saveKey` wrap `localStorage` with a `mytrainer:` prefix and JSON values. Keys: `profile` (1RMs), `logs`, `timerLogs`, `equipment`, `template`, `currentWeek`, `raceDate`, `programWeeks`, `blockStart`, `archive`, `mixAudio`. There is no backend. Settings offers JSON export/import (`appVersion: "my-trainer-v1"`). If you add a persisted key, add it to export, import and reset in `App`.

**`logs` shape:** keyed by `wKey(week)` → `"w3"`:
`{ week, entries: { [exId]: { weight, rpe, liftKey, ... } }, days: { [dayKey]: { completedAt, finisherOverride, timedResults: [...] } } }`.
Day keys are internal and stable (`mon`, `tue`, `thu`, `fri`, `sat`). The hyrox2 weekend session is always `sat`, even when it's labelled Sunday. Don't rename keys, or existing user logs will stop matching.

**State and UI.** `App` (at the bottom) owns all persisted state and passes it down as props: `saveEntry`, `saveDayMeta`, `onLogTimerResult`. Each updater writes the new state to `localStorage` inside its `setState` callback. Tabs: `ProgramTab` (dashboard + day session with `ExerciseCard`s), `TimerTab`, `LogTab`, plus `SettingsModal` and first-run `Onboarding`.

**Timer.** `useTimerEngine()` is created once in `App`, so a timer keeps running across tabs (`MiniTimerBar` shows it). Modes: AMRAP, For Time, EMOM, Tabata, Mix. "Time it" from a workout day sets `timerContext`, and the result is attached to that day's `timedResults` as well as `timerLogs`. `useWakeLock` keeps the screen on.

**Audio (iOS-specific, fragile).** The SOUND section deliberately works around iOS Web Audio quirks: it never recreates the `AudioContext`, calls `primeAudio()` from real taps, uses a reason-counted silent keep-alive `<audio>` element, and switches `navigator.audioSession` between "ambient" (mix with music, the default) and "playback". Read the comments there before changing anything in it.

## Workflow notes

Commits go straight to `main`, and the app is used from the deployed static files, so a syntax error in `app.js` breaks the app on the phone. When the owner asks for a commit, first check that `app.js` still compiles (for example by loading it in a browser).
