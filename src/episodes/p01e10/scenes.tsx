import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  CodeBlock,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
  InfoCard,
  Mono,
  part,
  Recap,
  Reveal,
  SolutionRun,
  Terminal as TerminalWindow,
  useSessionSteps,
  Walkthrough,
} from "../../components";
import { ramp, useCues } from "../../lib/scene";
import { color, font, STAGE, toneColor, type Tone } from "../../theme/tokens";

const W = STAGE.width;
const MODELS = "src/research_assistant/models.py";

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 1, episode 10" title="Type hints and static checking" />
      <Reveal at={8} style={{ position: "absolute", left: 120, top: 470, width: W }}>
        <CodeBlock code={'"15" * 2'} fontSize={48} />
      </Reveal>
      <Reveal
        at={at("intro-one", "says")}
        style={{
          position: "absolute",
          left: 160,
          top: 680,
          fontFamily: font.mono,
          fontSize: 60,
          color: color.red,
        }}
      >
        1515
      </Reveal>
    </AbsoluteFill>
  );
};

export const Concept = () => {
  const { at } = useCues();
  const card = { height: 194 };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <InfoCard
        at={at("c-hint")}
        name="Type hint"
        example="pages: int"
        meaning="A note: what you expect. Python doesn't check it"
        tone="blue"
        style={card}
      />
      <InfoCard
        at={at("c-static")}
        name="Static checker"
        example="mypy"
        meaning="Reads the code without running it"
        tone="violet"
        style={card}
      />
      <InfoCard
        at={at("c-ruff")}
        name="Linter"
        example="ruff"
        meaning="Finds suspicious habits, keeps the layout tidy"
        tone="green"
        style={card}
      />
    </div>
  );
};

export const Why = () => {
  const { at } = useCues();
  const frame = useCurrentFrame();
  const swap = at("w-read");
  const stages: { at: number; name: string; cost: string; h: number; tone: Tone }[] = [
    { at: at("w-cost", "editor"), name: "In your editor", cost: "seconds", h: 60, tone: "green" },
    { at: at("w-cost", "test"), name: "In a test", cost: "minutes", h: 150, tone: "amber" },
    { at: at("w-cost", "production"), name: "In production", cost: "an evening", h: 380, tone: "red" },
  ];
  return (
    <>
      <Reveal at={6} until={swap - 8} style={{ position: "absolute", left: 0, right: 0 }}>
        <div style={{ display: "flex", gap: 60, alignItems: "flex-end", height: 600 }}>
          {stages.map((s) => (
            <div key={s.name} style={{ flex: 1, opacity: ramp(frame, s.at), fontFamily: font.sans }}>
              <div style={{ fontSize: 36, color: toneColor[s.tone], marginBottom: 16 }}>{s.cost}</div>
              <div
                style={{
                  height: s.h * ramp(frame, s.at, 24),
                  borderRadius: 10,
                  background: toneColor[s.tone],
                  opacity: 0.75,
                }}
              />
              <div style={{ fontSize: 34, color: color.text, marginTop: 20 }}>{s.name}</div>
            </div>
          ))}
        </div>
      </Reveal>
      <Reveal at={swap} style={{ position: "absolute", left: 0, right: 0 }}>
        <CodeBlock code={"def find(data, key):"} filename="What goes in? What comes out?" fontSize={40} />
      </Reveal>
      <Reveal at={at("w-read", "list")} style={{ position: "absolute", left: 0, right: 0, top: 240 }}>
        <CodeBlock
          code={"def find(papers: list[Paper], title: str) -> Paper | None:"}
          filename="Now you know"
          fontSize={40}
        />
      </Reveal>
    </>
  );
};

const Plug = ({ round, tone }: { round: boolean; tone: Tone }) => (
  <g fill="none" stroke={toneColor[tone]} strokeWidth={5} strokeLinecap="round">
    <path d="M0 90 H110" />
    <rect x={110} y={35} width={110} height={110} rx={16} fill={color.panel} />
    {round ? (
      <>
        <path d="M220 66 H270" strokeWidth={14} />
        <path d="M220 114 H270" strokeWidth={14} />
      </>
    ) : (
      <path d="M220 90 H270" strokeWidth={34} strokeLinecap="butt" />
    )}
  </g>
);

