import type { ReactNode } from "react";
import { AbsoluteFill } from "remotion";
import {
  CodeBlock,
  Definition,
  Diagram,
  Icon,
  Mono,
  Points,
  Reveal,
  Terminal,
  typedBy,
  type FocusStep,
  type IconName,
} from "../../components";
import { useCues, useRamp } from "../../lib/scene";
import { color, font, STAGE, toneColor, type Tone } from "../../theme/tokens";

const W = STAGE.width;
const H = STAGE.height;

export const Intro = () => {
  const { at } = useCues();
  const goal = at("intro-goal", "assistant");
  const question = at("intro-question");
  return (
    <AbsoluteFill style={{ fontFamily: font.sans }}>
      <Reveal
        at={6}
        until={question - 8}
        duration={34}
        style={{ position: "absolute", left: 120, top: 150, width: 1500 }}
      >
        <div
          style={{
            fontSize: 88,
            fontWeight: 600,
            letterSpacing: "-0.035em",
            lineHeight: 1.08,
            color: color.text,
          }}
        >
          Applied AI Engineering
          <br />& Forward Deployed Engineering
        </div>
        <div style={{ marginTop: 26, fontSize: 38, color: color.textSoft }}>
          From beginner to production engineer
        </div>
      </Reveal>
      <Reveal at={goal} until={question - 8} y={0} style={{ position: "absolute", left: 120, top: 570 }}>
        <Diagram
          width={W}
          height={210}
          nodes={[
            {
              id: "papers",
              x: 0,
              y: 0,
              w: 400,
              h: 200,
              icon: "file",
              title: "Research papers",
              tone: "blue",
              at: goal,
            },
            {
              id: "app",
              x: 590,
              y: 0,
              w: 500,
              h: 200,
              icon: "speech",
              title: "AI Research Assistant",
              detail: "What you will build",
              tone: "violet",
              at: goal + 8,
              active: [[at("intro-goal", "reads"), question]],
            },
            {
              id: "answer",
              x: 1280,
              y: 0,
              w: 400,
              h: 200,
              icon: "list",
              title: "Answers with sources",
              tone: "blue",
              at: at("intro-goal", "answers"),
            },
          ]}
          edges={[
            {
              from: "papers",
              to: "app",
              at: at("intro-goal", "reads"),
              flow: [at("intro-goal", "reads"), question],
            },
            {
              from: "app",
              to: "answer",
              at: at("intro-goal", "answers"),
              tone: "violet",
              flow: [at("intro-goal", "answers"), question],
            },
          ]}
        />
      </Reveal>
      <Reveal
        at={question + 4}
        duration={30}
        style={{ position: "absolute", left: 120, top: 330, width: 1600 }}
      >
        <div style={{ fontSize: 34, color: color.blue, fontWeight: 500 }}>Phase 1, episode 1</div>
        <div
          style={{
            marginTop: 18,
            fontSize: 104,
            fontWeight: 600,
            letterSpacing: "-0.035em",
            lineHeight: 1.08,
            color: color.text,
          }}
        >
          How Python runs your code
        </div>
      </Reveal>
    </AbsoluteFill>
  );
};

