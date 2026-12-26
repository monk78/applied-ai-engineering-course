import type { ReactNode } from "react";
import { AbsoluteFill } from "remotion";
import {
  CodeBlock,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
  Explained,
  FileTree,
  InfoCard,
  Mistake,
  Mono,
  Points,
  Recap,
  Reveal,
  Terminal as TerminalWindow,
  typedBy,
  useSessionSteps,
  Walkthrough,
} from "../../components";
import { useCues } from "../../lib/scene";
import { color, font, STAGE, toneColor, type Tone } from "../../theme/tokens";

const W = STAGE.width;
const H = STAGE.height;

export const Intro = () => {
  const { at } = useCues();
  const items = [
    ["Web", "Web servers"],
    ["database", "Database drivers"],
    ["language", "Language model clients"],
  ] as const;
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 1, episode 7" title="Environments and dependencies with uv" />
      <div style={{ position: "absolute", left: 120, top: 480, width: W, display: "flex", gap: 30 }}>
        {items.map(([word, text]) => (
          <Reveal
            key={word}
            at={at("intro-one", word)}
            style={{
              flex: 1,
              padding: "46px 40px",
              borderRadius: 14,
              border: `1px solid ${color.line}`,
              background: color.panel,
              fontFamily: font.sans,
              fontSize: 40,
              color: color.text,
            }}
          >
            {text}
          </Reveal>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export const Concept = () => {
  const { at } = useCues();
  const card = { height: 194 };
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
      <InfoCard
        at={at("c-third")}
        name="Third-party package"
        example="rich"
        meaning="Code that somebody else wrote and shared"
        tone="blue"
        style={card}
      />
      <InfoCard
        at={at("c-pypi")}
        name="PyPI"
        example="pypi.org"
        meaning="The public index of Python packages"
        tone="amber"
        style={card}
      />
      <InfoCard
        at={at("c-env")}
        name="Virtual environment"
        example=".venv/"
        meaning="Installed packages for one project only"
        tone="violet"
        style={card}
      />
      <InfoCard
        at={at("c-project")}
        name="Project file"
        example="pyproject.toml"
        meaning="What the project is, and what it needs"
        tone="green"
        style={card}
      />
      <InfoCard
        at={at("c-lock")}
        name="Lock file"
        example="uv.lock"
        meaning="Exactly which versions were installed"
        tone="blue"
        style={{ ...card, gridColumn: "1 / 3" }}
      />
    </div>
  );
};

export const Why = () => {
  const { at } = useCues();
  const own = at("w-own");
  const broken = at("w-clash", "breaks");
  const upgrade = at("w-clash", "upgrade");
  return (
    <>
      <Diagram
        width={W}
        height={480}
        nodes={[
          {
            id: "a",
            x: 0,
            y: 0,
            w: 480,
            h: 180,
            title: "First project",
            detail: "Needs version 1",
            at: at("w-shared", "first"),
            active: [[at("w-shared", "works"), at("w-clash")]],
          },
          {
            id: "b",
            x: 0,
            y: 260,
            w: 480,
            h: 180,
            title: "Second project",
            detail: "Needs version 2",
            tone: "violet",
            at: at("w-clash", "second"),
            active: [[at("w-clash", "happy"), broken]],
          },
          {
            id: "v1",
            x: 1100,
            y: 130,
            w: 580,
            h: 180,
            title: "Library, version 1",
            detail: "Installed for the whole computer",
            at: at("w-shared", "version"),
            until: upgrade,
          },
          {
            id: "v2",
            x: 1100,
            y: 130,
            w: 580,
            h: 180,
            title: "Library, version 2",
            detail: "Installed for the whole computer",
            tone: "violet",
            at: upgrade + 8,
            until: own,
          },
          {
            id: "e1",
            x: 1100,
            y: 0,
            w: 580,
            h: 180,
            title: "Library, version 1",
            detail: "Environment of the first project",
            at: own + 10,
          },
          {
            id: "e2",
            x: 1100,
            y: 260,
            w: 580,
            h: 180,
            title: "Library, version 2",
            detail: "Environment of the second project",
            tone: "violet",
            at: own + 18,
          },
        ]}
        edges={[
          { from: "a", to: "v1", at: at("w-shared", "version") + 8, until: upgrade },
          { from: "b", to: "v2", at: upgrade + 14, until: own, tone: "violet" },
          { from: "a", to: "v2", at: broken - 6, until: own, tone: "red", dashed: true, label: "breaks" },
          { from: "a", to: "e1", at: own + 16 },
          { from: "b", to: "e2", at: own + 24, tone: "violet" },
        ]}
      />
      <Reveal
        at={at("w-uv", "tool")}
        style={{ marginTop: 40, fontFamily: font.sans, fontSize: 38, color: color.text }}
      >
        <Mono>uv</Mono> creates environments, installs packages, writes the lock file and installs Python
      </Reveal>
      <Reveal
        at={at("w-uv", "older")}
        style={{ marginTop: 14, fontFamily: font.sans, fontSize: 32, color: color.textSoft }}
      >
        Older tools with the same ideas: <Mono>pip</Mono> and <Mono>venv</Mono>
      </Reveal>
    </>
  );
};

export const Analogy = () => {
  const { at } = useCues();
  return (
    <Points
      size={40}
      gap={44}
      items={[
        {
          at: at("a-shared"),
          text: <Pair left="A shared kitchen" right="Packages for the whole computer" tone="red" />,
        },
        {
          at: at("a-own"),
          text: <Pair left="A kitchen of your own" right="Virtual environment" tone="violet" />,
        },
        {
          at: at("a-list"),
          text: <Pair left="The shopping list: some flour" right="pyproject.toml" tone="green" code />,
        },
        {
          at: at("a-list", "lock"),
          text: <Pair left="The receipt: this brand, this date" right="uv.lock" tone="blue" code />,
        },
        {
          at: at("a-limit"),
          text: (
            <Pair left="A kitchen is expensive" right="An environment costs almost nothing" tone="amber" />
          ),
        },
      ]}
    />
  );
};

const Pair = ({ left, right, tone, code }: { left: string; right: string; tone: Tone; code?: boolean }) => (
  <span style={{ display: "inline-flex" }}>
    <span style={{ width: 760 }}>{left}</span>
    <span style={{ color: toneColor[tone], fontFamily: code ? font.mono : font.sans }}>{right}</span>
  </span>
);

export const Flow = () => {
  const { at, end } = useCues();
  const node = (id: string, i: number, title: string, detail: string, tone: Tone) => ({
    id: `f-${id}`,
    x: i * 435,
    y: 60,
    w: 375,
    h: 220,
    title,
    detail,
    tone,
    at: at(`f-${id}`),
    active: [[at(`f-${id}`), end(`f-${id}`)]] as [number, number][],
  });
  const box = (when: number, left: number, text: ReactNode) => (
    <Reveal
      at={when}
      style={{
        position: "absolute",
        top: 350,
        left,
        width: 400,
        fontFamily: font.mono,
        fontSize: 32,
        lineHeight: 1.6,
        color: color.textSoft,
        whiteSpace: "pre",
      }}
    >
      {text}
    </Reveal>
  );
  return (
    <>
      <Diagram
        width={W}
        height={330}
        nodes={[
          node("want", 0, "pyproject.toml", "What you want", "green"),
          node("resolve", 1, "Resolve", "Which versions fit together?", "amber"),
          node("lock", 2, "uv.lock", "What exactly was chosen", "blue"),
          node("install", 3, ".venv", "Installed for this project", "violet"),
        ]}
        edges={[
          { from: "f-want", to: "f-resolve", at: at("f-resolve"), tone: "amber" },
          { from: "f-resolve", to: "f-lock", at: at("f-lock") },
          { from: "f-lock", to: "f-install", at: at("f-install"), tone: "violet" },
        ]}
      />
      {box(at("f-want", "rich"), 0, "rich>=15")}
      {box(at("f-resolve", "Packages"), 435, "rich needs\n  pygments\n  markdown-it-py")}
      {box(at("f-lock", "exact"), 870, "rich 15.0.0\npygments 2.21.1\n...")}
      {box(at("f-install", "folder"), 1305, ".venv/")}
    </>
  );
};

export const Init = () => {
  const { at } = useCues();
  const tree = at("i-tree");
  const steps = useSessionSteps("init", [{ at: at("i-install", "ask") }, { at: at("i-init", "init") - 10 }]);
  return (
    <>
      <Reveal
        at={at("i-install", "Mac")}
        until={tree - 12}
        style={{ position: "absolute", top: 0, fontFamily: font.sans, fontSize: 32, color: color.textSoft }}
      >
        macOS and Linux
        <div style={{ marginTop: 14, fontFamily: font.mono, fontSize: 36, color: color.text }}>
          curl -LsSf https://astral.sh/uv/install.sh | sh
        </div>
      </Reveal>
      <div style={{ position: "absolute", top: 150, left: 0, right: 0 }}>
        <Reveal at={0} until={tree - 12}>
          <TerminalWindow height={250} fontSize={34} steps={steps} />
        </Reveal>
      </div>
      <div style={{ position: "absolute", top: 20, left: 0, right: 0 }}>
        <FileTree
          fontSize={40}
          noteX={760}
          items={[
            { depth: 0, name: "assistant/", at: tree },
            {
              depth: 1,
              name: "pyproject.toml",
              at: at("i-tree", "project"),
              tone: "green",
              note: "Name, version, dependencies",
            },
            {
              depth: 1,
              name: "README.md",
              at: at("i-tree", "project") + 8,
              note: "For people who find the project",
            },
            { depth: 1, name: "src/", at: at("i-tree", "folder"), note: "Short for source" },
            { depth: 2, name: "research_assistant/", at: at("i-tree", "Our"), note: "The package" },
            { depth: 3, name: "__init__.py", at: at("i-tree", "Our") + 8 },
            {
              depth: 3,
              name: "library.py",
              at: at("i-tree", "papers"),
              note: "The papers, from the last episode",
            },
          ]}
        />
      </div>
    </>
  );
};

export const Add = () => {
  const { at, session } = useCues();
  const tree = session("depends")[2]!;
  const swap = at("d-tree");
  return (
    <Explained
      width={1100}
      terms={[
        {
          at: at("d-env", "created"),
          term: ".venv",
          code: true,
          tone: "violet",
          body: "Created on first use",
        },
        { at: at("d-more"), term: "+", code: true, tone: "green", body: "Every package that was installed" },
        { at: at("d-tree"), term: "uv tree", code: true, body: "Who needs whom" },
      ]}
    >
      <div style={{ position: "relative" }}>
        <Reveal at={0} until={swap - 8} style={{ position: "absolute", inset: 0 }}>
          <TerminalWindow
            height={H - 94}
            fontSize={22}
            steps={[{ run: session("add")[0]!, typeAt: at("d-add", "add") - 10 }]}
          />
        </Reveal>
        <Reveal at={swap} style={{ position: "absolute", left: 0, right: 0 }}>
          <TerminalWindow height={H - 94} fontSize={34} steps={[{ run: tree, typeAt: swap + 4 }]} />
        </Reveal>
      </div>
    </Explained>
  );
};

export const LinesProject = () => {
  const { session } = useCues();
  const shown = session("project")[0]!.output.replace(
    "dependencies = []",
    session("depends")[0]!.output.trim().replace(/\n\s*/g, "").replace(",]", "]"),
  );
  return (
    <Walkthrough
      filename="pyproject.toml"
      code={shown.trimEnd()}
      fontSize={22}
      notes={[
        { beat: "l2", lines: [2, 3], title: "Name and version", body: "Of our own project." },
        { beat: "l6", lines: [6], title: "Which Python", body: "3.14 or newer.", tone: "amber" },
        {
          beat: "l7",
          lines: [7],
          title: "Dependencies",
          body: (
            <>
              <Mono>{">="}</Mono> means this version or newer.
            </>
          ),
          tone: "green",
        },
        {
          beat: "l10",
          lines: [9, 10],
          title: "A command",
          body: (
            <>
              Runs <Mono>main</Mono> in our package.
            </>
          ),
          tone: "violet",
        },
        { beat: "l12", lines: [12, 13, 14], title: "Build system", body: "Makes the project installable." },
      ]}
    />
  );
};

export const LinesCode = () => (
  <Walkthrough
    filename="src/research_assistant/__init__.py"
    fontSize={26}
    notes={[
      {
        beat: "k1",
        lines: [1, 2],
        title: "From outside",
        body: (
          <>
            Two tools from <Mono>rich</Mono>.
          </>
        ),
      },
      { beat: "k4", lines: [4], title: "Our own code", body: "After an empty line.", tone: "green" },
      { beat: "k8", lines: [8], title: "A table", body: "With two column titles." },
      {
        beat: "k10",
        lines: [10],
        title: "One row each",
        body: (
          <>
            <Mono>str</Mono> turns the number into text.
          </>
        ),
      },
      { beat: "k11", lines: [11], title: "Print it", body: "Rich works out the widths.", tone: "violet" },
    ]}
  />
);

export const Terminal = () => {
  const { at, session } = useCues();
  const swap = at("t-remove");
  const [remove, sync] = session("rebuild");
  return (
    <div style={{ position: "relative" }}>
      <Reveal at={0} until={swap - 8} style={{ position: "absolute", left: 0, right: 0 }}>
        <TerminalWindow
          height={470}
          fontSize={36}
          steps={[{ run: session("run")[0]!, typeAt: at("t-run", "write"), outputAt: at("t-out") }]}
        />
      </Reveal>
      <Reveal at={swap} style={{ position: "absolute", left: 0, right: 0 }}>
        <TerminalWindow
          height={590}
          fontSize={32}
          steps={[
            { run: remove!, typeAt: at("t-remove", "delete") },
            {
              run: sync!,
              typeAt: Math.max(at("t-sync"), typedBy({ run: remove!, typeAt: at("t-remove", "delete") }) + 8),
            },
          ]}
        />
      </Reveal>
    </div>
  );
};

export const MistakePython = () => {
  const { at } = useCues();
  return (
    <Mistake
      file="src/research_assistant/__init__.py"
      from={1}
      to={4}
      bad={1}
      sessionName="wrong-python"
      codeAt={6}
      runAt={at("m1-error") - 80}
      fontSize={26}
      terminalFontSize={23}
      fix={{ at: at("m1-error", "From"), label: "Run this instead", code: "uv run research-assistant" }}
    />
  );
};

export const MistakeName = () => {
  const { at } = useCues();
  return (
    <Mistake
      file="picture.py"
      from={1}
      to={3}
      bad={1}
      sessionName="wrong-name"
      step={1}
      codeAt={6}
      runAt={at("m2-error") - 60}
      fontSize={26}
      terminalFontSize={24}
      fix={{ at: at("m2-error", "called"), code: "import PIL" }}
    />
  );
};

export const MistakeConflict = () => {
  const { at, session } = useCues();
  const run = session("conflict")[0]!;
  return (
    <>
      <TerminalWindow
        height={400}
        fontSize={28}
        columns={96}
        steps={[{ run, typeAt: at("m3-code", "ask"), outputAt: at("m3-error") }]}
      />
      <div style={{ marginTop: 40, display: "flex", gap: 24, fontFamily: font.sans, fontSize: 34 }}>
        {(
          [
            ["Only", "Available: up to 15.0.0", "blue"],
            ["asked", "You asked for: 99 or newer", "amber"],
            ["solution", "So: no solution", "red"],
          ] as const
        ).map(([word, text, tone]) => (
          <Reveal
            key={word}
            at={at("m3-error", word)}
            style={{
              flex: 1,
              padding: "26px 30px",
              borderRadius: 12,
              border: `2px solid ${toneColor[tone]}`,
              background: color.panel,
              color: color.text,
            }}
          >
            {text}
          </Reveal>
        ))}
      </div>
    </>
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        {
          at: at("e-start", "Create"),
          text: (
            <>
              Create the project, and <Mono>uv add rich</Mono>
            </>
          ),
        },
        {
          at: at("e-second"),
          text: (
            <>
              Add <Mono>humanize</Mono>, and print a large number with <Mono>humanize.intcomma</Mono>
            </>
          ),
        },
        {
          at: at("e-pause"),
          text: (
            <>
              Delete <Mono>.venv</Mono>, run <Mono>uv sync</Mono>, and run the script again
            </>
          ),
        },
      ]}
      pauseAt={at("e-pause", "Pause")}
    />
  );
};

export const Solution = () => {
  const { at, file, session } = useCues();
  const [add, run] = session("solution");
  const typeRun = at("s-run") - 60;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <CodeBlock code={file("words.py")} filename="words.py" fontSize={30} />
      <TerminalWindow
        height={290}
        fontSize={24}
        steps={[
          { run: add!, typeAt: at("s-code", "uv") },
          {
            run: run!,
            typeAt: typeRun,
            outputAt: Math.max(at("s-run"), typedBy({ run: run!, typeAt: typeRun })),
          },
        ]}
      />
    </div>
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("sum-1", "Every"), text: "One virtual environment per project" },
        {
          at: at("sum-2"),
          text: (
            <>
              <Mono tone="green">pyproject.toml</Mono>: what you want. <Mono>uv.lock</Mono>: what you got
            </>
          ),
        },
        {
          at: at("sum-3"),
          text: (
            <>
              <Mono tone="violet">.venv</Mono> is disposable. Never share or edit it
            </>
          ),
        },
        {
          at: at("sum-4"),
          text: (
            <>
              Start programs with <Mono>uv run</Mono>
            </>
          ),
        },
      ]}
      nextAt={at("sum-next")}
      next="Errors, files and context managers"
    />
  );
};