const Socket = () => (
  <g fill="none" stroke={color.line} strokeWidth={5}>
    <rect x={0} y={0} width={180} height={180} rx={22} fill={color.panel} stroke={color.textSoft} />
    <circle cx={90} cy={66} r={13} fill={color.bg} stroke={color.textSoft} />
    <circle cx={90} cy={114} r={13} fill={color.bg} stroke={color.textSoft} />
  </g>
);

export const Analogy = () => {
  const { at } = useCues();
  const frame = useCurrentFrame();
  const slide = ramp(frame, at("a-plug", "fits"), 26);
  const label = { fontFamily: font.sans, fontSize: 36 } as const;
  return (
    <svg width={W} height={640} viewBox={`0 0 ${W} 640`}>
      <g opacity={ramp(frame, at("a-plug", "plug"))}>
        <g transform={`translate(${60 + slide * 130} 60)`}>
          <Plug round tone="green" />
        </g>
        <g transform="translate(490 60)" opacity={ramp(frame, at("a-plug", "socket"))}>
          <Socket />
        </g>
        <text x={760} y={140} fill={color.text} {...label}>
          The value is a number, and a number is expected
        </text>
        <text x={760} y={190} fill={color.green} opacity={ramp(frame, at("a-check", "looks"))} {...label}>
          It fits
        </text>
      </g>
      <g opacity={ramp(frame, at("a-check"))}>
        <g transform="translate(60 360)">
          <Plug round={false} tone="red" />
        </g>
        <g transform="translate(490 360)">
          <Socket />
        </g>
        <text x={760} y={440} fill={color.text} {...label}>
          The value is a text, and a number is expected
        </text>
        <text x={760} y={490} fill={color.red} opacity={ramp(frame, at("a-check", "fit"))} {...label}>
          It won't fit
        </text>
        <text x={760} y={550} fill={color.textSoft} opacity={ramp(frame, at("a-limit", "hint"))} {...label}>
          But Python won't stop you
        </text>
      </g>
    </svg>
  );
};

export const Flow = () => {
  const { at, end } = useCues();
  const check = at("f-check");
  const fix = at("f-fix");
  const run = at("f-run");
  return (
    <Diagram
      width={W}
      height={600}
      nodes={[
        {
          id: "write",
          x: 0,
          y: 200,
          w: 380,
          h: 180,
          title: "Write",
          detail: "code with hints",
          at: at("f-write"),
          active: [
            [at("f-write"), check],
            [fix, run],
          ],
        },
        {
          id: "mypy",
          x: 620,
          y: 40,
          w: 440,
          h: 180,
          title: "mypy",
          detail: "do the types fit?",
          tone: "violet",
          at: check,
          active: [[check, fix]],
        },
        {
          id: "ruff",
          x: 620,
          y: 380,
          w: 440,
          h: 180,
          title: "ruff",
          detail: "habits and layout",
          tone: "violet",
          at: at("f-check", "Ruff"),
          active: [[at("f-check", "Ruff"), fix]],
        },
        {
          id: "run",
          x: 1300,
          y: 200,
          w: 380,
          h: 180,
          title: "Run",
          detail: "only when both are happy",
          tone: "green",
          at: run,
          active: [[run, end("f-run")]],
        },
      ]}
      edges={[
        { from: "write", to: "mypy", at: check, flow: [check, fix] },
        { from: "write", to: "ruff", at: at("f-check", "Ruff"), flow: [at("f-check", "Ruff"), fix] },
        { from: "mypy", to: "run", tone: "green", at: run, flow: [run, end("f-run")] },
        { from: "ruff", to: "run", tone: "green", at: run, flow: [run, end("f-run")] },
      ]}
    />
  );
};

export const Double = () => {
  const { at, file, session } = useCues();
  const steps = useSessionSteps("install", [{ at: at("d-install") }, { at: at("d-mypy") - 50 }]);
  return (
    <>
      <CodeBlock
        code={file("double.py")}
        filename="double.py"
        fontSize={34}
        focus={[
          { lines: [], at: 0 },
          { lines: [1], at: at("d-code", "colon"), tone: "violet" },
          { lines: [5], at: at("d-run"), tone: "amber" },
          { lines: [5], at: at("d-mypy", "five"), tone: "red" },
        ]}
      />
      <TerminalWindow
        height={246}
        fontSize={26}
        columns={98}
        style={{ marginTop: 22 }}
        steps={[{ run: session("double")[0]!, typeAt: at("d-run") }, ...steps]}
      />
    </>
  );
};