export const Concept = () => {
  const { at, end } = useCues();
  const run = at("no-exe", "hand");
  // The two meanings hold the centre of the frame until the diagram needs the room.
  const settle = useRamp(at("plain-file") - 10, 30);
  return (
    <>
      <div style={{ display: "flex", gap: 90, transform: `translateY(${(1 - settle) * 170}px)` }}>
        <Definition at={at("two-things", "language")} term="Python, the language" style={{ flex: 1 }}>
          Rules for writing instructions as text.
        </Definition>
        <Definition
          at={at("two-things", "program")}
          term="Python, the program"
          tone="violet"
          style={{ flex: 1 }}
        >
          Reads that text and carries it out. It is called the{" "}
          <span style={{ color: color.text }}>interpreter</span>.
        </Definition>
      </div>
      <div style={{ position: "absolute", top: 260 }}>
        <Diagram
          width={W}
          height={390}
          nodes={[
            {
              id: "file",
              x: 0,
              y: 40,
              w: 440,
              h: 270,
              icon: "file",
              title: "reading_time.py",
              detail: "A plain text file",
              at: at("plain-file"),
              active: [[at("plain-file"), end("plain-file")]],
            },
            {
              id: "py",
              x: 620,
              y: 40,
              w: 440,
              h: 270,
              icon: "gear",
              title: "Interpreter",
              detail: "CPython 3.14",
              tone: "violet",
              at: run,
              active: [[at("cpython"), end("cpython")]],
            },
            {
              id: "out",
              x: 1240,
              y: 40,
              w: 440,
              h: 270,
              icon: "screen",
              title: "Your program runs",
              detail: "No separate executable",
              at: at("no-exe", "executable"),
            },
          ]}
          edges={[
            { from: "file", to: "py", at: run, flow: [run, end("cpython")] },
            {
              from: "py",
              to: "out",
              at: at("no-exe", "executable"),
              tone: "violet",
              flow: [at("no-exe", "run", 2), end("cpython")],
            },
          ]}
        />
      </div>
    </>
  );
};

export const Why = () => {
  const { at, end } = useCues();
  const turn = at("speed-price");
  const step = (
    id: string,
    x: number,
    title: string,
    icon: IconName,
    when: number,
    tone: Tone,
    detail?: string,
  ) => ({
    id,
    x,
    y: 0,
    w: 380,
    h: 190,
    title,
    icon,
    at: when,
    tone,
    detail,
  });
  const lane = (label: string): ReactNode => (
    <div style={{ fontFamily: font.sans, fontSize: 32, color: color.textSoft, marginBottom: 20 }}>
      {label}
    </div>
  );
  return (
    <>
      <Reveal at={0} until={turn - 6} style={{ position: "absolute", inset: 0 }}>
        <Reveal at={at("build-step", "C")}>
          {lane("C: build first, then run")}
          <Diagram
            width={W}
            height={200}
            nodes={[
              step("edit", 0, "Edit", "file", at("build-step", "C"), "blue"),
              step(
                "build",
                650,
                "Build",
                "gear",
                at("build-step", "compiler"),
                "amber",
                "Compile to machine code",
              ),
              step("run", 1300, "Run", "chip", at("build-step", "run"), "green", "Very fast"),
            ].map((n) =>
              n.id === "build"
                ? { ...n, active: [[at("build-cost", "cost"), end("build-cost")]] as [number, number][] }
                : n,
            )}
            edges={[
              { from: "edit", to: "build", at: at("build-step", "compiler") },
              { from: "build", to: "run", at: at("build-step", "run"), tone: "amber" },
            ]}
          />
        </Reveal>
        <Reveal at={at("python-trade")} style={{ marginTop: 74 }}>
          {lane("Python: just run")}
          <Diagram
            width={W}
            height={200}
            nodes={[
              step("edit", 0, "Edit", "file", at("python-trade", "edit"), "blue"),
              step("run", 1300, "Run", "loop", at("python-trade", "run"), "violet", "Slower, but immediate"),
            ]}
            edges={[
              {
                from: "edit",
                to: "run",
                at: at("python-trade", "run"),
                tone: "violet",
                flow: [at("python-trade", "run"), end("python-trade")],
              },
            ]}
          />
        </Reveal>
      </Reveal>
      <div style={{ position: "absolute", top: 10 }}>
        <Diagram
          width={W}
          height={640}
          nodes={[
            {
              id: "py",
              x: 0,
              y: 205,
              w: 460,
              h: 230,
              icon: "list",
              title: "Your Python code",
              detail: "Decides what happens",
              tone: "violet",
              at: turn,
              active: [[at("python-directs", "tells"), at("python-directs", "network")]],
            },
            {
              id: "lib",
              x: 960,
              y: 20,
              w: 720,
              h: 230,
              icon: "chip",
              title: "Libraries in C, C++ or Rust",
              detail: "Do the heavy math",
              at: at("python-directs", "libraries"),
              active: [[at("python-directs", "libraries"), at("python-directs", "and", 2)]],
            },
            {
              id: "model",
              x: 960,
              y: 390,
              w: 720,
              h: 230,
              icon: "cloud",
              title: "AI model over the network",
              detail: "Python mostly waits for the answer",
              at: at("python-directs", "calls"),
              active: [[at("python-directs", "calls"), end("python-directs")]],
            },
          ]}
          edges={[
            {
              from: "py",
              to: "lib",
              at: at("python-directs", "libraries"),
              tone: "violet",
              flow: [at("python-directs", "tells"), end("python-directs")],
            },
            {
              from: "py",
              to: "model",
              at: at("python-directs", "calls"),
              tone: "violet",
              flow: [at("python-directs", "calls"), end("python-directs")],
            },
          ]}
        />
      </div>
    </>
  );
};

