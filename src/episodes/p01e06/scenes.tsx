import { AbsoluteFill } from "remotion";
import {
  CodeBlock,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
  Explained,
  FileTree,
  Icon,
  InfoCard,
  Mistake,
  Mono,
  Recap,
  Reveal,
  Statement,
  Terminal as TerminalWindow,
  typedBy,
  useSessionSteps,
  Walkthrough,
} from "../../components";
import { useCues } from "../../lib/scene";
import { color, font, STAGE } from "../../theme/tokens";

const W = STAGE.width;
const H = STAGE.height;

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 1, episode 6" title="Modules, packages and the standard library" />
      <div
        style={{
          position: "absolute",
          left: 120,
          top: 470,
          width: W,
          display: "grid",
          gridTemplateColumns: "repeat(14, 1fr)",
          rowGap: 34,
          justifyItems: "center",
        }}
      >
        {Array.from({ length: 42 }, (_, i) => (
          <Reveal
            key={i}
            at={i === 0 ? at("intro-one", "program") : at("intro-one", "hundreds") + i * 1.5}
            duration={14}
          >
            <Icon
              name={i % 7 === 6 ? "folder" : "file"}
              size={74}
              color={i % 7 === 6 ? color.violet : color.blue}
            />
          </Reveal>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const CARD = { height: 270, paddingTop: 44 };

export const Concept = () => {
  const { at } = useCues();
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
      <InfoCard
        at={at("c-module")}
        name="Module"
        example="timing.py"
        meaning="One Python file"
        tone="blue"
        style={CARD}
      />
      <InfoCard
        at={at("c-import")}
        name="Import"
        example="import timing"
        meaning="Find it, load it, use it"
        tone="amber"
        style={CARD}
      />
      <InfoCard
        at={at("c-package")}
        name="Package"
        example="research_assistant.timing"
        meaning="A folder of modules"
        tone="violet"
        style={CARD}
      />
      <InfoCard
        at={at("c-standard")}
        name="Standard library"
        example="datetime, pathlib, statistics"
        meaning="Installed together with Python"
        tone="green"
        style={CARD}
      />
    </div>
  );
};

export const Why = () => {
  const { at } = useCues();
  const names = at("w-names");
  const solve = at("w-solve");
  return (
    <>
      <Reveal
        at={at("w-find", "file")}
        until={names - 10}
        style={{ position: "absolute", inset: 0, display: "flex", gap: 60, alignItems: "center" }}
      >
        <div
          style={{
            width: 420,
            height: 600,
            padding: 30,
            borderRadius: 14,
            border: `1px solid ${color.line}`,
            background: color.panel,
            overflow: "hidden",
          }}
        >
          {Array.from({ length: 46 }, (_, i) => (
            <div
              key={i}
              style={{
                height: 5,
                marginBottom: 7,
                marginLeft: ((i * 7) % 4) * 22,
                width: 120 + ((i * 53) % 170),
                borderRadius: 3,
                background: i % 9 === 0 ? color.violet : "#465069",
              }}
            />
          ))}
        </div>
        <div style={{ fontFamily: font.sans, fontSize: 48, lineHeight: 1.5, color: color.text }}>
          everything.py
          <div style={{ fontSize: 38, color: color.textSoft }}>5,000 lines, and everybody edits it</div>
        </div>
      </Reveal>
      <Reveal
        at={at("w-names", "clean")}
        until={solve - 10}
        style={{ position: "absolute", top: 0, left: 0, right: 0 }}
      >
        <CodeBlock
          code={
            "def clean(title):\n    return title.strip()\n\n\ndef clean(author):\n    return author.title()"
          }
          filename="everything.py"
          fontSize={38}
          focus={[
            { lines: [], at: 0 },
            { lines: [5, 6], at: at("w-names", "replaces"), tone: "red" },
          ]}
        />
      </Reveal>
      <Reveal
        at={solve}
        style={{ position: "absolute", top: 40, left: 0, right: 0, display: "flex", gap: 40 }}
      >
        {(["titles", "authors"] as const).map((m) => (
          <div key={m} style={{ flex: 1 }}>
            <CodeBlock
              code={
                m === "titles"
                  ? "def clean(title):\n    return title.strip()"
                  : "def clean(author):\n    return author.title()"
              }
              filename={`${m}.py`}
              fontSize={36}
            />
            <Reveal
              at={at("w-solve", m)}
              style={{
                marginTop: 50,
                fontFamily: font.mono,
                fontSize: 48,
                color: m === "titles" ? color.blue : color.violet,
              }}
            >
              {m}.clean
            </Reveal>
          </div>
        ))}
      </Reveal>
    </>
  );
};

export const Analogy = () => {
  const { at, end } = useCues();
  return (
    <>
      <Diagram
        width={W}
        height={420}
        nodes={[
          {
            id: "shelf",
            x: 0,
            y: 60,
            w: 500,
            h: 250,
            icon: "stack",
            title: "A shelf",
            detail: "Package",
            tone: "violet",
            at: at("a-book", "shelf"),
          },
          {
            id: "book",
            x: 640,
            y: 60,
            w: 400,
            h: 250,
            icon: "book",
            title: "A book",
            detail: "Module",
            at: at("a-book", "book"),
          },
          {
            id: "desk",
            x: 1180,
            y: 60,
            w: 500,
            h: 250,
            icon: "person",
            title: "Your desk",
            detail: "Your program",
            tone: "green",
            at: at("a-borrow", "desk"),
            active: [[at("a-borrow", "already"), end("a-borrow")]],
          },
        ]}
        edges={[
          { from: "shelf", to: "book", at: at("a-borrow", "finds"), tone: "violet" },
          {
            from: "book",
            to: "desk",
            label: "import",
            at: at("a-borrow", "lands"),
            flow: [at("a-borrow", "lands"), at("a-borrow", "lands") + 60],
          },
        ]}
      />
      <div
        style={{
          display: "flex",
          gap: 60,
          fontFamily: font.sans,
          fontSize: 35,
          lineHeight: 1.45,
          color: color.text,
        }}
      >
        <Reveal at={at("a-standard")} style={{ flex: 1 }}>
          Standard library: what every branch has from the day it opens
        </Reveal>
        <Reveal at={at("a-limit", "module")} style={{ flex: 1 }}>
          Unlike a book, a module <span style={{ color: color.amber }}>runs</span> when it is first imported
        </Reveal>
      </div>
    </>
  );
};

export const Search = () => {
  const { at, end } = useCues();
  const node = (id: string, i: number, title: string, detail: string, beat: string, from: number) => ({
    id,
    x: i * 435,
    y: 130,
    w: 375,
    h: 210,
    title,
    detail,
    at: from,
    active: [[at(beat), end(beat)]] as [number, number][],
  });
  return (
    <>
      <Reveal
        at={at("s-loaded", "import")}
        style={{ position: "absolute", top: 10, fontFamily: font.mono, fontSize: 50, color: color.text }}
      >
        <span style={{ color: color.violet }}>import</span> timing
      </Reveal>
      <Diagram
        width={W}
        height={400}
        nodes={[
          {
            ...node(
              "loaded",
              0,
              "1. Loaded before?",
              "If so, use that",
              "s-loaded",
              at("s-loaded", "checks"),
            ),
            tone: "amber",
          },
          node("find", 1, "2. Find the file", "First match wins", "s-find", at("s-find")),
          {
            ...node("run", 2, "3. Run it once", "From top to bottom", "s-exec", at("s-exec")),
            tone: "violet",
          },
          { ...node("name", 3, "4. Keep the name", "timing", "s-name", at("s-name")), tone: "green" },
        ]}
        edges={[
          { from: "loaded", to: "find", label: "no", at: at("s-find") },
          { from: "find", to: "run", at: at("s-exec") },
          { from: "run", to: "name", at: at("s-name") },
        ]}
      />
      <Reveal
        at={at("s-find", "looks")}
        style={{
          marginTop: 20,
          display: "flex",
          gap: 24,
          alignItems: "center",
          fontFamily: font.sans,
          fontSize: 34,
        }}
      >
        <span style={{ color: color.textSoft }}>Search order</span>
        {(
          [
            ["script", "Your script's folder"],
            ["standard", "Standard library"],
            ["packages", "Installed packages"],
          ] as const
        ).map(([word, text], i) => (
          <Reveal
            key={word}
            at={at("s-find", word)}
            style={{
              padding: "18px 28px",
              borderRadius: 12,
              border: `1px solid ${color.line}`,
              background: color.panel,
              color: color.text,
            }}
          >
            <span style={{ marginRight: 16, fontFamily: font.mono, color: color.blue }}>{i + 1}</span>
            {text}
          </Reveal>
        ))}
      </Reveal>
    </>
  );
};

export const Import = () => {
  const { at, file } = useCues();
  const steps = useSessionSteps("import", [
    { at: at("r-first", "import") - 20 },
    { at: at("r-dot", "reach") },
    { at: at("r-again") },
    { at: at("r-from") },
    { at: at("r-from", "call") },
  ]);
  return (
    <div style={{ display: "flex", gap: 30 }}>
      <CodeBlock
        code={file("timing.py")}
        filename="timing.py"
        fontSize={27}
        style={{ width: 830, height: 640 }}
        focus={[
          { lines: [], at: 0 },
          { lines: [5], at: at("r-first", "print"), tone: "amber" },
          { lines: [1, 2], at: at("r-dot") },
          { lines: [], at: at("r-again") },
        ]}
      />
      <TerminalWindow height={586} fontSize={28} style={{ flex: 1 }} steps={steps} />
    </div>
  );
};

export const Standard = () => {
  const { at } = useCues();
  const steps = useSessionSteps("standard", [
    { at: at("l-math") },
    { at: at("l-math", "rounds") - 20 },
    { at: at("l-stat") },
    { at: at("l-stat", "calculate") },
    { at: at("l-path") },
    { at: at("l-path", "Here") - 10 },
  ]);
  return (
    <Explained
      width={1040}
      terms={[
        { at: at("l-math"), term: "math", code: true, body: "Rounding, roots, and more" },
        { at: at("l-stat"), term: "statistics", code: true, tone: "green", body: "Mean, median, spread" },
        { at: at("l-path"), term: "pathlib", code: true, tone: "violet", body: "File and folder paths" },
        {
          at: at("l-habit", "check"),
          term: "Look here first",
          tone: "amber",
          body: "Before you write your own",
        },
      ]}
    >
      <TerminalWindow height={H - 94} fontSize={32} steps={steps} />
    </Explained>
  );
};

export const Layout = () => {
  const { at } = useCues();
  return (
    <FileTree
      fontSize={40}
      noteX={760}
      items={[
        { depth: 0, name: "assistant/", at: at("y-tree"), note: "The project folder" },
        { depth: 1, name: "research_assistant/", at: at("y-tree", "folder"), note: "The package" },
        { depth: 2, name: "__init__.py", at: at("y-init"), tone: "amber", note: "Marks the package. Empty." },
        { depth: 2, name: "library.py", at: at("y-tree", "library"), note: "The papers" },
        {
          depth: 2,
          name: "timing.py",
          at: at("y-tree", "timing"),
          note: (
            <>
              <Mono>reading_time</Mono> and <Mono>advice</Mono>
            </>
          ),
        },
        { depth: 1, name: "main.py", at: at("y-main"), tone: "green", note: "The file we start" },
      ]}
    />
  );
};

export const Guard = () => {
  const { at, file } = useCues();
  const steps = useSessionSteps("who", [{ at: at("g-two") }, { at: at("g-two", "import") - 20 }]);
  return (
    <>
      <CodeBlock code={file("who.py").trimEnd()} filename="who.py" fontSize={38} />
      <TerminalWindow height={260} fontSize={34} style={{ marginTop: 26 }} steps={steps} />
      <Reveal
        at={at("g-two", "So")}
        style={{ marginTop: 32, fontFamily: font.sans, fontSize: 38, color: color.text }}
      >
        <Mono tone="violet">"__main__"</Mono> means: this file was started directly
      </Reveal>
    </>
  );
};

export const Code = () => {
  const { at, end, file } = useCues();
  return (
    <CodeBlock
      code={file("main.py")}
      filename="main.py"
      fontSize={27}
      style={{ height: 676 }}
      typing={[
        {
          from: 1,
          to: 4,
          at: at("code-import"),
          duration: at("code-import", "The") - at("code-import") + 40,
        },
        { from: 5, to: 11, at: at("code-main"), duration: at("code-main", "bottom") - at("code-main") },
        {
          from: 12,
          to: 13,
          at: at("code-main", "bottom") + 4,
          duration: end("code-main") - at("code-main", "bottom") - 12,
        },
      ]}
      focus={[
        { lines: [], at: 0 },
        { lines: [1], at: at("code-import", "dot") },
        { lines: [], at: at("code-main") },
      ]}
    />
  );
};

export const Lines = () => (
  <Walkthrough
    filename="main.py"
    fontSize={24}
    notes={[
      {
        beat: "l1",
        lines: [1],
        title: "One name",
        body: (
          <>
            From the module <Mono>library</Mono>, the list <Mono>papers</Mono>.
          </>
        ),
      },
      { beat: "l2", lines: [2], title: "Two names", body: "Separated by a comma." },
      {
        beat: "l5",
        lines: [5],
        title: "Only a convention",
        body: (
          <>
            <Mono>main</Mono> is an ordinary function.
          </>
        ),
      },
      {
        beat: "l12",
        lines: [12],
        title: "The main guard",
        body: "True if started directly. False if imported.",
        tone: "violet",
      },
      { beat: "l13", lines: [13], title: "Start", body: "Everything begins here.", tone: "green" },
    ]}
  />
);

export const Terminal = () => {
  const { at, session } = useCues();
  return (
    <>
      <TerminalWindow
        height={290}
        fontSize={36}
        steps={[{ run: session("run")[0]!, typeAt: at("t-run"), outputAt: at("t-out") }]}
      />
      <Statement at={at("t-out", "Changing")} top={410}>
        <span style={{ color: color.violet, fontWeight: 600 }}>Refactoring</span>: changing the structure, not
        the behaviour
      </Statement>
    </>
  );
};

export const MistakeShadow = () => {
  const { at } = useCues();
  return (
    <Mistake
      file="shadow/report.py"
      from={1}
      to={3}
      bad={1}
      sessionName="shadow"
      codeAt={6}
      runAt={at("m1-error") - 60}
      fontSize={26}
      terminalFontSize={20}
      fix={{
        at: at("m1-error", "Never"),
        label: "Rename your file",
        code: "statistics.py -> statistics_notes.py",
      }}
    />
  );
};

export const MistakeNoisy = () => {
  const { at } = useCues();
  return (
    <Mistake
      file="noisy.py"
      from={1}
      to={4}
      bad={4}
      sessionName="noisy"
      codeAt={6}
      runAt={at("m2-error") - 10}
      fix={{ at: at("m2-error", "guard"), label: "Put it under", code: 'if __name__ == "__main__":' }}
    />
  );
};

export const MistakeInside = () => {
  const { at } = useCues();
  return (
    <Mistake
      file="research_assistant/count.py"
      from={1}
      to={3}
      bad={1}
      sessionName="inside"
      codeAt={6}
      runAt={at("m3-error") - 75}
      fontSize={26}
      terminalFontSize={24}
      fix={{
        at: at("m3-error", "Stay"),
        label: "Run this instead",
        code: "python3 -m research_assistant.count",
      }}
    />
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
              <Mono>lengths.py</Mono> with <Mono>average_pages(papers)</Mono>, using <Mono>mean</Mono>
            </>
          ),
        },
        { at: at("e-second"), text: "A main guard that tries it with two made-up papers" },
        {
          at: at("e-pause"),
          text: (
            <>
              <Mono>average.py</Mono> imports it, and uses the papers from the package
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
  const [first, second] = session("solution");
  const typeAt = at("s-run") - 50;
  const next = Math.max(at("s-run", "when") - 20, typedBy({ run: first!, typeAt }) + 10);
  return (
    <div style={{ display: "flex", gap: 30 }}>
      <CodeBlock
        code={file("lengths.py")}
        filename="lengths.py"
        fontSize={23}
        style={{ width: 910, height: 500 }}
        focus={[
          { lines: [], at: 0 },
          { lines: [1], at: at("s-code", "import") },
          { lines: [4, 5], at: at("s-code", "function"), tone: "green" },
          { lines: [8, 9], at: at("s-code", "guard"), tone: "violet" },
          { lines: [], at: at("s-use") },
        ]}
      />
      <div style={{ flex: 1 }}>
        <Reveal at={at("s-use")}>
          <CodeBlock code={file("average.py")} filename="average.py" fontSize={22} />
        </Reveal>
        <TerminalWindow
          height={226}
          fontSize={27}
          style={{ marginTop: 24 }}
          steps={[
            { run: first!, typeAt },
            { run: second!, typeAt: next },
          ]}
        />
      </div>
    </div>
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("sum-1", "module"), text: "A module is a file. A package is a folder of modules" },
        { at: at("sum-2"), text: "The first import runs the whole file. After that, Python reuses it" },
        { at: at("sum-3"), text: "The main guard separates starting from importing" },
        { at: at("sum-4"), text: "Look in the standard library first" },
      ]}
      nextAt={at("sum-next")}
      next="Environments and dependencies with uv"
    />
  );
};
