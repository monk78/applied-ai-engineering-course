import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  Cards,
  Demo,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
  Layer,
  Mono,
  Recap,
  Reveal,
  Terminal as TerminalWindow,
  Terminals,
  usePlays,
  Walkthrough,
} from "../../components";
import { ramp, useCues } from "../../lib/scene";
import { color, font, STAGE, toneColor, type Tone } from "../../theme/tokens";

const W = STAGE.width;
const LIBRARY = "src/research_assistant/library.py";
const SEARCH = "src/research_assistant/search.py";
const COUNTER = "src/research_assistant/counter.py";

const Message = ({
  at,
  who,
  children,
  tone = "blue",
}: {
  at: number;
  who: string;
  children: React.ReactNode;
  tone?: Tone;
}) => (
  <Reveal
    at={at}
    style={{
      maxWidth: 1240,
      padding: "26px 36px",
      borderRadius: 18,
      background: color.panel,
      border: `1.5px solid ${color.line}`,
      fontFamily: font.sans,
    }}
  >
    <div style={{ fontSize: 27, color: toneColor[tone] }}>{who}</div>
    <div style={{ marginTop: 8, fontSize: 38, lineHeight: 1.4, color: color.text }}>{children}</div>
  </Reveal>
);

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 1, episode 14" title="Debugging practical applications" />
      <div
        style={{
          position: "absolute",
          left: 120,
          top: 460,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        <Message at={at("intro-one", "search")} who="A colleague">
          The search doesn't find anything.
        </Message>
        <Message at={at("intro-one", "yesterday")} who="A colleague">
          It worked yesterday, and I didn't change a thing.
        </Message>
      </div>
    </AbsoluteFill>
  );
};

export const Concept = () => {
  const { at } = useCues();
  return (
    <Cards
      cards={[
        {
          at: at("c-traceback"),
          name: "Traceback",
          example: "KeyError: 'pages'",
          meaning: "Where it crashed. If it crashed",
          tone: "red",
        },
        {
          at: at("c-debugger"),
          name: "Debugger",
          example: "breakpoint()",
          meaning: "Stops the program, and lets you look around",
          tone: "violet",
        },
        {
          at: at("c-log"),
          name: "Log",
          example: 'logger.info("Writing to %s", path)',
          meaning: "A diary for the times when you are not there",
          tone: "blue",
        },
        {
          at: at("c-test"),
          name: "Test",
          example: "def test_no_pages_are_lost():",
          meaning: "Proves that the bug is gone, and keeps it away",
          tone: "green",
        },
      ]}
    />
  );
};

export const Why = () => {
  const { at } = useCues();
  const frame = useCurrentFrame();
  const start = at("w-guess", "change");
  const swap = at("w-most");
  const changes = Array.from({ length: 10 });
  return (
    <>
      <Layer at={4} until={swap}>
        <div style={{ fontFamily: font.sans, fontSize: 36, color: color.textSoft }}>Ten quick changes</div>
        <div style={{ marginTop: 36, display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 26 }}>
          {changes.map((_, i) => {
            const bad = [3, 7, 8].includes(i) ? ramp(frame, at("w-guess", "new")) : 0;
            return (
              <div
                key={i}
                style={{
                  height: 150,
                  borderRadius: 12,
                  display: "grid",
                  placeItems: "center",
                  background: color.panel,
                  border: `2px solid ${bad > 0.5 ? color.red : color.line}`,
                  opacity: ramp(frame, start + i * 9),
                  fontFamily: font.sans,
                  fontSize: 34,
                  color: bad > 0.5 ? color.red : color.text,
                }}
              >
                {bad > 0.5 ? "new bug" : frame > at("w-guess", "which") ? "helped?" : `change ${i + 1}`}
              </div>
            );
          })}
        </div>
      </Layer>
      <Layer at={swap}>
        <div
          style={{ paddingTop: 60, fontFamily: font.sans, fontSize: 56, lineHeight: 1.5, color: color.text }}
        >
          Debugging is <span style={{ color: color.green }}>a method</span>,
          <br />
          not a talent
        </div>
      </Layer>
    </>
  );
};