const Option = ({
  at,
  icon,
  title,
  matches,
  tone,
  children,
}: {
  at: number;
  icon: IconName;
  title: string;
  matches: string;
  tone: Tone;
  children: ReactNode;
}) => (
  <Reveal at={at} style={{ flex: 1, fontFamily: font.sans }}>
    <Icon name={icon} size={120} color={toneColor[tone]} />
    <div style={{ marginTop: 26, fontSize: 44, fontWeight: 600, color: color.text }}>{title}</div>
    <div style={{ marginTop: 6, fontSize: 32, color: toneColor[tone] }}>{matches}</div>
    <div style={{ marginTop: 24, fontSize: 34, lineHeight: 1.5, color: color.textSoft }}>{children}</div>
  </Reveal>
);

export const Analogy = () => {
  const { at } = useCues();
  const options = at("printed");
  return (
    <>
      <Reveal at={0} until={options - 12} y={0} style={{ position: "absolute", top: 180 }}>
        <Diagram
          width={W}
          height={260}
          nodes={[
            {
              id: "you",
              x: 160,
              y: 0,
              w: 480,
              h: 240,
              icon: "person",
              title: "Your speech",
              detail: "In English",
              at: at("speech", "speech") - 6,
            },
            {
              id: "them",
              x: 1040,
              y: 0,
              w: 480,
              h: 240,
              icon: "people",
              title: "Your audience",
              detail: "Speaks Japanese",
              tone: "violet",
              at: at("speech", "audience") - 6,
            },
          ]}
          edges={[
            {
              from: "you",
              to: "them",
              at: at("speech", "speaks"),
              label: "How does it get across?",
              dashed: true,
            },
          ]}
        />
      </Reveal>
      <div style={{ display: "flex", gap: 110, marginTop: 14 }}>
        <Option
          at={at("printed")}
          icon="book"
          title="Printed translation"
          matches="Like a compiler"
          tone="amber"
        >
          <Reveal at={at("printed", "fast")}>Fast to read once it exists.</Reveal>
          <Reveal at={at("printed", "change")}>Every change means printing again.</Reveal>
        </Option>
        <Option
          at={at("live")}
          icon="people"
          title="Live interpreter"
          matches="Closer to Python"
          tone="violet"
        >
          <Reveal at={at("live", "speak")}>Works as you speak.</Reveal>
          <Reveal at={at("live", "change")}>Change a sentence and carry on.</Reveal>
        </Option>
      </div>
      <Reveal
        at={at("limit", "reads")}
        style={{
          position: "absolute",
          top: 520,
          left: 0,
          right: 0,
          paddingTop: 30,
          borderTop: `1px solid ${color.line}`,
          fontFamily: font.sans,
          fontSize: 36,
          lineHeight: 1.45,
          color: color.text,
        }}
      >
        Where the analogy stops: Python checks the grammar of the{" "}
        <span style={{ color: color.amber }}>whole file</span> before it runs line one.
      </Reveal>
    </>
  );
};

