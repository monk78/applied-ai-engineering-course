import { spawn, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, join, relative, resolve } from "node:path";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";
import { toSrt, toVtt } from "../src/lib/captions";
import { parseMarkup, spokenText } from "../src/lib/markup";
import {
  demoSchema,
  narrationSchema,
  scriptSchema,
  SECTIONS,
  type Demo,
  type EpisodeScript,
  type Narration,
} from "../src/lib/schema";
import { buildTimeline } from "../src/lib/timeline";
import { allEpisodes, COURSE_TITLE, findEpisode, phases } from "../src/course/roadmap";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const EPISODES = join(ROOT, "src/episodes");
const ENGINE = "kokoro-v1.0";
const VOICE = process.env.COURSE_VOICE ?? "af_heart";
const SPEED = Number(process.env.COURSE_SPEED ?? 1);
const TARGET_LUFS = -16;
/** What the recorded paths look like on screen, instead of this machine's folders. */
const SHOWN_DIR = "/home/you/assistant";
/** The interpreter of this machine, as a viewer would see it on theirs. */
const shownHome = (text: string) => text.replaceAll(homedir(), "/home/you");

const dir = (id: string) => join(EPISODES, id);
const read = (path: string): unknown => JSON.parse(readFileSync(path, "utf8"));
const write = (path: string, data: unknown) => writeFileSync(path, `${JSON.stringify(data, null, 2)}\n`);
const fail = (message: string): never => {
  console.error(`\n${message}`);
  process.exit(1);
};

const loadScript = (id: string): EpisodeScript => scriptSchema.parse(read(join(dir(id), "script.json")));
const narrationPath = (id: string) => join(dir(id), "narration.generated.json");
const demoPath = (id: string) => join(dir(id), "demo.generated.json");
const loadNarration = (id: string): Narration | null =>
  existsSync(narrationPath(id)) ? narrationSchema.nullable().parse(read(narrationPath(id))) : null;
const loadDemo = (id: string): Demo | null =>
  existsSync(demoPath(id)) ? demoSchema.parse(read(demoPath(id))) : null;

const builtIds = () =>
  readdirSync(EPISODES, { withFileTypes: true })
    .filter((e) => e.isDirectory() && existsSync(join(EPISODES, e.name, "script.json")))
    .map((e) => e.name)
    .sort();

const beatsOf = (script: EpisodeScript) => script.scenes.flatMap((s) => s.beats);

const hashFor = (text: string, voice: string, speed: number) =>
  createHash("sha256")
    .update([ENGINE, voice, speed, spokenText(text)].join("|"))
    .digest("hex")
    .slice(0, 16);

/** Beats whose recording is missing or no longer matches the script. */
const staleBeats = (script: EpisodeScript, n: Narration | null) =>
  beatsOf(script).filter((beat) => {
    const recorded = n?.beats[beat.id];
    return (
      !n ||
      !recorded ||
      recorded.hash !== hashFor(beat.text, n.voice, n.speed) ||
      !existsSync(join(ROOT, "public", recorded.file))
    );
  });

/** Files and commands that differ from what was recorded. */
const demoIsStale = (id: string) => {
  const demo = loadDemo(id);
  if (!demo) return true;
  const plan = read(join(dir(id), "demo/sessions.json")) as Record<string, Step[]>;
  const inputs = (steps: Step[]) =>
    steps.flatMap((s) => {
      if (s.start) return [s.start.cmd];
      if (s.ask) return [s.ask.cmd, ...s.ask.lines];
      if (s.log || s.stop || s.wait) return [""];
      if (s.open) return [s.open.cmd];
      if (s.type) return s.type;
      return s.cmd ? [s.cmd] : (s.repl ?? []);
    });
  return (
    JSON.stringify(demoFiles(id)) !== JSON.stringify(demo.files) ||
    Object.entries(plan).some(
      ([name, steps]) =>
        !name.startsWith("_") &&
        JSON.stringify(inputs(steps)) !== JSON.stringify(demo.sessions[name]?.map((s) => s.input)),
    )
  );
};

