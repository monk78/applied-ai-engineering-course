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

A session is a list of steps. Besides `cmd` and `repl` there are:

| Step | What it does |
| --- | --- |
| `{"start": {"cmd": …, "ready": …, "name": …}}` | Starts a server, and waits until it has printed `ready` |
| `{"log": name, "match": …, "last": …}` | Records what the server has printed since the last time |
| `{"stop": name}` | Stops the server with Ctrl and C |
| `{"open": {"cmd": …, "name": …}}` | Opens a program that has its own prompt, such as psql |
| `{"type": [...], "into": name, "blocked": true}` | Types into it. `blocked` means that the last command gets no answer yet |
| `{"wait": name}` | Records the answer that a blocked command got later |
| `{"ask": {"cmd": …, "prompt": …, "lines": [...]}}` | Runs a program that asks for input, and answers it |

`$COURSE` is the folder of this repository. Hidden sessions use it to run `scripts/browser-shot.mjs`, which takes pictures of a running page. The top of that file lists what it can do.

### Demos that use a language model

These demos talk to a model on your own computer, through an OpenAI-compatible interface. They need [Ollama](https://ollama.com) and one model:

```bash
ollama pull qwen3:4b-instruct
```

Each demo has an `example.env`. Copy it to `.env` before you run the code. A model's answers change from run to run, so compare the numbers in the narration with the recording each time you capture an episode again. Capturing while a video renders makes the model many times slower.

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
| `Rows`, `Cards`, `Chain`, `Phrases` | Comparisons, new terms, steps in order, short statements |
| `Demo`, `Terminals` | Code next to its output, and one or more terminals |
| `Browser` | Real pictures of a page, in a browser window |
| `TokenStrip`, `Bars` | Text cut into tokens, and measured values |
| `ExerciseTasks`, `Recap` | The exercise and the summary |
| `Layer` | One view that replaces another in the same scene |
| `Reveal` | Bringing in or removing anything else |
| `Panel`, `Icon`, `Mono` | Building blocks for custom visuals |

Colours, fonts and sizes come from `src/theme/tokens.ts`. Text should be at least 24 pixels high.

## Before you call it done

- `npm run check` passes.
- You have watched the whole episode with sound.
- Every factual claim and version number has been checked against a current source.
