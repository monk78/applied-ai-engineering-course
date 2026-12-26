import { AbsoluteFill } from "remotion";
import {
  CodeBlock,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
  Explained,
  Mistake,
  Mono,
  Outcome,
  Panel,
  part,
  Recap,
  Reveal,
  SolutionRun,
  Statement,
  Terminal as TerminalWindow,
  Walkthrough,
} from "../../components";
import { useCues } from "../../lib/scene";
import { color, font, STAGE } from "../../theme/tokens";

const W = STAGE.width;
const H = STAGE.height;

export const Intro = () => {
  const { at } = useCues();
  const swap = at("intro-goal", "name");
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 1, episode 4" title="Functions" />
      <div style={{ position: "absolute", left: 120, top: 470, width: W, display: "flex", gap: 30 }}>
        {[0, 1, 2].map((i) => (
          <Reveal
            key={i}
            at={i === 0 ? at("intro-one", "four") : at("intro-one", "copy") + i * 10}
            until={swap - 10}
            style={{ flex: 1 }}
          >
            <CodeBlock code={"minutes = pages * 2\nif minutes > 25:"} fontSize={30} />
          </Reveal>
        ))}
      </div>
      <Reveal at={swap} style={{ position: "absolute", left: 120, top: 470, width: W }}>
        <CodeBlock code={"reading_time(15)\nreading_time(12)"} fontSize={44} />
      </Reveal>
    </AbsoluteFill>
  );
};

export const Concept = () => {
  const { at, end } = useCues();
  const own = at("c-print");
  const builtin = (when: number, call: string, result: string) => (
    <Reveal at={when} style={{ flex: 1, fontFamily: font.mono, fontSize: 38, color: color.text }}>
      {call}
      <div style={{ marginTop: 14, color: color.green }}>{result}</div>
    </Reveal>
  );
  return (
    <>
      <Diagram
        width={W}
        height={330}
        nodes={[
          {
            id: "in",
            x: 0,
            y: 70,
            w: 400,
            h: 180,
            title: "15 pages",
            detail: "Argument",
            tone: "violet",
            at: at("c-in", "input"),
          },
          {
            id: "fn",
            x: 590,
            y: 40,
            w: 500,
            h: 240,
            icon: "gear",
            title: "reading_time",
            detail: "Function: runs when called",
            at: at("c-what", "name"),
            active: [[at("c-what", "call"), end("c-what")]],
          },
          {
            id: "out",
            x: 1280,
            y: 70,
            w: 400,
            h: 180,
            title: "30 minutes",
            detail: "Return value",
            tone: "green",
            at: at("c-out", "result"),
          },
        ]}
        edges={[
          { from: "in", to: "fn", at: at("c-in", "input"), tone: "violet", flow: [at("c-in"), end("c-in")] },
          {
            from: "fn",
            to: "out",
            at: at("c-out", "result"),
            tone: "green",
            flow: [at("c-out"), end("c-out")],
          },
        ]}
      />
      <Reveal
        at={own}
        style={{
          marginTop: 40,
          paddingTop: 40,
          borderTop: `1px solid ${color.line}`,
          fontFamily: font.sans,
          fontSize: 32,
          color: color.textSoft,
        }}
      >
        Functions you already know
        <div style={{ display: "flex", marginTop: 26 }}>
          {builtin(at("c-print", "print"), 'print("Adam")', "Shows text on the screen")}
          {builtin(at("c-print", "len"), 'len(["nlp", "vision"])', "Returns 2")}
        </div>
      </Reveal>
    </>
  );
};

