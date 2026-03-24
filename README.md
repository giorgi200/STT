# STT3 Prototype

React Native Speech-to-Text UI prototype built with Expo and TypeScript for a hiring task. The app focuses on a polished visual flow, mocked states, and reusable UI structure rather than real speech processing.

## How to install

```bash
npm install
```

## How to run

```bash
npm start
```

Optional:

```bash
npm run ios
npm run android
npm run web
npm run typecheck
```

## What is mocked

- Transcript text for microphone, audio file, and YouTube scenarios
- Recording, processing, idle, and transcript-ready states
- History list content grouped by date
- Language, speaker separation, model, and input-source settings
- Playback timer/progress visuals

## Architecture summary

- `App.tsx`: simple screen-level state between home and history
- `src/screens`: top-level screen composition
- `src/components`: reusable buttons, sheet, transcript view, action bar, and history cards
- `src/theme`: color, spacing, radius, typography, and shadow tokens
- `src/data`: all prototype/mock content and option lists

## Notes

- This is a UI-only prototype. No backend, speech recognition, auth, or persistent storage is implemented.
- The environment used during implementation has Node `18.13.0`, while Expo 55 / React Native 0.83 prefer Node 20+, so `npm run typecheck` is the most reliable local validation step in this workspace.
