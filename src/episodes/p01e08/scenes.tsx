import type { ReactNode } from "react";
import { AbsoluteFill } from "remotion";
import {
  CodeBlock,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
  Explained,
  InfoCard,
  Mistake,
  Mono,
  part,
  Recap,
  Reveal,
  SolutionRun,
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
    ["missing", "FileNotFoundError", "The file is missing"],
    ["full", "OSError", "The disk is full"],
    ["twelve", "ValueError", '"twelve" is not a number'],
  ] as const;
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 1, episode 8" title="Errors, files and context managers" />
      <div style={{ position: "absolute", left: 120, top: 480, width: W, display: "flex", gap: 30 }}>
        {items.map(([word, name, text]) => (
          <Reveal
            key={word}
            at={at("intro-one", word)}
            style={{
              flex: 1,
              padding: "38px 36px",
              borderRadius: 14,
              border: `1px solid ${color.line}`,
              background: color.panel,
            }}
          >
            <div style={{ fontFamily: font.mono, fontSize: 36, color: color.red }}>{name}</div>
            <div style={{ marginTop: 14, fontFamily: font.sans, fontSize: 32, color: color.textSoft }}>
              {text}
            </div>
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
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <InfoCard
        at={at("c-exception", "exception")}
        name="Exception"
        example="ZeroDivisionError: division by zero"
        meaning="Describes what went wrong. Unhandled, it stops the program"
        tone="red"
        style={card}
      />
      <InfoCard
        at={at("c-try")}
        name="try / except"
        example="except ValueError:"
        meaning="If this particular thing goes wrong, do something else"
        tone="violet"
        style={card}
      />
      <InfoCard
        at={at("c-with")}
        name="with"
        example='with open("abstract.txt") as file:'
        meaning="Cleans up at the end, whatever happens"
        tone="green"
        style={card}
      />
    </div>
  );
};

export const Why = () => {
  const { at } = useCues();
  const row = (when: number, title: string, body: string, tone: Tone) => (
    <Reveal
      at={when}
      style={{ paddingTop: 34, height: 196, borderTop: `1px solid ${color.line}`, fontFamily: font.sans }}
    >
      <div style={{ fontSize: 44, fontWeight: 600, color: toneColor[tone] }}>{title}</div>
      <div style={{ marginTop: 14, fontSize: 35, color: color.textSoft }}>{body}</div>
    </Reveal>
  );
  return (
    <div style={{ paddingTop: 16 }}>
      {row(
        at("w-return"),
        "A return value of -1",
        "Easy to overlook. The program keeps calculating with it.",
        "amber",
      )}
      {row(at("w-loud"), "An exception", "Stops where the problem is, with the file and the line.", "red")}
      {row(
        at("w-files", "open"),
        "An open file",
        "Borrowed from the operating system, and has to be given back.",
        "blue",
      )}
    </div>
  );
};

/** Three levels on top of each other, and something that moves up between them. */
const Levels = ({
  names,
  shown,
  asks,
  children,
}: {
  names: { title: string; detail: string; tone?: Tone; active?: [number, number][] }[];
  shown: number[];
  asks: number[];
  children?: ReactNode;
}) => (
  <div style={{ display: "flex", gap: 70 }}>
    <Diagram
      width={700}
      height={650}
      nodes={names.map((n, i) => ({
        id: `l${i}`,
        x: 0,
        y: 460 - i * 225,
        w: 660,
        h: 150,
        title: n.title,
        detail: n.detail,
        tone: n.tone,
        at: shown[i]!,
        active: n.active,
      }))}
      edges={asks.map((when, i) => ({
        from: `l${i}`,
        to: `l${i + 1}`,
        exit: "top" as const,
        enter: "bottom" as const,
        at: when,
        tone: "red" as const,
        flow: [when, when + 60] as [number, number],
      }))}
    />
    <div style={{ flex: 1, position: "relative" }}>{children}</div>
  </div>
);

const Note = ({
  at,
  top,
  tone,
  title,
  children,
}: {
  at: number;
  top: number;
  tone: Tone;
  title: string;
  children: ReactNode;
}) => (
  <Reveal at={at} style={{ position: "absolute", top, left: 0, right: 0, fontFamily: font.sans }}>
    <div style={{ fontSize: 42, fontWeight: 600, color: toneColor[tone] }}>{title}</div>
    <div style={{ marginTop: 10, fontSize: 35, lineHeight: 1.45, color: color.textSoft }}>{children}</div>
  </Reveal>
);

export const Analogy = () => {
  const { at } = useCues();
  return (
    <Levels
      names={[
        { title: "The counter", detail: "Gets an unusual request" },
        { title: "The shift manager", detail: "Knows more" },
        {
          title: "The owner",
          detail: "The last one to ask",
          tone: "violet",
          active: [[at("a-stop", "owner"), at("a-rule")]],
        },
      ]}
      shown={[at("a-shop", "person"), at("a-shop", "shift"), at("a-shop", "owner")]}
      asks={[at("a-shop", "goes"), at("a-shop", "owner") + 10]}
    >
      <Note at={at("a-stop", "crashes") - 50} top={20} tone="red" title="Nobody can answer">
        The shop closes. The program crashes.
      </Note>
      <Note at={at("a-rule", "Handle")} top={210} tone="green" title="The rule">
        Handle a problem where you know what to do. Otherwise, let it go up.
      </Note>
      <Note at={at("a-limit", "exception")} top={450} tone="amber" title="The difference">
        An exception never comes back down. The rest of the block is skipped.
      </Note>
    </Levels>
  );
};

export const Travel = () => {
  const { at, end, file } = useCues();
  return (
    <Levels
      names={[
        {
          title: "average([])",
          detail: "Raises the exception",
          tone: "red",
          active: [[at("x-raise"), end("x-raise")]],
        },
        { title: "report([])", detail: "No handler", active: [[at("x-up"), at("x-up", "top")]] },
        {
          title: "report.py",
          detail: "The top of the program",
          tone: "violet",
          active: [[at("x-up", "top"), end("x-up")]],
        },
      ]}
      shown={[at("x-calls", "average"), at("x-calls", "report"), at("x-calls", "program")]}
      asks={[at("x-up"), at("x-up", "top") - 10]}
    >
      <CodeBlock
        code={file("report.py")}
        filename="report.py"
        fontSize={26}
        style={{ height: 610 }}
        focus={[
          { lines: [10], at: at("x-calls", "program") },
          { lines: [7], at: at("x-calls", "average") },
          { lines: [2], at: at("x-raise"), tone: "red" },
          { lines: [7], at: at("x-up"), tone: "red" },
          { lines: [10], at: at("x-up", "top"), tone: "red" },
        ]}
      />
    </Levels>
  );
};

export const Traceback = () => {
  const { at, session } = useCues();
  return (
    <Explained
      width={1090}
      gap={56}
      terms={[
        { at: at("y-what", "last"), term: "1. What", tone: "red", body: "The last line" },
        { at: at("y-where"), term: "2. Where", tone: "amber", body: "The entry right above it" },
        {
          at: at("y-where", "above", 2),
          term: "3. The way there",
          tone: "blue",
          body: "The entries above that",
        },
      ]}
    >
      <TerminalWindow height={H - 94} fontSize={27} steps={[{ run: session("report")[0]!, typeAt: 4 }]} />
    </Explained>
  );
};

export const Try = () => {
  const { at, file, session } = useCues();
  const run = session("convert")[0]!;
  const typeAt = at("t-out") - 50;
  return (
    <>
      <CodeBlock
        code={file("convert.py")}
        filename="convert.py"
        fontSize={30}
        focus={[
          { lines: [], at: 0 },
          { lines: [1], at: at("t-loop", "text") },
          { lines: [2, 3, 4], at: at("t-try"), tone: "green" },
          { lines: [5], at: at("t-try", "After"), tone: "violet" },
          { lines: [5, 6], at: at("t-try", "As"), tone: "violet" },
          { lines: [2, 3, 4], at: at("t-out", "first"), tone: "green" },
          { lines: [5, 6], at: at("t-out", "second"), tone: "violet" },
          { lines: [], at: at("t-out", "loop") },
        ]}
      />
      <TerminalWindow
        height={204}
        fontSize={24}
        style={{ marginTop: 22 }}
        steps={[{ run, typeAt, outputAt: Math.max(typedBy({ run, typeAt }), at("t-out", "first")) }]}
      />
    </>
  );
};

export const Raise = () => {
  const { at, file, session } = useCues();
  const run = session("check")[0]!;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <CodeBlock
        code={part(file("check.py"), 1, 4)}
        filename="check.py"
        fontSize={24}
        focus={[
          { lines: [], at: 0 },
          { lines: [2, 3], at: at("r-how"), tone: "red" },
        ]}
      />
      <TerminalWindow height={342} fontSize={20} steps={[{ run, typeAt: at("r-how", "raise") }]} />
    </div>
  );
};

