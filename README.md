# Applied AI Engineering & Forward Deployed Engineering

The video production project for the course. Each episode is a Remotion composition written in React and TypeScript, narrated by a local text-to-speech voice, and rendered to its own MP4 at 1920 × 1080 and 30 FPS.

- [Course roadmap](docs/ROADMAP.md): 10 phases and every planned episode
- [Writing an episode](docs/AUTHORING.md): the script format, components and quality checks

## Set up

You need Node.js 20 or newer and [uv](https://docs.astral.sh/uv/getting-started/installation/).

```bash
npm install
npm run setup:tts      # narration voice, downloads about 350 MB once
npm run setup:python   # Python 3.14 with the course's libraries, for recording demos
```

On the first render, Remotion downloads its own headless browser. You don't need to install Chrome or FFmpeg.

## Watch and render

```bash
npm run studio                       # preview in the browser
npm run course list                  # every episode and its status
npm run course render p01e01         # check, then write out/p01e01.mp4, .srt and .vtt
```

Flags after the episode id go to Remotion:

```bash
npm run course render p01e01 -- --frames=0-300      # only the first ten seconds
npm run course render p01e01 -- --scale=0.5         # quick half-size draft
npm run course render p01e01 -- --concurrency=4     # number of parallel browser tabs
```

If the browser download is blocked, pass one you already have with `--browser-executable=/path/to/chrome-headless-shell`.

## How it fits together

```
src/
  course/roadmap.ts         every episode: outcome, new concepts, required concepts
  episodes/<id>/
    script.json             narration, split into scenes and beats
    scenes.tsx              the visuals, one component per scene
    demo/                   the real code shown on screen, and the commands to run
    demo.generated.json     recorded files and terminal output
    narration.generated.json  length of each line and the time of each word
  components/               code editor, terminal, diagram, subtitles and more
  lib/                      timeline, subtitle and script-format logic
  theme/                    colours, type, layout
scripts/course.ts           the `npm run course` commands
tts/                        the narration voice
public/audio/<id>/          recorded narration, one WAV file per beat
```

Three rules hold the system together:

1. **The voice sets the timing.** Visuals are tied to beats and words, never to frame numbers. If a line is re-recorded, everything that depends on it moves too.
2. **Demos are recorded.** The terminal component only plays back output that `npm run course capture` recorded from a real run.
3. **Unfinished work can't pass as finished.** `render` refuses an episode with missing or outdated narration, outdated demos, a missing lesson section or placeholder text. In the Studio, such an episode shows a "Draft" banner.

## Commands

| Command | What it does |
| --- | --- |
| `npm run course list` | Shows every episode and its status |
| `npm run course new <id>` | Creates the files for a planned episode |
| `npm run course capture <id>` | Runs the demo code and records its output |
| `npm run course narrate <id>` | Records new or changed lines only |
| `npm run course check [id]` | Checks the roadmap order and built episodes |
| `npm run course subtitles <id>` | Writes `out/<id>.srt` and `.vtt` |
| `npm run course render <id>` | Checks, then renders the MP4 and subtitles |
| `npm run course sync` | Rebuilds the list of episodes Remotion loads |
| `npm run course docs` | Rebuilds the roadmap document |
| `npm run check` | Type check plus `course check` |

## External assets

| Asset | Where it comes from | Status |
| --- | --- | --- |
| Narration | [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) (Apache-2.0), voice `af_heart`, run locally | Generated for p01e01 to p10e06 |
| Subtitles | Word times reported by the voice model | Generated for p01e01 to p10e06 |
| Geist and JetBrains Mono fonts | Included in `public/fonts` (SIL Open Font License) | Included |
| Pictures of web pages | Taken from the running demos. Some show Swagger UI (Apache-2.0), which FastAPI uses for its documentation, or the pages of Gitea (MIT), Jaeger (Apache-2.0) and Dex (Apache-2.0) | Included in `public/images` |
| Page of the seaborn paper, `seaborn.pdf` | Michael L. Waskom, JOSS 6(60), 3021 (2021), https://doi.org/10.21105/joss.03021 | CC BY 4.0, included |
| Papers used in Phases 4 to 10 | Journal of Open Source Software (CC BY 4.0). Each demo names its papers in `SOURCES.md` | Included |
| Small invented PDFs, such as `nap.pdf`, `raises.pdf` and `sleep.pdf` | Made for this course. Everything in them is invented | Included |
| Language model for Phases 4 to 10 | Qwen3-4B-Instruct-2507 (Apache-2.0), run locally with Ollama | Needed only to record those demos again |
| Models used for comparisons | Llama 3.2 3B (Llama 3.2 Community License) and SmolLM2 1.7B (Apache-2.0), run locally with Ollama | Needed only to record those demos again |
| Model for search by meaning | nomic-embed-text (Apache-2.0), run locally with Ollama | Needed only to record those demos again |
| Background music and sound effects | None used | Not needed |

No API keys are used and nothing is sent to an external service.

To try another voice, set `COURSE_VOICE` and record again, for example `COURSE_VOICE=am_michael npm run course narrate p01e01`. This replaces the whole episode's narration.

The recorded audio takes about 30 MB for an 11-minute episode. If the repository gets too large, stop tracking `public/audio/` and let `npm run course narrate <id>` recreate it, or use Git LFS.

## Versions

The JavaScript dependencies are pinned in `package.json`. The Python libraries taught in the course are pinned in `tts/course-requirements.txt`; that set was installed together and imported on Python 3.14.

## Remotion licence

Remotion is free for individuals, non-profits and for-profit organisations with up to 3 employees, including for commercial videos. Larger companies need a [company licence](https://www.remotion.dev/license). The terms are in `node_modules/remotion/LICENSE.md`.