export const Why = () => {
  const { at } = useCues();
  const fixed = at("w-bug", "function");
  const edits = [at("w-change", "first"), at("w-change", "second")];
  const places = ["The summary page", "The weekly plan", "The search results"];
  return (
    <>
      <div style={{ display: "flex", gap: 30 }}>
        {places.map((place, i) => (
          <div key={place} style={{ position: "relative", flex: 1, height: 190 }}>
            <Reveal
              at={at("w-copy", "three") + i * 8}
              until={i < 2 ? edits[i] : fixed - 10}
              style={{ position: "absolute", inset: 0 }}
            >
              <CodeBlock
                code="minutes = pages * 2"
                filename={place}
                fontSize={36}
                focus={[
                  { lines: [], at: 0 },
                  { lines: [1], at: i < 2 ? 99999 : at("w-change", "miss"), tone: "red" },
                ]}
              />
            </Reveal>
            {i < 2 && (
              <Reveal at={edits[i]!} until={fixed - 10} y={0} style={{ position: "absolute", inset: 0 }}>
                <CodeBlock
                  code="minutes = pages * 3"
                  filename={place}
                  fontSize={36}
                  focus={[{ lines: [1], at: 0, tone: "green" }]}
                />
              </Reveal>
            )}
            <Reveal at={fixed + i * 6} style={{ position: "absolute", inset: 0 }}>
              <CodeBlock code="reading_time(pages)" filename={place} fontSize={36} />
            </Reveal>
          </div>
        ))}
      </div>
      <Statement at={at("w-bug", "two")} until={fixed - 10} top={330}>
        15 pages: <span style={{ color: color.green }}>45 minutes</span> on two pages,{" "}
        <span style={{ color: color.red }}>30 minutes</span> on the third
      </Statement>
      <Reveal at={at("w-bug", "rule")} style={{ position: "absolute", top: 330, left: 260, width: 1160 }}>
        <CodeBlock
          code={"def reading_time(pages):\n    return pages * 3"}
          filename="One place for the rule"
          fontSize={44}
          focus={[
            { lines: [], at: 0 },
            { lines: [2], at: at("w-bug", "change"), tone: "green" },
          ]}
        />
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
        height={360}
        nodes={[
          {
            id: "guest",
            x: 0,
            y: 60,
            w: 460,
            h: 240,
            icon: "person",
            title: "You order",
            detail: "Call it by name",
            tone: "violet",
            at: at("a-order", "order"),
          },
          {
            id: "kitchen",
            x: 1220,
            y: 60,
            w: 460,
            h: 240,
            icon: "list",
            title: "The kitchen",
            detail: "Follows the recipe",
            at: at("a-kitchen", "kitchen"),
            active: [[at("a-kitchen", "kitchen"), at("a-kitchen", "comes")]],
          },
        ]}
        edges={[
          {
            from: "guest",
            to: "kitchen",
            shift: -50,
            label: "What you want: arguments",
            tone: "violet",
            at: at("a-kitchen", "kitchen"),
            flow: [at("a-kitchen", "kitchen"), at("a-kitchen", "comes")],
          },
          {
            from: "kitchen",
            to: "guest",
            exit: "left",
            enter: "right",
            shift: 50,
            label: "The dish: return value",
            tone: "green",
            at: at("a-kitchen", "comes"),
            flow: [at("a-kitchen", "comes"), end("a-kitchen")],
          },
        ]}
      />
      <div style={{ position: "absolute", top: 460, left: 0, right: 0, display: "flex", gap: 60 }}>
        <Reveal
          at={at("a-define")}
          style={{ flex: 1, fontFamily: font.sans, fontSize: 34, lineHeight: 1.45, color: color.text }}
        >
          <Mono tone="violet">def</Mono> writes the recipe. Nothing is cooked until somebody orders.
        </Reveal>
        <Reveal
          at={at("a-limit", "kitchen")}
          style={{ flex: 1, fontFamily: font.sans, fontSize: 34, lineHeight: 1.45, color: color.text }}
        >
          A kitchen gets tired. A function that only uses its arguments gives the same answer every time.
        </Reveal>
      </div>
    </>
  );
};

const CALL = `def reading_time(pages):
    return pages * 2

minutes = reading_time(15)`;