export const With = () => {
  const { at, file, session } = useCues();
  return (
    <Explained
      width={1120}
      terms={[
        {
          at: at("w-open", "UTF-8"),
          term: "encoding",
          code: true,
          tone: "amber",
          body: "How letters are stored",
        },
        {
          at: at("w-with"),
          term: "with",
          code: true,
          tone: "violet",
          body: "Closes the file, whatever happens",
        },
        {
          at: at("w-stream"),
          term: "for line in file",
          code: true,
          tone: "green",
          body: "One line at a time",
        },
      ]}
    >
      <CodeBlock
        code={file("stream.py")}
        filename="stream.py"
        fontSize={31}
        focus={[
          { lines: [], at: 0 },
          { lines: [1], at: at("w-open", "Open") },
          { lines: [1, 4], at: at("w-with"), tone: "violet" },
          { lines: [2, 3], at: at("w-stream"), tone: "green" },
        ]}
      />
      <TerminalWindow
        height={264}
        fontSize={30}
        style={{ marginTop: 24 }}
        steps={[{ run: session("stream")[0]!, typeAt: at("w-with") - 20 }]}
      />
    </Explained>
  );
};

export const Storage = () => {
  const { at, end, file } = useCues();
  const save = at("s-save");
  const load = at("s-load");
  const code = file("src/research_assistant/storage.py");
  return (
    <>
      <Reveal at={at("s-json", "text")} until={save - 10} style={{ position: "absolute", left: 0, right: 0 }}>
        <CodeBlock
          code={'[\n  {\n    "title": "Adam",\n    "pages": 15\n  }\n]'}
          filename="library.json"
          fontSize={42}
        />
      </Reveal>
      <Reveal at={save} until={load - 8} style={{ position: "absolute", left: 0, right: 0 }}>
        <CodeBlock
          code={part(code, 1, 8)}
          filename="src/research_assistant/storage.py"
          fontSize={35}
          typing={[{ from: 1, to: 8, at: save, duration: end("s-save") - save - 90 }]}
        />
      </Reveal>
      <Reveal at={load - 4} style={{ position: "absolute", left: 0, right: 0 }}>
        <CodeBlock
          code={part(code, 11)}
          firstLine={11}
          filename="src/research_assistant/storage.py"
          fontSize={35}
          typing={[{ from: 1, to: 7, at: load, duration: end("s-load") - load - 60 }]}
        />
      </Reveal>
    </>
  );
};