/** Folders that tools create while a demo runs. They are not part of the lesson. */
const DEMO_IGNORED = new Set([
  "__pycache__",
  ".venv",
  "node_modules",
  ".pytest_cache",
  ".mypy_cache",
  ".ruff_cache",
]);

/** Files that a demo needs, but that are not part of the course: local settings and what belongs to a model. */
const DEMO_LOCAL = new Set(["sessions.json", ".env", "tokenizer.json"]);

const demoFiles = (id: string) => {
  const demoDir = join(dir(id), "demo");
  const walk = (folder: string): string[] =>
    readdirSync(join(demoDir, folder), { withFileTypes: true }).flatMap((f) => {
      const path = folder ? `${folder}/${f.name}` : f.name;
      if (f.isDirectory()) return DEMO_IGNORED.has(f.name) ? [] : walk(path);
      return DEMO_LOCAL.has(path) ? [] : [path];
    });
  return Object.fromEntries(walk("").map((path) => [path, readFileSync(join(demoDir, path), "utf8")]));
};

// ---------------------------------------------------------------- commands

const list = () => {
  const built = new Set(builtIds());
  for (const phase of phases) {
    console.log(`\nPhase ${phase.number}: ${phase.title}`);
    for (const e of phase.episodes) {
      let status = "planned";
      if (built.has(e.id)) {
        const script = loadScript(e.id);
        const narration = loadNarration(e.id);
        const { durationInFrames } = buildTimeline(script, narration);
        const stale = staleBeats(script, narration).length;
        const time = `${Math.floor(durationInFrames / 1800)}m${String(Math.round((durationInFrames % 1800) / 30)).padStart(2, "0")}s`;
        status = stale ? `written, ${stale} lines need narration` : `narrated, ${time}`;
      }
      console.log(`  ${e.id}  ${e.title.padEnd(46)} ${status}`);
    }
  }
};

/** Rebuilds the list of episodes that Remotion loads. */
const sync = () => {
  const ids = builtIds();
  const body = [
    "// Written by `npm run course sync`. Do not edit.",
    'import type { EpisodeDefinition } from "../components/Episode";',
    ...ids.map((id) => `import { episode as ${id} } from "./${id}";`),
    "",
    `export const episodes: Record<string, EpisodeDefinition> = { ${ids.join(", ")} };`,
    "",
  ].join("\n");
  writeFileSync(join(EPISODES, "registry.generated.ts"), body);
  for (const id of ids) if (!existsSync(narrationPath(id))) writeFileSync(narrationPath(id), "null\n");
};

const scaffold = (id: string) => {
  const plan = findEpisode(id) ?? fail(`${id} is not in src/course/roadmap.ts`);
  if (existsSync(dir(id))) fail(`${id} already exists`);
  mkdirSync(join(dir(id), "demo"), { recursive: true });
  write(join(dir(id), "script.json"), {
    id,
    scenes: SECTIONS.map((section) => ({
      id: section,
      section,
      heading: section === "intro" ? plan.title : "TODO",
      beats: [{ id: `${section}-1`, text: "TODO" }],
    })),
  });
  writeFileSync(join(dir(id), "demo/main.py"), "# TODO\n");
  write(join(dir(id), "demo/sessions.json"), { run: [{ cmd: "python3 main.py" }] });
  writeFileSync(
    join(dir(id), "index.tsx"),
    `import type { EpisodeDefinition } from "../../components/Episode";
import { demoSchema, narrationSchema, scriptSchema } from "../../lib/schema";
import demo from "./demo.generated.json";
import narration from "./narration.generated.json";
import script from "./script.json";
import * as S from "./scenes";

export const episode: EpisodeDefinition = {
  script: scriptSchema.parse(script),
  narration: narrationSchema.nullable().parse(narration),
  demo: demoSchema.parse(demo),
  scenes: {
${SECTIONS.map((s) => `    "${s}": S.Todo,`).join("\n")}
  },
};
`,
  );
  writeFileSync(
    join(dir(id), "scenes.tsx"),
    "/** Replace with one component per scene. See p01e01. */\nexport const Todo = () => null;\n",
  );
  capture(id);
  sync();
  console.log(`Created src/episodes/${id}. Write script.json first, then demo/, then scenes.tsx.`);
};