export const Call = () => {
  const { at, end } = useCues();
  const back = at("f-back");
  const into = at("f-call", "jumps");
  const done = at("f-body", "hands");
  return (
    <>
      <CodeBlock
        code={CALL}
        fontSize={36}
        typing={[
          { from: 1, to: 1, at: at("f-def", "word"), duration: 60 },
          { from: 2, to: 3, at: at("f-def", "colon"), duration: 50 },
          { from: 4, to: 4, at: at("f-call"), duration: 45 },
        ]}
        focus={[
          { lines: [], at: 0 },
          { lines: [4], at: at("f-call", "call"), tone: "violet" },
          { lines: [1], at: into },
          { lines: [2], at: at("f-body"), tone: "green" },
          { lines: [4], at: back, tone: "violet" },
        ]}
      />
      <div style={{ position: "absolute", top: 330 }}>
        <Diagram
          width={W}
          height={330}
          nodes={[
            {
              id: "program",
              x: 0,
              y: 60,
              w: 520,
              h: 200,
              title: "The program",
              detail: "Paused, waiting for a result",
              tone: "violet",
              at: at("f-call", "pauses"),
              until: at("f-back", "continues"),
            },
            {
              id: "resumed",
              x: 0,
              y: 60,
              w: 520,
              h: 200,
              title: "minutes = 30",
              detail: "The program continues",
              tone: "violet",
              at: at("f-back", "continues") + 6,
              active: [[at("f-back", "minutes"), end("f-back")]],
            },
            {
              id: "call",
              x: 1160,
              y: 60,
              w: 520,
              h: 200,
              title: "pages = 15",
              detail: "Inside this call",
              at: into,
              until: back,
              active: [[at("f-body"), done]],
            },
          ]}
          edges={[
            {
              from: "program",
              to: "call",
              shift: -50,
              label: "15",
              at: into,
              until: back,
              flow: [into, at("f-body")],
              tone: "blue",
            },
            {
              from: "call",
              to: "program",
              exit: "left",
              enter: "right",
              shift: 50,
              label: "30",
              at: done,
              until: back + 20,
              flow: [done, back],
              tone: "green",
            },
          ]}
        />
      </div>
    </>
  );
};

export const Scope = () => {
  const { at, end, file, session } = useCues();
  const gone = at("s-local", "gone");
  const names = (when: number, name: string, value: string) => (
    <Reveal at={when} style={{ display: "flex", justifyContent: "space-between" }}>
      <span>{name}</span>
      <span style={{ color: color.amber }}>{value}</span>
    </Reveal>
  );
  return (
    <div style={{ display: "flex", gap: 30 }}>
      <CodeBlock
        code={file("scope.py")}
        filename="scope.py"
        fontSize={31}
        style={{ width: 720, height: 460 }}
        focus={[
          { lines: [], at: 0 },
          { lines: [2], at: at("s-local", "create"), tone: "violet" },
          { lines: [6], at: at("s-error") },
          { lines: [7], at: at("s-error", "last"), tone: "red" },
          { lines: [], at: at("s-why") },
        ]}
      />
      <div style={{ flex: 1, position: "relative" }}>
        <Reveal at={at("s-local", "Every")} until={gone + 20} style={{ position: "absolute", inset: 0 }}>
          <Panel title="Local names, only during the call">
            <div
              style={{
                padding: "36px 44px",
                fontFamily: font.mono,
                fontSize: 44,
                lineHeight: 1.8,
                color: color.text,
              }}
            >
              {names(at("s-local", "private"), "pages", "15")}
              {names(at("s-local", "names", 2), "minutes", "30")}
            </div>
          </Panel>
        </Reveal>
        <Reveal at={end("s-local") - 6} style={{ position: "absolute", inset: 0 }}>
          <TerminalWindow
            height={406}
            fontSize={24}
            steps={[{ run: session("scope")[0]!, typeAt: end("s-local") }]}
          />
        </Reveal>
      </div>
      <Reveal
        at={at("s-why", "part")}
        style={{
          position: "absolute",
          top: 510,
          left: 0,
          fontFamily: font.sans,
          fontSize: 40,
          color: color.text,
        }}
      >
        <span style={{ color: color.blue, fontWeight: 600 }}>Scope</span>: the part of a program where a name
        is known
      </Reveal>
    </div>
  );
};