export const Lines = () => (
  <Walkthrough
    filename="src/research_assistant/storage.py"
    from={5}
    fontSize={24}
    notes={[
      {
        beat: "l7",
        lines: [7],
        title: "To text",
        body: (
          <>
            <Mono>dumps</Mono>: dump to string.
          </>
        ),
      },
      { beat: "l8", lines: [8], title: "To the file", body: "Replaces what was there.", tone: "green" },
      {
        beat: "l13",
        lines: [13, 14],
        title: "One risky line",
        body: "Keep try blocks small.",
        tone: "violet",
      },
      {
        beat: "l15",
        lines: [15, 16],
        title: "One situation",
        body: "No file yet: an empty library.",
        tone: "violet",
      },
      { beat: "l17", lines: [17], title: "From text", body: "Back to lists and dictionaries." },
    ]}
  />
);

export const Terminal = () => {
  const { at, file } = useCues();
  const steps = useSessionSteps("run", [
    { at: at("g-run", "run") },
    { at: at("g-again") },
    { at: at("g-file") },
  ]);
  return (
    <div style={{ display: "flex", gap: 30 }}>
      <CodeBlock
        code={file("add_paper.py")}
        filename="add_paper.py"
        fontSize={22}
        style={{ width: 880, height: 640 }}
      />
      <TerminalWindow height={586} fontSize={26} style={{ flex: 1 }} steps={steps} />
    </div>
  );
};