export const Architecture = () => {
  const { at, end } = useCues();
  const last = end("every-run");
  const stop = at("parse", "wrong");
  const y = 190;
  const box = { y, w: 268, h: 260 };
  return (
    <div style={{ position: "absolute", top: 0 }}>
      <Reveal
        at={at("open-up")}
        y={0}
        style={{
          position: "absolute",
          left: 340,
          top: 96,
          width: 1000,
          height: 420,
          borderRadius: 20,
          border: `1.5px dashed ${color.line}`,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 22,
            left: 30,
            fontFamily: font.sans,
            fontSize: 28,
            color: color.textSoft,
          }}
        >
          CPython
        </div>
      </Reveal>
      <Diagram
        width={W}
        height={H}
        nodes={[
          {
            id: "src",
            x: 0,
            ...box,
            icon: "file",
            title: "reading_time.py",
            detail: "Source text",
            at: at("open-up", "left"),
            active: [[at("open-up", "left"), at("parse")]],
          },
          {
            id: "parse",
            x: 370,
            ...box,
            icon: "tree",
            title: "Parse",
            detail: "Check grammar",
            at: at("parse", "parses"),
            active: [[at("parse", "parses"), end("parse")]],
          },
          {
            id: "byte",
            x: 706,
            ...box,
            icon: "list",
            title: "Compile",
            detail: "Produce bytecode",
            at: at("compile", "compiles"),
            active: [[at("compile", "compiles"), end("compile")]],
          },
          {
            id: "vm",
            x: 1042,
            ...box,
            icon: "loop",
            title: "Execute",
            detail: "Virtual machine",
            tone: "violet",
            at: at("vm", "virtual"),
            active: [[at("vm", "virtual"), end("vm")]],
          },
          {
            id: "out",
            x: 1412,
            ...box,
            icon: "screen",
            title: "Output",
            detail: "On your screen",
            tone: "green",
            at: at("vm", "output"),
            active: [[at("vm", "output"), last]],
          },
        ]}
        edges={[
          { from: "src", to: "parse", at: at("parse", "parses"), flow: [at("parse", "parses"), last] },
          {
            from: "parse",
            to: "byte",
            at: at("compile", "compiles"),
            flow: [at("compile", "compiles"), last],
          },
          { from: "byte", to: "vm", at: at("vm", "virtual"), flow: [at("vm", "virtual"), last] },
          { from: "vm", to: "out", at: at("vm", "output"), tone: "violet", flow: [at("vm", "output"), last] },
        ]}
      />
      <Reveal
        at={stop}
        until={end("parse")}
        style={{
          position: "absolute",
          left: 370,
          top: 552,
          fontFamily: font.sans,
          fontSize: 34,
          color: color.red,
        }}
      >
        Grammar error: stop here, run nothing
      </Reveal>
      <Reveal
        at={at("compile", "load")}
        until={end("compile")}
        style={{
          position: "absolute",
          left: 706,
          top: 552,
          fontFamily: font.mono,
          fontSize: 30,
          color: color.blue,
        }}
      >
        load a value, divide two values
      </Reveal>
      <Reveal
        at={at("every-run", "automatically")}
        style={{
          position: "absolute",
          left: 340,
          top: 552,
          width: 1000,
          textAlign: "center",
          fontFamily: font.sans,
          fontSize: 34,
          color: color.text,
        }}
      >
        Automatic, in memory, every time you run the file
      </Reveal>
    </div>
  );
};

export const Bytecode = () => {
  const { at, session, file } = useCues();
  const run = session("bytecode")[0]!;
  const typeAt = at("dis-run", "tool");
  const steps: [string, string][] = [
    ["load", "Load word_count"],
    ["load2", "Load words_per_minute"],
    ["apply", "Divide them"],
    ["store", "Store the result as minutes"],
  ];
  const when: Record<string, number> = {
    load: at("dis-read", "load", 1),
    load2: at("dis-read", "load", 2),
    apply: at("dis-read", "apply"),
    store: at("dis-read", "store"),
  };
  return (
    <>
      <CodeBlock code={file("divide.py")} filename="divide.py" fontSize={34} />
      <div style={{ display: "flex", gap: 50, marginTop: 28 }}>
        <Terminal steps={[{ run, typeAt }]} height={430} fontSize={27} style={{ width: 1080 }} />
        <div style={{ flex: 1, paddingTop: 70 }}>
          <Points size={33} gap={26} items={steps.map(([key, text]) => ({ at: when[key]!, text }))} />
        </div>
      </div>
    </>
  );
};