export const Analogy = () => {
  const { at } = useCues();
  const rows: { beat: string; word: string; doctor: string; you: string; tone: Tone }[] = [
    {
      beat: "a-doctor",
      word: "questions",
      doctor: "Asks: when does it hurt?",
      you: "Find out when it happens",
      tone: "blue",
    },
    {
      beat: "a-test",
      word: "test",
      doctor: "Has an idea, takes a blood sample",
      you: "Check your idea, change nothing",
      tone: "violet",
    },
    { beat: "a-test", word: "treat", doctor: "Treats the cause", you: "Fix the cause", tone: "green" },
    {
      beat: "a-symptom",
      word: "painkillers",
      doctor: "Just gives painkillers",
      you: "Hide the symptom",
      tone: "red",
    },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24, paddingTop: 6 }}>
      {rows.map((row) => (
        <Reveal
          key={row.doctor}
          at={at(row.beat, row.word)}
          style={{
            display: "flex",
            alignItems: "center",
            padding: "30px 38px",
            borderRadius: 14,
            background: color.panel,
            border: `1.5px solid ${color.line}`,
            borderLeft: `6px solid ${toneColor[row.tone]}`,
            fontFamily: font.sans,
            fontSize: 38,
          }}
        >
          <span style={{ width: 820, color: color.text }}>{row.doctor}</span>
          <span style={{ color: toneColor[row.tone] }}>{row.you}</span>
        </Reveal>
      ))}
    </div>
  );
};

export const Method = () => {
  const { at, end } = useCues();
  const five = at("m-fix", "five", 2);
  const node = { w: 296, h: 190, y: 120 };
  const steps = [
    {
      id: "one",
      title: "1. Reproduce",
      detail: "every time",
      at: at("m-reproduce"),
      to: at("m-narrow"),
      tone: "blue",
    },
    {
      id: "two",
      title: "2. Narrow down",
      detail: "look in the middle",
      at: at("m-narrow"),
      to: at("m-explain"),
      tone: "blue",
    },
    {
      id: "three",
      title: "3. Explain",
      detail: "in one sentence",
      at: at("m-explain"),
      to: at("m-fix"),
      tone: "violet",
    },
    { id: "four", title: "4. Fix", detail: "one change", at: at("m-fix"), to: five, tone: "green" },
    {
      id: "five",
      title: "5. Test",
      detail: "it never comes back",
      at: five,
      to: end("m-fix"),
      tone: "green",
    },
  ] as const;
  return (
    <>
      <Diagram
        width={W}
        height={360}
        nodes={steps.map((s, i) => ({
          ...node,
          id: s.id,
          x: i * 346,
          title: s.title,
          detail: s.detail,
          tone: s.tone,
          at: s.at,
          active: [[s.at, s.to]],
        }))}
        edges={steps
          .slice(1)
          .map((s, i) => ({ from: steps[i]!.id, to: s.id, at: s.at, tone: s.tone, flow: [s.at, s.to] }))}
      />
      <Reveal
        at={at("m-explain", "finished")}
        until={at("m-fix") - 6}
        style={{ marginTop: 40, fontFamily: font.sans, fontSize: 40, color: color.violet }}
      >
        No explanation yet? Go back to step two
      </Reveal>
    </>
  );
};