export const None = () => {
  const { at, file, session } = useCues();
  const use = at("n-use");
  const fix = at("n-fix");
  const layer = { position: "absolute", left: 0, right: 0, top: 0 } as const;
  return (
    <>
      <Reveal at={4} until={use - 8} style={layer}>
        <CodeBlock
          code={part(file(MODELS), 20, 25)}
          firstLine={20}
          filename={MODELS}
          fontSize={38}
          focus={[
            { lines: [], at: 0 },
            { lines: [1], at: at("n-find", "upright"), tone: "violet" },
            { lines: [6], at: at("n-find", "None", 2) },
          ]}
        />
      </Reveal>
      <Reveal at={use} until={fix - 8} style={layer}>
        <CodeBlock
          code={file("lookup.py")}
          filename="lookup.py"
          fontSize={36}
          focus={[
            { lines: [], at: 0 },
            { lines: [4], at: at("n-use", "result") },
            { lines: [5], at: at("n-use", "pages"), tone: "amber" },
            { lines: [5], at: at("n-mypy", "None"), tone: "red" },
          ]}
        />
        <TerminalWindow
          height={180}
          fontSize={26}
          columns={98}
          style={{ marginTop: 26 }}
          steps={[{ run: session("lookup")[0]!, typeAt: at("n-mypy") - 60 }]}
        />
      </Reveal>
      <Reveal at={fix} style={layer}>
        <CodeBlock
          code={file("lookup_safe.py")}
          filename="lookup_safe.py"
          fontSize={32}
          focus={[
            { lines: [], at: 0 },
            { lines: [5, 6], at: at("n-fix", "If"), tone: "violet" },
            { lines: [7, 8], at: at("n-fix", "else"), tone: "green" },
          ]}
        />
        <TerminalWindow
          height={132}
          fontSize={27}
          style={{ marginTop: 24 }}
          steps={[{ run: session("safe")[0]!, typeAt: at("n-fix", "else") + 20 }]}
        />
      </Reveal>
    </>
  );
};

export const Protocol = () => {
  const { at, file, session } = useCues();
  const run = session("readable");
  return (
    <div style={{ display: "flex", gap: 28 }}>
      <CodeBlock
        code={part(file("readable.py"), 7)}
        firstLine={7}
        filename="readable.py"
        fontSize={24}
        style={{ width: 960, height: 676 }}
        focus={[
          { lines: [13, 14], at: at("p-need", "total") },
          { lines: [1, 2], at: at("p-proto"), tone: "violet" },
          { lines: [6, 7, 8, 9, 10], at: at("p-fit"), tone: "green" },
          { lines: [17], at: at("p-run") },
        ]}
      />
      <TerminalWindow
        height={622}
        fontSize={24}
        columns={44}
        style={{ flex: 1 }}
        steps={[
          { run: run[0]!, typeAt: at("p-run") - 50 },
          { run: run[1]!, typeAt: at("p-run", "total") - 40 },
        ]}
      />
    </div>
  );
};

export const Lines = () => (
  <Walkthrough
    filename={MODELS}
    from={11}
    fontSize={22}
    notes={[
      {
        beat: "l13",
        lines: [13],
        title: "A generic type",
        body: <>A list, and what is inside it.</>,
        tone: "violet",
      },
      {
        beat: "l15",
        lines: [15],
        title: "The result",
        body: (
          <>
            <Mono>self</Mono> needs no hint.
          </>
        ),
      },
      { beat: "l20", lines: [20], title: "The whole promise", body: "A paper, or nothing.", tone: "green" },
      { beat: "l25", lines: [25], title: "Nothing, on purpose", body: "Say it openly.", tone: "amber" },
    ]}
  />
);