export const FirstProgram = () => {
  const { at, end, file } = useCues();
  return (
    <>
      <CodeBlock
        code={file("reading_time.py")}
        filename="reading_time.py"
        fontSize={33}
        style={{ height: H }}
        typing={[
          {
            from: 1,
            to: 4,
            at: at("code-facts", "title"),
            duration: end("code-facts") - at("code-facts", "title"),
          },
          { from: 5, to: 6, at: at("code-calc"), duration: 70 },
          { from: 7, to: 9, at: at("code-print"), duration: 75 },
          { from: 10, to: 11, at: at("code-print", "if"), duration: 95 },
        ]}
      />
      <Reveal
        at={at("code-goal", "research")}
        until={at("code-facts") - 4}
        style={{
          position: "absolute",
          top: 250,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: font.sans,
        }}
      >
        <div style={{ fontSize: 32, color: color.blue }}>The goal</div>
        <div style={{ marginTop: 14, fontSize: 48, fontWeight: 600, color: color.text }}>
          How long will this paper take to read?
        </div>
      </Reveal>
    </>
  );
};

export const LineByLine = () => {
  const { at, file, scene } = useCues();
  const notes: { beat: string; lines: number[]; title: string; body: ReactNode; tone?: Tone }[] = [
    {
      beat: "l1",
      lines: [1],
      title: "Variable",
      body: (
        <>
          A name for a value. <Mono>=</Mono> makes the name refer to the value on its right.
        </>
      ),
    },
    {
      beat: "l1-string",
      lines: [1],
      title: "String",
      body: (
        <>
          Text, written in quotes. <Mono>"…"</Mono> and <Mono>'…'</Mono> both work.
        </>
      ),
    },
    {
      beat: "l2",
      lines: [2, 3],
      title: "Integer",
      body: (
        <>
          A whole number. Names use <Mono>snake_case</Mono>: lowercase words and underscores.
        </>
      ),
    },
    {
      beat: "l5",
      lines: [5],
      title: "Division",
      body: (
        <>
          <Mono>/</Mono> gives a float, a number with a decimal point. <Mono>6000 / 200</Mono> is{" "}
          <Mono>30.0</Mono>.
        </>
      ),
    },
    {
      beat: "l7",
      lines: [7],
      title: "Function call",
      body: (
        <>
          <Mono>print</Mono> is a named piece of code. The parentheses run it.
        </>
      ),
    },
    {
      beat: "l8",
      lines: [8],
      title: "Several values",
      body: (
        <>
          Separate them with commas. <Mono>print</Mono> adds a space between them.
        </>
      ),
    },
    {
      beat: "l10",
      lines: [10],
      title: "Condition",
      body: <>The colon says that a block starts on the next line.</>,
    },
    {
      beat: "l11",
      lines: [11],
      title: "Block",
      body: (
        <>
          Four spaces put this line inside the <Mono>if</Mono>. Python uses indentation, not braces.
        </>
      ),
      tone: "violet",
    },
  ];
  const focus: FocusStep[] = notes.map((n) => ({ lines: n.lines, at: at(n.beat), tone: n.tone }));
  return (
    <div style={{ display: "flex", gap: 60 }}>
      <CodeBlock
        code={file("reading_time.py")}
        filename="reading_time.py"
        fontSize={29}
        focus={focus}
        style={{ width: 1060, height: H - 60 }}
      />
      <div style={{ flex: 1, position: "relative" }}>
        {notes.map((n, i) => {
          const next = notes[i + 1];
          return (
            <Reveal
              key={n.beat}
              at={at(n.beat) + 4}
              until={next ? at(next.beat) - 8 : scene.durationInFrames}
              style={{ position: "absolute", top: 90, left: 0, right: 0, fontFamily: font.sans }}
            >
              <div style={{ fontSize: 28, color: color.muted }}>
                {n.lines.length > 1 ? `Lines ${n.lines[0]} and ${n.lines[1]}` : `Line ${n.lines[0]}`}
              </div>
              <div
                style={{ marginTop: 10, fontSize: 52, fontWeight: 600, color: toneColor[n.tone ?? "blue"] }}
              >
                {n.title}
              </div>
              <div style={{ marginTop: 22, fontSize: 36, lineHeight: 1.5, color: color.text }}>{n.body}</div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
};

export const RunIt = () => {
  const { at, session } = useCues();
  return (
    <Terminal
      height={H - 70}
      fontSize={36}
      steps={[
        { run: session("version")[0]!, typeAt: at("t-check", "type", 2), outputAt: at("t-ready") - 6 },
        { run: session("run")[0]!, typeAt: at("t-run"), outputAt: at("t-output") },
      ]}
    />
  );
};

export const Repl = () => {
  const { at, session } = useCues();
  const [divide, type] = session("repl");
  const start = { kind: "shell" as const, input: "python3", output: "", exitCode: 0 };
  return (
    <div style={{ display: "flex", gap: 60 }}>
      <Terminal
        height={H - 114}
        fontSize={36}
        style={{ width: 1060 }}
        steps={[
          { run: start, typeAt: at("r-what", "type") },
          { run: divide!, typeAt: at("r-divide", "what"), outputAt: at("r-divide", "30.0") },
          { run: type!, typeAt: at("r-type"), outputAt: at("r-type", "says") },
        ]}
      />
      <div style={{ paddingTop: 60, flex: 1 }}>
        <Definition at={at("r-what", "REPL")} term="REPL">
          <Reveal at={at("r-what", "read")}>Read what you type</Reveal>
          <Reveal at={at("r-what", "evaluate")}>Evaluate it</Reveal>
          <Reveal at={at("r-what", "print")}>Print the answer</Reveal>
          <Reveal at={at("r-what", "loop")}>Loop back for more</Reveal>
        </Definition>
        <Reveal
          at={at("r-type", "leave")}
          style={{ marginTop: 44, fontFamily: font.sans, fontSize: 32, color: color.textSoft }}
        >
          Leave with <Mono>exit</Mono>
        </Reveal>
      </div>
    </div>
  );
};

/** The faulty lines above, what Python said about them below. */
const Mistake = ({
  file: name,
  from,
  to,
  bad,
  sessionName,
  codeAt,
  runAt,
}: {
  file: string;
  from: number;
  to: number;
  bad: number;
  sessionName: string;
  codeAt: number;
  runAt: number;
}) => {
  const { file, session } = useCues();
  const run = session(sessionName)[0]!;
  const fontSize = 28;
  const codeHeight = 54 + 48 + (to - from + 1) * Math.round(fontSize * 1.62);
  const gap = 22;
  const code = file(name)
    .split("\n")
    .slice(from - 1, to)
    .join("\n");
  return (
    <>
      <Reveal at={codeAt}>
        <CodeBlock
          code={code}
          firstLine={from}
          filename={name}
          fontSize={fontSize}
          focus={[
            { lines: [], at: codeAt },
            { lines: [bad - from + 1], at: codeAt + 40, tone: "red" },
          ]}
        />
      </Reveal>
      <Reveal at={runAt - 14} style={{ marginTop: gap }}>
        <Terminal height={H - codeHeight - gap - 54} fontSize={26} steps={[{ run, typeAt: runAt }]} />
      </Reveal>
    </>
  );
};

export const MistakesList = () => {
  const { at } = useCues();
  const list = at("m-intro", "three");
  return (
    <div style={{ paddingTop: 60 }}>
      <Points
        size={44}
        gap={40}
        items={["A missing indent", "A number in quotes", "A command in the wrong place"].map((text, i) => ({
          at: list + i * 16,
          text,
        }))}
      />
    </div>
  );
};

export const MistakeIndent = () => {
  const { at } = useCues();
  return (
    <Mistake
      file="bad_indent.py"
      from={7}
      to={11}
      bad={11}
      sessionName="bad-indent"
      codeAt={at("m1-code")}
      runAt={at("m1-code", "Python")}
    />
  );
};

export const MistakeText = () => {
  const { at } = useCues();
  return (
    <Mistake
      file="text_number.py"
      from={2}
      to={5}
      bad={3}
      sessionName="text-number"
      codeAt={at("m2-code")}
      runAt={at("m2-error")}
    />
  );
};

export const MistakePlace = () => {
  const { at, session } = useCues();
  const run = session("wrong-place")[0]!;
  return (
    <>
      <Terminal height={330} fontSize={34} steps={[{ run, typeAt: at("m3-code", "typing") }]} />
      <div style={{ display: "flex", gap: 90, marginTop: 44 }}>
        <Definition
          at={at("m3-code", "Three")}
          term={<Mono tone="violet">{">>>"}</Mono>}
          tone="violet"
          style={{ flex: 1 }}
        >
          Python is listening. Type Python here.
        </Definition>
        <Definition at={at("m-read", "last")} term="Reading an error" tone="amber" style={{ flex: 1 }}>
          Last line first: it names the problem. Then find the line number.
        </Definition>
      </div>
    </>
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <div style={{ paddingTop: 20 }}>
      <Points
        size={42}
        gap={36}
        items={[
          {
            at: at("e-type", "create"),
            text: (
              <>
                Type <Mono>reading_time.py</Mono> yourself and run it
              </>
            ),
          },
          {
            at: at("e-extend", "add"),
            text: (
              <>
                Add <Mono>papers_per_week = 5</Mono>
              </>
            ),
          },
          { at: at("e-extend", "calculate"), text: <>Calculate and print the total minutes for a week</> },
          {
            at: at("e-extend", "if"),
            text: (
              <>
                If the total is more than <Mono>120</Mono>, print a warning
              </>
            ),
          },
        ]}
      />
      <Reveal at={at("e-pause")} style={{ marginTop: 70, display: "flex", alignItems: "center", gap: 26 }}>
        <div style={{ display: "flex", gap: 12 }}>
          {[0, 1].map((i) => (
            <div key={i} style={{ width: 16, height: 54, borderRadius: 4, background: color.violet }} />
          ))}
        </div>
        <span style={{ fontFamily: font.sans, fontSize: 40, color: color.text }}>
          Pause the video and try it
        </span>
      </Reveal>
    </div>
  );
};

export const Solution = () => {
  const { at, file, session } = useCues();
  const run = session("solution")[0]!;
  const typeAt = at("s-run") - 60;
  return (
    <div style={{ display: "flex", gap: 30, alignItems: "flex-start" }}>
      <CodeBlock
        code={file("weekly_reading.py")}
        filename="weekly_reading.py"
        fontSize={28}
        style={{ width: 990 }}
        focus={[
          { lines: [], at: 0 },
          { lines: [6], at: at("s-code", "Line") },
          { lines: [], at: typeAt },
          { lines: [10, 11], at: at("s-run", "condition"), tone: "violet" },
        ]}
      />
      <Terminal
        height={48 + 11 * 45}
        fontSize={24}
        style={{ width: 660 }}
        steps={[{ run, typeAt, outputAt: Math.max(typedBy({ run, typeAt }), at("s-run")) }]}
      />
    </div>
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <div style={{ paddingTop: 16 }}>
      <Points
        size={42}
        gap={38}
        items={[
          { at: at("sum-1", "Python"), text: "Python is a language, and the interpreter that runs it" },
          { at: at("sum-2"), text: "Parse, compile to bytecode, execute: all in one command" },
          { at: at("sum-3"), text: "Grammar errors stop everything. Other errors wait for their line" },
          { at: at("sum-4"), text: "Indentation decides which lines belong together" },
        ]}
      />
      <Reveal
        at={at("sum-next")}
        style={{
          marginTop: 74,
          paddingTop: 34,
          borderTop: `1px solid ${color.line}`,
          fontFamily: font.sans,
          fontSize: 36,
          color: color.textSoft,
        }}
      >
        Next: <span style={{ color: color.text }}>Values, types and text</span>
      </Reveal>
    </div>
  );
};