/** One command, a few lines for the Python prompt, or a program that asks for input, such as a debugger. */
type Step = {
  cmd?: string;
  repl?: string[];
  ask?: { cmd: string; prompt: string; lines: string[] };
  /** Starts a server and leaves it running. `ready` is what it prints when it can be used. */
  start?: { cmd: string; ready: string; name?: string };
  /** What that server has printed since the last time. */
  log?: string;
  /** Only this many of its last lines, for a long traceback. */
  last?: number;
  /** Only the lines that match this expression. */
  match?: string;
  /** Stops it with Ctrl and C. */
  stop?: string;
  /** Starts an interactive program that has its own prompt, such as psql, and leaves it open. */
  open?: { cmd: string; name?: string };
  /** Types into that program. A command may have several lines. */
  type?: string[];
  /** Which program to type into, when there are several. */
  into?: string;
  /** The last command gets no answer yet, for example because it waits for somebody else. */
  blocked?: boolean;
  /** The answer that a blocked command got in the meantime. */
  wait?: string;
};

/** Plays cursor movements, so that a progress line that was redrawn appears once, as it does on a screen. */
const settle = (text: string) => {
  if (!text.includes("\x1b[")) return text;
  const rows: string[][] = [[]];
  let [row, column] = [0, 0];
  for (const [part, count, letter] of text.matchAll(/\x1b\[\??([\d;]*)([A-Za-z])|\n|\r|[^\x1b]/gu)) {
    if (part === "\n") {
      rows[++row] ??= [];
      column = 0;
    } else if (part === "\r") column = 0;
    else if (letter === "A") row = Math.max(0, row - Number(count || 1));
    else if (letter === "G") column = Number(count || 1) - 1;
    else if (letter === "K") rows[row] = count === "2" ? [] : rows[row]!.slice(0, column);
    else if (!letter) rows[row]![column++] = part;
  }
  return rows.map((line) => Array.from(line, (c) => c ?? " ").join("").trimEnd()).join("\n");
};

/** Runs the episode's real commands and records what they print. */
const capture = (id: string) => {
  // The commands run in a copy, so files that they create don't end up in the lesson.
  const scratch = mkdtempSync(join(tmpdir(), "demo-"));
  const demoDir = join(scratch, "assistant");
  cpSync(join(dir(id), "demo"), demoDir, { recursive: true });
  const bin = join(ROOT, ".venv-course/bin");
  if (!existsSync(join(bin, "python"))) fail("Run `npm run setup:python` first.");
  const env = {
    PATH: `${bin}:${process.env.PATH}`,
    HOME: process.env.HOME,
    // For demos that download something on a network with a proxy.
    ...Object.fromEntries(
      [
        "HTTP_PROXY",
        "HTTPS_PROXY",
        "NO_PROXY",
        "http_proxy",
        "https_proxy",
        "no_proxy",
        "SSL_CERT_FILE",
        "NODE_EXTRA_CA_CERTS",
        "NODE_PATH",
        "PLAYWRIGHT_BROWSERS_PATH",
      ].flatMap((name) => (process.env[name] ? [[name, process.env[name]]] : [])),
    ),
    NO_COLOR: "1",
    PYTHONDONTWRITEBYTECODE: "1",
    PYTHONUNBUFFERED: "1",
    // Tools such as uv would otherwise write the name of whoever records the demo into its files.
    GIT_CONFIG_GLOBAL: "/dev/null",
    CURL_HOME: scratch,
    // For hidden steps that open a page with scripts/browser-shot.mjs.
    COURSE: ROOT,
  };
  // In a terminal, curl shows no progress for a short answer. Here it would, because its output is recorded.
  writeFileSync(join(scratch, ".curlrc"), `silent\nshow-error\n${process.env.CURL_SETTINGS ?? ""}`);
  const clean = (s: string) => shownHome(settle(s).replaceAll(demoDir, SHOWN_DIR));
  const plan = read(join(demoDir, "sessions.json")) as Record<string, Step[]>;
  rmSync(join(demoDir, "sessions.json"));
  const sessions: Demo["sessions"] = {};
  const servers = new Map<string, { pid: number; path: string; seen: number }>();
  const pause = (seconds: number) => spawnSync("sleep", [String(seconds)]);
  const newOutput = (name: string) => {
    const server = servers.get(name) ?? fail(`No server called ${name} was started`);
    pause(0.4);
    const all = readFileSync(server.path, "utf8");
    const fresh = all.slice(server.seen);
    server.seen = all.length;
    return clean(fresh).trimEnd();
  };
  const stopServer = (name: string) => {
    const server = servers.get(name);
    if (!server) return;
    try {
      process.kill(-server.pid, "SIGINT");
    } catch {
      return;
    }
    const alive = () => {
      try {
        return process.kill(-server.pid, 0);
      } catch {
        return false;
      }
    };
    for (let i = 0; i < 50 && alive(); i++) pause(0.1);
  };
  const consoles = new Map<string, { pid: number; keys: string; path: string; seen: number }>();
  /** Waits until the program shows its prompt again, and returns what it printed before that. */
  const answer = (name: string) => {
    const it = consoles.get(name) ?? fail(`No program called ${name} was opened`);
    for (let i = 0; i < 300; i++) {
      const fresh = readFileSync(it.path, "utf8")
        .slice(it.seen)
        .replace(/\r|\x1b\[\?2004[hl]/g, "");
      const prompt = /(?:^|\n)([^\s=>#-]*[=\-(*!'"^$]*[#>] )$/.exec(fresh)?.[1];
      if (prompt) {
        pause(0.05);
        it.seen = readFileSync(it.path, "utf8").length;
        return { prompt, output: clean(fresh.slice(0, fresh.length - prompt.length)) };
      }
      pause(0.05);
    }
    return fail(`${name} never showed its prompt again:\n${readFileSync(it.path, "utf8")}`);
  };
  const prompts = new Map<string, string>();
  const consoleStep = (step: Step): Demo["sessions"][string] | null => {
    if (step.open) {
      const { cmd, name = "psql" } = step.open;
      const [keys, path] = [join(scratch, `${name}.keys`), join(scratch, `${name}.screen`)];
      for (const old of [keys, path]) rmSync(old, { force: true });
      spawnSync("mkfifo", [keys]);
      writeFileSync(path, "");
      const child = spawn("python3", [join(ROOT, "scripts/console.py"), keys, path, cmd], {
        cwd: demoDir,
        env: { ...env, TERM: "xterm" },
        detached: true,
        stdio: "ignore",
      });
      child.unref();
      consoles.set(name, { pid: child.pid!, keys, path, seen: 0 });
      const { prompt, output } = answer(name);
      prompts.set(name, prompt);
      return [{ kind: "shell", input: cmd, output, exitCode: 0 }];
    }
    const result = (name: string, prompt: string | undefined, input: string, output: string) => ({
      kind: prompt === undefined ? ("log" as const) : ("repl" as const),
      ...(prompt === undefined ? {} : { prompt }),
      input,
      output: output.replace(/\n+$/, ""),
      exitCode: /^ERROR:/m.test(output) ? 1 : 0,
    });
    if (step.wait) {
      const { prompt, output } = answer(step.wait);
      prompts.set(step.wait, prompt);
      return [result(step.wait, undefined, "", output)];
    }
    if (step.type) {
      const name = step.into ?? "psql";
      return step.type.map((input, i) => {
        const it = consoles.get(name) ?? fail(`No program called ${name} was opened`);
        const before = prompts.get(name)!;
        const lines = input.split("\n");
        let printed = "";
        for (const [l, line] of lines.entries()) {
          writeFileSync(it.keys, `${line}\n`, { flag: "a" });
          const last = l === lines.length - 1;
          if (last && step.blocked && i === step.type!.length - 1) {
            pause(1);
            it.seen = readFileSync(it.path, "utf8").length;
            return result(name, before, input, "");
          }
          const { prompt, output } = answer(name);
          prompts.set(name, prompt);
          // The terminal shows what was typed before it shows the answer.
          printed += output.slice(output.indexOf("\n") + 1);
        }
        return result(name, before, input, printed);
      });
    }
    return null;
  };
  const serverStep = (step: Step): Demo["sessions"][string] | null => {
    if (step.start) {
      const { cmd, ready, name = "server" } = step.start;
      stopServer(name);
      const path = join(scratch, `${name}.log`);
      rmSync(path, { force: true });
      const child = spawn("bash", ["-c", `exec ${cmd} > ${path} 2>&1`], {
        cwd: demoDir,
        env: { ...env, PYTHONUNBUFFERED: "1" },
        detached: true,
        stdio: "ignore",
      });
      child.unref();
      servers.set(name, { pid: child.pid!, path, seen: 0 });
      for (let i = 0; !(existsSync(path) && readFileSync(path, "utf8").includes(ready)); i++) {
        if (i > 200) fail(`"${cmd}" never printed "${ready}":\n${readFileSync(path, "utf8")}`);
        pause(0.1);
      }
      return [{ kind: "shell", input: cmd, output: newOutput(name), exitCode: 0 }];
    }
    if (step.log) {
      const lines = newOutput(step.log)
        .split("\n")
        .filter((line) => !step.match || new RegExp(step.match).test(line));
      return [
        { kind: "log", input: "", output: lines.slice(-(step.last ?? lines.length)).join("\n"), exitCode: 0 },
      ];
    }
    if (step.stop) {
      stopServer(step.stop);
      return [{ kind: "log", input: "", output: newOutput(step.stop), exitCode: 0 }];
    }
    return null;
  };

  for (const [name, steps] of Object.entries(plan)) {
    // Preparation, such as installing the project's packages. It is not shown in the lesson.
    if (name.startsWith("_")) {
      for (const step of steps) {
        if (serverStep(step) ?? consoleStep(step)) continue;
        const r = spawnSync("bash", ["-c", step.cmd ?? ""], { cwd: demoDir, env, encoding: "utf8" });
        if (r.status) fail(`${name}: "${step.cmd}" failed:\n${r.stdout}${r.stderr}`);
      }
      continue;
    }
    sessions[name] = steps.flatMap((step): Demo["sessions"][string] => {
      const served = serverStep(step) ?? consoleStep(step);
      if (served) return served;
      if (step.cmd) {
        const r = spawnSync("bash", ["-c", `exec 2>&1; ${step.cmd}`], { cwd: demoDir, env, encoding: "utf8" });
        return [{ kind: "shell", input: step.cmd, output: clean(r.stdout), exitCode: r.status ?? 1 }];
      }
      if (step.ask) {
        const { cmd, prompt, lines } = step.ask;
        const r = spawnSync("bash", ["-c", `${cmd} 2>&1`], {
          cwd: demoDir,
          env,
          encoding: "utf8",
          input: `${lines.join("\n")}\n`,
        });
        const [before = "", ...answers] = clean(r.stdout).split(prompt);
        return [
          { kind: "shell", input: cmd, output: before, exitCode: 0 },
          ...lines.map((input, i) => ({
            kind: "repl" as const,
            prompt,
            input,
            output: (answers[i] ?? "").trimEnd(),
            exitCode: 0,
          })),
        ];
      }
      // One interpreter runs all the lines. Its prompts separate the answers.
      const lines = step.repl ?? [];
      // A demo with a project file is started in its own environment, as a viewer would.
      const repl =
        existsSync(join(demoDir, "pyproject.toml")) && existsSync(join(demoDir, ".venv"))
          ? "uv run python"
          : "python3";
      const r = spawnSync("bash", ["-c", `${repl} -i -q 2>&1`], {
        cwd: demoDir,
        env: { ...env, PYTHON_BASIC_REPL: "1" },
        encoding: "utf8",
        input: `${lines.join("\n")}\n`,
      });
      const answers = clean(r.stdout).split(">>> ").slice(1);
      return lines.map((input, i) => {
        const output = (answers[i] ?? "").trimEnd();
        return { kind: "repl" as const, input, output, exitCode: /^\w*Error\b/m.test(output) ? 1 : 0 };
      });
    });
  }
  for (const name of servers.keys()) stopServer(name);
  for (const { pid } of consoles.values()) {
    try {
      // Not with the `kill` command, which can misread a negative number and stop every process there is.
      process.kill(-pid, "SIGTERM");
    } catch {
      // It has already ended.
    }
  }
  rmSync(scratch, { recursive: true, force: true });
  const python = spawnSync(join(bin, "python"), ["--version"], { encoding: "utf8" }).stdout.trim();
  write(demoPath(id), { python, files: demoFiles(id), sessions } satisfies Demo);
  console.log(`${id}: recorded ${Object.keys(sessions).length} terminal sessions with ${python}`);
};

/** Integrated loudness and peak of several files played one after another. */
const loudness = (files: string[]) => {
  const r = spawnSync(join(ROOT, ".venv-tts/bin/python"), [join(ROOT, "tts/loudness.py"), ...files], {
    encoding: "utf8",
  });
  if (r.status) fail(`Could not measure loudness:\n${r.stderr}`);
  return JSON.parse(r.stdout) as { lufs: number; peak: number };
};

const narrate = async (id: string) => {
  const python = join(ROOT, ".venv-tts/bin/python");
  if (!existsSync(python) || !existsSync(join(ROOT, "tts/models/kokoro-timed.onnx")))
    fail("Run `npm run setup:tts` first.");
  const script = loadScript(id);
  let previous = loadNarration(id);
  if (previous && (previous.voice !== VOICE || previous.speed !== SPEED)) previous = null;
  const stale = staleBeats(script, previous);
  const audioDir = `audio/${id}`;
  const beats: Narration["beats"] = {};
  for (const b of beatsOf(script)) {
    const kept = previous?.beats[b.id];
    if (kept && !stale.includes(b)) {
      // The subtitle spelling may have changed even though the voice did not.
      const shown = parseMarkup(b.text);
      beats[b.id] = { ...kept, words: kept.words.map((w, i) => ({ ...w, t: shown[i]!.shown })) };
    }
  }
  // Saved after every line, so an interrupted run continues where it stopped.
  const save = (gain: number | null) =>
    write(narrationPath(id), { engine: ENGINE, voice: VOICE, speed: SPEED, gain, beats } satisfies Narration);
  console.log(`${id}: ${stale.length} of ${beatsOf(script).length} lines to record with ${VOICE}`);

  if (stale.length) {
    const child = spawn(python, [join(ROOT, "tts/narrate.py")], { stdio: ["pipe", "pipe", "inherit"] });
    child.stdin.end(
      JSON.stringify({
        voice: VOICE,
        speed: SPEED,
        outDir: join(ROOT, "public", audioDir),
        beats: stale.map((b) => ({ id: b.id, words: parseMarkup(b.text).map((t) => t.spoken) })),
      }),
    );
    const exit = new Promise<number | null>((done) => child.on("close", done));
    for await (const line of createInterface({ input: child.stdout })) {
      const r = JSON.parse(line) as { id: string; durationSec: number; times: [number, number][] };
      const beat = stale.find((b) => b.id === r.id)!;
      beats[r.id] = {
        hash: hashFor(beat.text, VOICE, SPEED),
        file: `${audioDir}/${r.id}.wav`,
        durationSec: r.durationSec,
        words: parseMarkup(beat.text).map((t, i) => ({
          t: t.shown,
          s: Math.round(r.times[i]![0] * 1000) / 1000,
          e: Math.round(r.times[i]![1] * 1000) / 1000,
        })),
      };
      save(null);
      console.log(`  ${r.id.padEnd(18)} ${r.durationSec.toFixed(1)}s`);
    }
    if (await exit) fail("Narration stopped early. Run the same command to continue.");
  }

  const wanted = new Set(beatsOf(script).map((b) => `${b.id}.wav`));
  for (const f of readdirSync(join(ROOT, "public", audioDir))) {
    if (f.endsWith(".wav") && !wanted.has(f)) rmSync(join(ROOT, "public", audioDir, f));
  }
  const { lufs, peak } = loudness(Object.values(beats).map((b) => join(ROOT, "public", b.file)));
  // Reach the target loudness, but keep 1 dB of room below clipping.
  const gainDb = Math.min(TARGET_LUFS - lufs, -1 - peak);
  save(Math.round(10 ** (gainDb / 20) * 1000) / 1000);
  console.log(`${id}: ${lufs.toFixed(1)} LUFS recorded, gain ${gainDb.toFixed(1)} dB`);
};

/** Everything that must be true before an episode can be called finished. */
const problemsIn = (id: string) => {
  const problems: string[] = [];
  const parsed = scriptSchema.safeParse(read(join(dir(id), "script.json")));
  if (!parsed.success) return [`script.json: ${parsed.error.message}`];
  const script = parsed.data;
  if (script.id !== id) problems.push(`script id is ${script.id}`);
  if (!findEpisode(id)) problems.push("not in the roadmap");

  const order = script.scenes.map((s) => SECTIONS.indexOf(s.section));
  if (order.some((n, i) => i > 0 && n < order[i - 1]!)) problems.push("sections are out of order");
  for (const section of SECTIONS) {
    const words = script.scenes
      .filter((s) => s.section === section)
      .flatMap((s) => s.beats)
      .reduce((n, b) => n + parseMarkup(b.text).length, 0);
    if (words < 25) problems.push(`section "${section}" has only ${words} words of narration`);
  }
  const ids = [...script.scenes.map((s) => `scene ${s.id}`), ...beatsOf(script).map((b) => `beat ${b.id}`)];
  for (const dup of ids.filter((x, i) => ids.indexOf(x) !== i)) problems.push(`duplicate ${dup}`);
  if (/\bTODO\b|lorem ipsum/i.test(JSON.stringify(script)))
    problems.push("script still contains placeholder text");

  if (demoIsStale(id)) problems.push(`demo changed since it was recorded: npm run course capture ${id}`);
  const narration = loadNarration(id);
  const stale = staleBeats(script, narration);
  if (!stale.length && narration?.gain == null)
    problems.push(`loudness was not measured: npm run course narrate ${id}`);
  if (stale.length)
    problems.push(`${stale.length} lines have no current narration: npm run course narrate ${id}`);
  return problems;
};

const conceptProblems = () => {
  const known = new Map<string, string>();
  const problems: string[] = [];
  for (const e of allEpisodes) {
    for (const c of e.uses) if (!known.has(c)) problems.push(`${e.id} uses "${c}" before it is introduced`);
    for (const c of e.introduces) {
      if (known.has(c)) problems.push(`${e.id} introduces "${c}" again (first in ${known.get(c)})`);
      known.set(c, e.id);
    }
  }
  return problems;
};

const check = (id?: string) => {
  let bad = 0;
  const report = (name: string, problems: string[]) => {
    console.log(`${problems.length ? "✗" : "✓"} ${name}`);
    for (const p of problems) console.log(`    ${p}`);
    bad += problems.length;
  };
  if (!id) report("roadmap concept order", conceptProblems());
  for (const e of id ? [id] : builtIds()) report(e, problemsIn(e));
  if (bad) process.exit(1);
};

const subtitles = (id: string) => {
  const timeline = buildTimeline(loadScript(id), loadNarration(id));
  if (!timeline.narrated) fail(`${id} has no complete narration, so subtitle times would be guesses.`);
  mkdirSync(join(ROOT, "out"), { recursive: true });
  writeFileSync(join(ROOT, `out/${id}.srt`), toSrt(timeline));
  writeFileSync(join(ROOT, `out/${id}.vtt`), toVtt(timeline));
  console.log(`Wrote out/${id}.srt and out/${id}.vtt`);
};

const render = (id: string, extra: string[]) => {
  check(id);
  subtitles(id);
  const r = spawnSync("npx", ["remotion", "render", id, `out/${id}.mp4`, ...extra], {
    cwd: ROOT,
    stdio: "inherit",
  });
  if (r.status) process.exit(r.status);
  console.log(`Rendered ${relative(process.cwd(), join(ROOT, `out/${id}.mp4`))}`);
};

const docs = () => {
  const out = [
    "# Course roadmap",
    "",
    "<!-- Written by `npm run course docs` from src/course/roadmap.ts. Do not edit. -->",
    "",
    `**${COURSE_TITLE}**`,
    "",
    `${phases.length} phases, ${allEpisodes.length} episodes. The running project is an AI Research Assistant built with Python, FastAPI, PostgreSQL, pgvector, LLM APIs and LangGraph.`,
    "",
  ];
  for (const p of phases) {
    out.push(
      `## Phase ${p.number}: ${p.title}`,
      "",
      p.goal,
      "",
      "| Episode | Title | Afterwards you can | Explained from scratch | Research Assistant |",
      "| --- | --- | --- | --- | --- |",
    );
    for (const e of p.episodes)
      out.push(
        `| ${e.id} | ${e.title} | ${e.outcome} | ${e.introduces.join(", ") || "Nothing new: it combines earlier episodes"} | ${e.project} |`,
      );
    out.push("");
  }
  mkdirSync(join(ROOT, "docs"), { recursive: true });
  writeFileSync(join(ROOT, "docs/ROADMAP.md"), out.join("\n"));
  console.log("Wrote docs/ROADMAP.md");
};

// ---------------------------------------------------------------- entry

const USAGE = `Usage: npm run course <command> [episode]

  list               every episode and its status
  new <id>           create the files for a planned episode
  capture <id>       run the demo code and record its real output
  narrate <id>       record new or changed narration lines
  check [id]         verify the roadmap and finished episodes
  subtitles <id>     write out/<id>.srt and .vtt
  render <id> [...]  check, then render out/<id>.mp4 (extra flags go to Remotion)
  sync               rebuild the episode registry
  docs               rebuild docs/ROADMAP.md`;

const [command, id, ...rest] = process.argv.slice(2);
const need = () => {
  if (!id) return fail(USAGE);
  if (command !== "new" && !existsSync(join(dir(id), "script.json"))) return fail(`No episode ${id}`);
  return id;
};

switch (command) {
  case "list":
    list();
    break;
  case "new":
    scaffold(need());
    break;
  case "capture":
    capture(need());
    break;
  case "narrate":
    await narrate(need());
    break;
  case "check":
    check(id && need());
    break;
  case "subtitles":
    subtitles(need());
    break;
  case "render":
    render(need(), rest);
    break;
  case "sync":
    sync();
    break;
  case "docs":
    docs();
    break;
  default:
    fail(USAGE);
}