export const Defaults = () => {
  const { at, file, session } = useCues();
  return (
    <Explained
      terms={[
        {
          at: at("d-default"),
          term: "minutes_per_page=2",
          code: true,
          body: "A default, used if the caller leaves it out",
        },
        {
          at: at("d-position"),
          term: "By position",
          tone: "violet",
          body: "First to first, second to second",
        },
        { at: at("d-keyword"), term: "By keyword", tone: "green", body: "The call names the parameter" },
      ]}
    >
      <CodeBlock
        code={file("calls.py")}
        filename="calls.py"
        fontSize={27}
        focus={[
          { lines: [], at: 0 },
          { lines: [1], at: at("d-default", "default") },
          { lines: [5], at: at("d-default", "caller") },
          { lines: [6], at: at("d-position"), tone: "violet" },
          { lines: [7], at: at("d-keyword"), tone: "green" },
        ]}
      />
      <TerminalWindow
        height={196}
        fontSize={23}
        style={{ marginTop: 16 }}
        steps={[{ run: session("calls")[0]!, typeAt: at("d-default", "equals") }]}
      />
    </Explained>
  );
};

export const Code = () => {
  const { at, end, file } = useCues();
  return (
    <CodeBlock
      code={part(file("reading_time.py"), 1, 10)}
      filename="reading_time.py"
      fontSize={33}
      style={{ height: H }}
      typing={[
        { from: 1, to: 1, at: at("code-one", "first"), duration: 70 },
        { from: 2, to: 2, at: at("code-one", "triple"), duration: 60 },
        { from: 3, to: 5, at: at("code-one", "docstring"), duration: 40 },
        {
          from: 6,
          to: 10,
          at: at("code-two", "second"),
          duration: end("code-two") - at("code-two", "second") - 90,
        },
      ]}
      focus={[
        { lines: [], at: 0 },
        { lines: [2], at: at("code-one", "docstring") },
        { lines: [], at: at("code-two") },
      ]}
    />
  );
};

export const Use = () => {
  const { at, end, file } = useCues();
  return (
    <CodeBlock
      code={part(file("reading_time.py"), 13, 21)}
      firstLine={13}
      filename="reading_time.py"
      fontSize={34}
      style={{ height: 620 }}
      typing={[
        { from: 1, to: 5, at: at("code-use"), duration: at("code-use", "loop") - at("code-use") },
        {
          from: 6,
          to: 9,
          at: at("code-use", "loop") + 6,
          duration: end("code-use") - at("code-use", "loop") - 60,
        },
      ]}
    />
  );
};

export const LinesDefine = () => (
  <Walkthrough
    filename="reading_time.py"
    to={10}
    fontSize={31}
    notes={[
      {
        beat: "l1",
        lines: [1],
        title: "Name and parameters",
        body: (
          <>
            <Mono>pages</Mono> is required. <Mono>minutes_per_page</Mono> has a default.
          </>
        ),
      },
      {
        beat: "l2",
        lines: [2],
        title: "Docstring",
        body: "A note for whoever uses the function.",
        tone: "green",
      },
      { beat: "l3", lines: [3], title: "Return the result", body: "Calculated and handed back in one step." },
      {
        beat: "l8",
        lines: [8, 9],
        title: "Return early",
        body: (
          <>
            A <Mono tone="violet">return</Mono> ends the function right there.
          </>
        ),
        tone: "violet",
      },
      {
        beat: "l10",
        lines: [10],
        title: "Otherwise",
        body: (
          <>
            Only reached if line 9 did not return. No <Mono>else</Mono> needed.
          </>
        ),
      },
    ]}
  />
);

