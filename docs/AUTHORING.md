# Writing an episode

Work in this order. The narration comes first because it sets all the timing.

```bash
npm run course new p01e02
# 1. write script.json
# 2. write demo/ and demo/sessions.json
npm run course capture p01e02
npm run course narrate p01e02
# 3. write scenes.tsx, with the Studio open
npm run studio
npm run course render p01e02
```

## 1. The script

A script is a list of scenes. A scene is a list of beats. A beat is one to four sentences that share one audio file.

```json
{
  "id": "run",
  "section": "terminal",
  "heading": "Run it",
  "beats": [
    { "id": "t-run", "text": "Run {main.py|main dot pie} from the terminal.", "holdSec": 1 }
  ]
}
```

- `section` is one of `intro`, `concept`, `why`, `analogy`, `architecture`, `code`, `line-by-line`, `terminal`, `mistakes`, `exercise`, `summary`. All are required, in this order. A section may have several scenes.
- `{shown|spoken}` is for text that must be read differently from how it is written. The subtitle shows the first part and the voice says the second.
- `holdSec` adds silence after a beat, for example to give the viewer time to pause.
- Beat ids must be unique in the episode.

Before writing, look at the episode's entry in `src/course/roadmap.ts`. Explain everything under `introduces` from scratch. Anything else you rely on must be under `uses`, and `npm run course check` confirms that an earlier episode introduced it.

## 2. The demo

Put real files in `demo/`. List the commands in `demo/sessions.json`:

```json
{
  "run": [{ "cmd": "python3 main.py" }],
  "repl": [{ "repl": ["1 + 1", "type(1)"] }]
}
```

`capture` runs them with the course's Python and records the output and exit code. This machine's folder path is replaced with `/home/you/assistant`. Nothing else is changed. The commands run in a copy of `demo/`, so they may create files. A session whose name starts with `_` prepares that copy, for example with `uv sync`, and is not recorded.

## 3. The scenes

`useCues()` connects visuals to the voice:

```tsx
const { at, end, file, session } = useCues();

at("t-run")               // frame at which the beat starts
at("t-run", "terminal")   // frame at which that word is spoken
at("t-run", "the", 2)     // the second time it is spoken
end("t-run")              // frame at which the beat ends
file("main.py")           // recorded source code
session("run")            // recorded terminal steps
```

If the script no longer contains a word that a scene waits for, the render stops with an error that names the beat and the word.

Draw inside the stage: 1680 × 676 pixels, starting below the heading. The area below it belongs to the subtitles.

| Component | Use it for |
| --- | --- |
| `Diagram` | Architecture that builds up, with data moving along the edges |
| `CodeBlock` | Highlighted code with typing and line focus |
| `Terminal` | Playing back a recorded session |
| `Definition` | A new term and its meaning |
| `Points` | A list that builds up as it is spoken |
| `Walkthrough` | Explaining a file line by line, with notes |
| `Mistake` | Faulty code above, its recorded output below |
| `Reveal` | Bringing in or removing anything else |
| `Panel`, `Icon`, `Mono` | Building blocks for custom visuals |

Colours, fonts and sizes come from `src/theme/tokens.ts`. Text should be at least 24 pixels high.

## Before you call it done

- `npm run check` passes.
- You have watched the whole episode with sound.
- Every factual claim and version number has been checked against a current source.