export const Terminal = () => {
  const { at, file } = useCues();
  const swap = at("t-package");
  const ruff = useSessionSteps("ruff", [
    { at: at("t-ruff") },
    { at: at("t-format") },
    { at: at("t-format", "Spaces") - 20 },
  ]);
  const all = useSessionSteps("package", [
    { at: swap },
    { at: at("t-package", "No") - 30 },
    { at: at("t-package", "From") },
  ]);
  return (
    <>
      <Reveal at={4} until={swap - 8} style={{ position: "absolute", left: 0, right: 0 }}>
        <div style={{ display: "flex", gap: 26 }}>
          <CodeBlock
            code={file("messy.py")}
            filename="messy.py, before"
            fontSize={22}
            style={{ width: 560, height: 676 }}
          />
          <TerminalWindow height={622} fontSize={22} columns={78} style={{ flex: 1 }} steps={ruff} />
        </div>
      </Reveal>
      <Reveal at={swap - 4} style={{ position: "absolute", left: 0, right: 0 }}>
        <TerminalWindow height={400} fontSize={34} steps={all} />
      </Reveal>
    </>
  );
};

export const MistakeUnchecked = () => {
  const { at, file } = useCues();
  const steps = useSessionSteps("unchecked", [
    { at: at("m1-error") - 40 },
    { at: at("m1-error", "strict") - 30 },
  ]);
  return (
    <>
      <CodeBlock
        code={file("unchecked.py")}
        filename="unchecked.py"
        fontSize={36}
        focus={[
          { lines: [], at: 0 },
          { lines: [2], at: at("m1-code", "adds"), tone: "red" },
        ]}
      />
      <TerminalWindow height={320} fontSize={27} columns={96} style={{ marginTop: 26 }} steps={steps} />
    </>
  );
};

export const MistakeNone = () => {
  const { at, file, session } = useCues();
  const type = at("m2-code", "comment");
  const code = file("lookup.py").trimEnd() + "  # type: ignore";
  return (
    <>
      <CodeBlock
        code={code}
        filename="lookup.py"
        fontSize={31}
        focus={[
          { lines: [], at: 0 },
          { lines: [5], at: type, tone: "red" },
        ]}
      />
      <TerminalWindow
        height={250}
        fontSize={24}
        style={{ marginTop: 24 }}
        steps={[{ run: session("lookup")[1]!, typeAt: at("m2-error") }]}
      />
    </>
  );
};

export const MistakeOutside = () => {
  const { at, file } = useCues();
  const steps = useSessionSteps("outside", [{ at: at("m3-code", "checker") - 20 }, { at: at("m3-error") }]);
  return (
    <>
      <CodeBlock
        code={file("outside.py")}
        filename="outside.py"
        fontSize={34}
        focus={[
          { lines: [], at: 0 },
          { lines: [4], at: at("m3-code", "claim"), tone: "amber" },
          { lines: [3], at: at("m3-error"), tone: "red" },
        ]}
      />
      <TerminalWindow height={240} fontSize={30} style={{ marginTop: 26 }} steps={steps} />
    </>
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
              A function <Mono>longest(papers)</Mono> with hints
            </>
          ),
        },
        { at: at("e-second"), text: "Decide what happens with an empty list" },
        {
          at: at("e-pause"),
          text: (
            <>
              Make <Mono>mypy --strict</Mono> happy
            </>
          ),
        },
      ]}
      pauseAt={at("e-pause", "Pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  return (
    <SolutionRun
      filename="longest.py"
      sessionName="solution"
      fontSize={23}
      codeWidth={960}
      terminalFontSize={23}
      focus={[
        { lines: [5, 6], at: at("z-code", "empty"), tone: "violet" },
        { lines: [7], at: at("z-code", "Otherwise"), tone: "green" },
        { lines: [11, 12], at: at("z-run") },
      ]}
      runAt={at("z-run")}
      outputAt={at("z-run", "checker")}
      moreRunsAt={[at("z-run", "longest") - 30]}
    />
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("sum-1", "Hints"), text: "Hints say what you expect. Python doesn't enforce them" },
        {
          at: at("sum-2"),
          text: (
            <>
              <Mono>mypy</Mono> finds what doesn't fit, before it runs
            </>
          ),
        },
        {
          at: at("sum-3"),
          text: (
            <>
              <Mono>| None</Mono> forces you to handle the missing case
            </>
          ),
        },
        { at: at("sum-4"), text: "A Protocol describes what an object can do" },
      ]}
      nextAt={at("sum-next")}
      next="Decorators"
    />
  );
};