export const Search = () => {
  const { at, file } = useCues();
  const pause = at("s-pause");
  const look = at("s-look");
  const fix = at("s-fix");
  const paused = file(SEARCH).replace("    words = ", "    breakpoint()\n    words = ");
  return (
    <>
      <Layer at={4} until={pause}>
        <Demo
          filename="search.py"
          layout="stack"
          focus={[{ lines: [3], at: at("s-code", "twice"), tone: "green" }]}
          plays={[{ session: "wrong", at: at("s-code", "program") - 20 }]}
        />
      </Layer>
      <Layer at={pause} until={look}>
        <Demo
          filename={SEARCH}
          code={paused}
          focus={[{ lines: [3], at: at("s-pause", "breakpoint"), tone: "red" }]}
        />
      </Layer>
      <Layer at={look} until={fix}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "pdb", at: look - 20 },
                { session: "pdb", step: 1, at: at("s-look", "print") },
                { session: "pdb", step: 2, at: at("s-look", "next") },
                { session: "pdb", step: 3, at: at("s-look", "more") },
                { session: "pdb", step: 4, at: at("s-found") },
                { session: "pdb", step: 5, at: at("s-found", "continues") - 20 },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={fix}>
        <Demo
          filename="fixed/search.py"
          title={SEARCH}
          focus={[{ lines: [6], at: at("s-fix", "collect"), tone: "green" }]}
          plays={[{ session: "search-fixed", at: at("s-fix", "answer") - 50 }]}
        />
      </Layer>
    </>
  );
};

export const Library = () => {
  const { at } = useCues();
  const steps = usePlays([
    { session: "nightly", at: at("b-story", "adds") },
    { session: "nightly", step: 1, at: at("b-story", "report") - 20 },
  ]);
  const cause = at("b-cause");
  const fix = at("b-fix");
  const path = (when: number, tone: Tone, text: string) => (
    <Reveal at={when} style={{ fontFamily: font.mono, fontSize: 36, color: toneColor[tone], marginTop: 24 }}>
      {text}
    </Reveal>
  );
  return (
    <>
      <Layer at={4} until={cause}>
        <TerminalWindow height={330} fontSize={30} steps={steps} />
        {path(at("b-read", "writes"), "green", "/home/you/assistant/library.txt")}
        {path(at("b-read", "reads"), "red", "/home/you/assistant/jobs/library.txt")}
      </Layer>
      <Layer at={cause} until={fix}>
        <Demo filename={LIBRARY} to={12} focus={[{ lines: [6], at: at("b-cause", "path"), tone: "red" }]} />
      </Layer>
      <Layer at={fix}>
        <Demo
          filename="fixed/library.py"
          title={LIBRARY}
          to={12}
          focus={[
            { lines: [6], at: 0, tone: "green" },
            { lines: [10], at: at("b-fix", "line"), tone: "blue" },
          ]}
        />
      </Layer>
    </>
  );
};

export const Counter = () => {
  const { at } = useCues();
  const trace = at("r-trace");
  const cause = at("r-cause");
  const fix = at("r-fix");
  return (
    <>
      <Layer at={4} until={trace}>
        <Demo
          filename="count_pages.py"
          from={6}
          focus={[{ lines: [9, 10], at: at("r-run", "Fifteen"), tone: "violet" }]}
          plays={[{ session: "race", at: at("r-run", "forty-three") - 20 }]}
        />
      </Layer>
      <Layer at={trace} until={cause}>
        <Demo
          filename="count_pages_trace.py"
          from={6}
          to={10}
          layout="stack"
          focus={[{ lines: [8, 10], at: at("r-trace", "print"), tone: "violet" }]}
          plays={[{ session: "trace", at: at("r-trace", "print"), outputAt: at("r-trace", "ends") }]}
        />
      </Layer>
      <Layer at={cause} until={fix}>
        <Demo
          filename={COUNTER}
          focus={[
            { lines: [9], at: at("r-cause", "remembers"), tone: "blue" },
            { lines: [10], at: at("r-cause", "await"), tone: "amber" },
            { lines: [11], at: at("r-cause", "overwrites"), tone: "red" },
          ]}
        />
      </Layer>
      <Layer at={fix}>
        <Demo
          filename="fixed/counter.py"
          title={COUNTER}
          from={4}
          focus={[{ lines: [7, 10], at: at("r-fix", "lock"), tone: "green" }]}
          plays={[{ session: "race-fixed", at: at("r-fix", "wait") }]}
        />
      </Layer>
    </>
  );
};