export const LinesUse = () => (
  <Walkthrough
    filename="reading_time.py"
    from={13}
    fontSize={29}
    notes={[
      { beat: "l18", lines: [18], title: "The loop", body: "One round for each paper." },
      { beat: "l19", lines: [19], title: "A short name", body: "Keeps the last line easy to read." },
      {
        beat: "l20",
        lines: [20],
        title: "Call the first",
        body: (
          <>
            One argument, so <Mono>minutes_per_page</Mono> is 2.
          </>
        ),
        tone: "violet",
      },
      {
        beat: "l21",
        lines: [21],
        title: "Call the second",
        body: "Python calls it first, then builds the text.",
        tone: "violet",
      },
    ]}
  />
);

export const Terminal = () => {
  const { at, session } = useCues();
  return (
    <>
      <TerminalWindow
        height={270}
        fontSize={34}
        steps={[{ run: session("run")[0]!, typeAt: at("t-run"), outputAt: at("t-out") }]}
      />
      <Reveal at={at("t-run", "Fifteen")} style={{ marginTop: 40, display: "flex", gap: 28 }}>
        <Outcome
          title="Adam"
          detail="15 pages, 30 minutes"
          verdict="Read it tonight"
          tone="violet"
          at={at("t-out", "tonight")}
        />
        <Outcome
          title="Deep Residual Learning"
          detail="12 pages, 24 minutes"
          verdict="Read it now"
          tone="green"
          at={at("t-out", "now")}
        />
      </Reveal>
    </>
  );
};

export const MistakeReturn = () => {
  const { at } = useCues();
  return (
    <Mistake
      file="no_return.py"
      from={1}
      to={4}
      bad={2}
      sessionName="no-return"
      codeAt={6}
      runAt={at("m1-error") - 40}
      fontSize={26}
      terminalFontSize={22}
    />
  );
};

export const MistakeDefault = () => {
  const { at } = useCues();
  return (
    <Mistake
      file="shared_default.py"
      from={1}
      to={6}
      bad={1}
      sessionName="shared-default"
      codeAt={6}
      runAt={at("m2-error") - 40}
      fontSize={26}
      terminalFontSize={22}
      fix={{ at: at("m2-error", "Use"), code: "def add_topic(topic, topics=None):" }}
    />
  );
};

export const MistakeCall = () => {
  const { at } = useCues();
  return (
    <Mistake
      file="not_called.py"
      from={1}
      to={4}
      bad={4}
      sessionName="not-called"
      codeAt={6}
      runAt={at("m3-error") - 40}
      fix={{ at: at("m3-error", "look"), code: "print(reading_time())" }}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        {
          at: at("e-start", "Turn"),
          text: (
            <>
              Write <Mono>total_pages(papers)</Mono>, which returns the sum
            </>
          ),
        },
        {
          at: at("e-second"),
          text: (
            <>
              Write <Mono>average_pages(papers)</Mono>, which calls the first one
            </>
          ),
        },
        { at: at("e-pause"), text: "Print both results" },
      ]}
      pauseAt={at("e-pause", "Pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  return (
    <SolutionRun
      filename="averages.py"
      sessionName="solution"
      fontSize={25}
      codeWidth={1040}
      focus={[
        { lines: [1, 2, 3, 4, 5], at: at("s-code", "first") },
        { lines: [9], at: at("s-code", "line"), tone: "violet" },
        { lines: [], at: at("s-run") - 60 },
        { lines: [5], at: at("s-run", "return"), tone: "amber" },
      ]}
      runAt={at("s-run") - 60}
      outputAt={at("s-run")}
    />
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("sum-1", "Defining"), text: "Defining gives a name. Calling runs it" },
        {
          at: at("sum-2"),
          text: (
            <>
              Arguments in, return value out. Without <Mono tone="violet">return</Mono>: <Mono>None</Mono>
            </>
          ),
        },
        { at: at("sum-3"), text: "Names inside a function are private to that call" },
        {
          at: at("sum-4"),
          text: (
            <>
              Never use a list as a default value. Use <Mono>None</Mono>
            </>
          ),
        },
      ]}
      nextAt={at("sum-next")}
      next="Comprehensions, iterators and generators"
    />
  );
};