export const MistakeHidden = () => {
  const { at } = useCues();
  return (
    <Mistake
      file="hidden.py"
      from={1}
      to={5}
      bad={3}
      sessionName="hidden"
      codeAt={6}
      runAt={at("m1-error") - 50}
      fix={{ at: at("m1-error", "Always"), code: "except ValueError:" }}
    />
  );
};

export const MistakeWrite = () => {
  const { at, file } = useCues();
  const steps = useSessionSteps("overwrite", [
    { at: at("m2-code", "notes") - 20 },
    { at: at("m2-code", "want") },
    { at: at("m2-error") - 40 },
  ]);
  return (
    <>
      <CodeBlock
        code={file("overwrite.py")}
        filename="overwrite.py"
        fontSize={30}
        focus={[
          { lines: [], at: 0 },
          { lines: [1], at: at("m2-code", "letter"), tone: "red" },
        ]}
      />
      <TerminalWindow height={276} fontSize={29} style={{ marginTop: 22 }} steps={steps} />
      <Reveal
        at={at("m2-error", "add")}
        style={{
          marginTop: 26,
          display: "flex",
          gap: 28,
          alignItems: "center",
          fontFamily: font.sans,
          fontSize: 30,
          color: color.textSoft,
        }}
      >
        Write this instead
        <span style={{ fontFamily: font.mono, fontSize: 32, color: color.green }}>
          open("notes.txt", "a", encoding="utf-8")
        </span>
      </Reveal>
    </>
  );
};

export const MistakeKeys = () => {
  const { at } = useCues();
  return (
    <Mistake
      file="keys.py"
      from={3}
      to={5}
      bad={5}
      sessionName="keys"
      codeAt={6}
      runAt={at("m3-error") - 60}
      fontSize={26}
      terminalFontSize={22}
      fix={{ at: at("m3-error", "string"), code: 'print(copy["2014"])' }}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        {
          at: at("e-start", "Write"),
          text: (
            <>
              Write <Mono>count_words(path)</Mono>
            </>
          ),
        },
        {
          at: at("e-second"),
          text: (
            <>
              Use <Mono tone="violet">with</Mono>, and read line by line
            </>
          ),
        },
        { at: at("e-pause"), text: "No such file: print a message and return 0" },
      ]}
      pauseAt={at("e-pause", "Pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  return (
    <SolutionRun
      filename="count_words.py"
      sessionName="solution"
      fontSize={26}
      codeWidth={1000}
      terminalFontSize={22}
      focus={[
        { lines: [3, 4, 5, 6], at: at("z-code", "with"), tone: "green" },
        { lines: [7, 8], at: at("z-code", "If"), tone: "violet" },
        { lines: [], at: at("z-run") - 60 },
      ]}
      runAt={at("z-run") - 60}
      outputAt={at("z-run")}
    />
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("sum-1", "Read"), text: "Read a traceback from the bottom" },
        { at: at("sum-2"), text: "Catch only what you expect, where you know what to do" },
        {
          at: at("sum-3"),
          text: (
            <>
              Open files using <Mono tone="violet">with</Mono>, and name the encoding
            </>
          ),
        },
        { at: at("sum-4"), text: "JSON is text. Check what comes back" },
      ]}
      nextAt={at("sum-next")}
      next="Classes and dataclasses"
    />
  );
};