export const Lines = () => (
  <Walkthrough
    filename={LIBRARY}
    from={4}
    to={18}
    notes={[
      {
        beat: "l04",
        lines: [4],
        title: "Who is writing",
        body: "A logger with the name of the module.",
        tone: "violet",
      },
      { beat: "l10", lines: [10], title: "Facts", body: "The value fills the gap." },
      { beat: "l18", lines: [18], title: "A warning", body: "Not an error, but strange.", tone: "amber" },
    ]}
  />
);

export const Terminal = () => {
  const { at } = useCues();
  const steps = usePlays([
    { session: "red", at: at("t-red", "run") },
    { session: "green", at: at("t-green", "run") - 20 },
  ]);
  return <TerminalWindow height={520} fontSize={30} steps={steps} />;
};

export const MistakeSymptom = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="symptom.py"
      layout="stack"
      focus={[
        { lines: [5], at: at("x1-code", "removes"), tone: "red" },
        { lines: [1], at: at("x1-error", "comma"), tone: "amber" },
      ]}
      plays={[{ session: "symptom", at: at("x1-error") - 50 }]}
    />
  );
};

export const MistakeSilent = () => {
  const { at } = useCues();
  const swap = at("x2-error");
  return (
    <>
      <Layer at={4} until={swap}>
        <Demo
          filename="silent.py"
          layout="stack"
          focus={[{ lines: [9], at: at("x2-code", "logging"), tone: "red" }]}
          plays={[{ session: "silent", at: at("x2-code", "logging") }]}
        />
      </Layer>
      <Layer at={swap}>
        <Demo
          filename="loud.py"
          layout="stack"
          from={6}
          focus={[{ lines: [9], at: 10, tone: "green" }]}
          plays={[{ session: "silent", step: 1, at: at("x2-error", "traceback") - 30 }]}
        />
      </Layer>
    </>
  );
};

export const MistakeForgotten = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="forgotten.py"
      focus={[{ lines: [4], at: at("x3-code", "forget"), tone: "red" }]}
      plays={[{ session: "forgotten", at: at("x3-error") - 50 }]}
      fix={{
        at: at("x3-error", "Add"),
        label: "In pyproject.toml, under [tool.ruff]",
        code: 'lint.extend-select = ["T100"]',
      }}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-second", "first"), text: "A word with a comma behind it is found" },
        {
          at: at("e-second", "second"),
          text: (
            <>
              The path <Mono>library.FILE</Mono> is absolute
            </>
          ),
        },
        { at: at("e-second", "third"), text: "Pages added in a task group are complete" },
      ]}
      pauseAt={at("e-pause", "Pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="tests/test_bugs.py"
      from={8}
      focus={[
        { lines: [8, 9, 12, 13], at: at("z-code", "first"), tone: "blue" },
        { lines: [16, 17, 18, 19, 20, 21, 22, 23, 24], at: at("z-code", "third"), tone: "violet" },
        { lines: [8, 12, 16], at: at("z-names"), tone: "green" },
      ]}
    />
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("sum-1", "Reproduce"), text: "Reproduce, narrow down, explain, fix, test" },
        {
          at: at("sum-2"),
          text: (
            <>
              <Mono>breakpoint()</Mono> shows the values in the middle
            </>
          ),
        },
        { at: at("sum-3"), text: "A log is the only witness. Write down facts" },
        {
          at: at("sum-4"),
          text: (
            <>
              Read, <Mono>await</Mono>, write: dangerous
            </>
          ),
        },
      ]}
      nextAt={at("sum-next")}
      next="Phase 2, how the web works"
    />
  );
};
