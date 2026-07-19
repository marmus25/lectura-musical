# Sight Reading Practice

**[Try it live](https://ftrain.github.io/sightreading)** | [GitHub](https://github.com/ftrain/sightreading)

A web-based sight reading practice app for piano. Generates infinite procedural exercises with a structured curriculum that progresses from simple whole notes to complex rhythms across multiple keys.

## Features

- **Structured Curriculum**: 29 levels progressing through C major fundamentals, advanced rhythms, all 11 major keys, then 9 relative minor keys
- **Interleaved Hand Practice**: Each concept is practiced RH → LH → Both hands before advancing
- **Chords & Accidentals**: Capstone sub-levels introduce real simultaneous chords and chromatic accidentals, not just arpeggios and diatonic notes
- **Extended Range**: Advanced sub-levels reach beyond one octave, so ledger-line reading above the staff is practiced, not just the five-finger position
- **Multiple Time Signatures**: 4/4, 3/4, and 2/4
- **MIDI Input**: Connect your MIDI keyboard for real-time note detection
  - Correct notes highlight in teal
  - Wrong notes highlight in red
  - Forgiving timing (early notes accepted)
- **Metronome**: Count-off with 4-3-2-1 display, 16th note subdivisions
- **Grand Staff**: Clean notation with treble and bass clefs
- **Progress Tracking**: Mastery system requires consistent correct play before advancing, plus a daily streak and total practice minutes
- **Performance Mode**: Play a piece straight through with no auto-repeat on mistakes, then see an accuracy summary
- **Tempo Progression**: Start slow (30 BPM), increase as you master each level
- **Fullscreen**: Distraction-free practice view

## Curriculum Overview

### C Major Foundation (Levels 1-7)

| Level | Focus | Hands |
|-------|-------|-------|
| 1 | Whole notes, C-G range | RH only |
| 2 | Whole notes, bass clef intro | LH only |
| 3 | Whole notes, coordination, first simple chords | Both |
| 4 | Half notes | RH → LH → Both |
| 5 | Quarter notes | RH → LH → Both |
| 6 | Rests, 3/4 time | RH → LH → Both |
| 7 | Dotted notes, wide intervals (up to octaves), ledger lines, chords, accidentals | RH → LH → Both |

### C Major Advanced Rhythms (Levels 8-10)

| Level | Focus | Hands |
|-------|-------|-------|
| 8 | Eighth notes | RH → LH → Both |
| 9 | Dotted eighth rhythms, occasional chords/accidentals | RH → LH → Both |
| 10 | Sixteenth notes | RH → LH → Both |

### Major Keys (Levels 11-20)

Each new key follows the same pattern (RH whole → LH whole → RH varied → Both, with chords/accidentals/wide leaps at the final sub-level):
- 11a-d: G major (1 sharp)
- 12a-d: F major (1 flat)
- 13a-d: D major (2 sharps)
- ...through 20a-d: Db major (5 flats), covering all 11 major keys used in the circle of fifths

### Relative Minor Keys (Levels 21-29)

Same reset-to-basics pattern as the major keys, using the relative natural minor of each of the first 9 major keys above, and introducing 2/4 time at the later sub-levels:
- 21a-d: A minor · 22a-d: E minor · 23a-d: D minor · 24a-d: B minor · 25a-d: G minor
- 26a-d: F# minor · 27a-d: C minor · 28a-d: C# minor · 29a-d: F minor

## Controls

- **Tempo**: Set BPM (starts at 30 for beginners)
- **Metronome**: Toggle on/off, adjust volume
- **Level +/-**: Manually adjust difficulty
- **Options**: Access level jump, key override, and fingering settings
- **Start/Stop**: Begin or end practice session

## Tech Stack

- [Vite](https://vitejs.dev/) - Build tool
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Verovio](https://www.verovio.org/) - Music notation rendering (MusicXML → SVG)
- [Tone.js](https://tonejs.github.io/) - Web audio (metronome, sounds)
- [Playwright](https://playwright.dev/) - E2E testing
- [Vitest](https://vitest.dev/) - Unit testing
- Web MIDI API - MIDI keyboard input

## Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Run unit tests
npm test

# Run E2E tests
npx playwright test

# Build for production
npm run build

# Deploy to GitHub Pages
npm run deploy
```

## Architecture

```
src/
├── core/             # Shared types, events, utilities
├── curriculum/       # Lessons and progress tracking
│   └── lessons/      # Lesson implementations
├── input/            # MIDI and performance tracking
├── music/            # Music generation and representation
│   ├── generators/   # Melody, pattern, scale generation
│   ├── sources/      # MusicSource implementations
│   └── xml/          # MusicXML building
├── playback/         # Audio playback engine
├── rendering/        # Visual rendering (Verovio)
├── main.ts           # App entry, UI, playback scheduling
├── musicGenerator.ts # Procedural music generation, curriculum
├── scheduler.ts      # Timing utilities for playback
├── fingeringEngine.ts# Piano fingering suggestions
└── __tests__/        # Unit tests
```

Key data flow:
1. `musicGenerator` creates `NoteData[]` for each hand
2. `buildTimingEvents()` extracts timing from note data
3. `scheduleMusic()` schedules playback via Tone.js
4. `visualGroups` maps SVG elements for highlighting

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## License

LGPL-3.0 - See [LICENSE](LICENSE) for details.

Uses [Verovio](https://www.verovio.org/) (LGPL-3.0).
