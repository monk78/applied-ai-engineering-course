import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  Cards,
  CodeBlock,
  Demo,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
  Icon,
  Layer,
  Mono,
  part,
  Recap,
  Reveal,
  Walkthrough,
} from "../../components";
import { ramp, useCues } from "../../lib/scene";
import { color, font, STAGE, toneColor, type Tone } from "../../theme/tokens";

const W = STAGE.width;
const TIMING = "src/research_assistant/timing.py";

export const Intro = () => {
  const { at } = useCues();
  const swap = at("intro-goal", "one");
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 1, episode 11" title="Decorators" />
      <Reveal
        at={at("intro-one", "start")}
        until={swap - 8}
        style={{ position: "absolute", left: 120, top: 440, width: W }}
      >
        <CodeBlock
          code={
            "start = perf_counter()\npaper = download(url)\nprint(perf_counter() - start)\n\nstart = perf_counter()\nchunks = split(paper)\nprint(perf_counter() - start)"
          }
          fontSize={29}
          focus={[
            { lines: [], at: 0 },
            { lines: [1, 3, 5, 7], at: at("intro-one", "next"), tone: "red" },
          ]}
        />
      </Reveal>
      <Reveal at={swap} style={{ position: "absolute", left: 120, top: 440, width: W }}>
        <CodeBlock
          code={"@timed\ndef download(url):\n    ..."}
          fontSize={42}
          focus={[
            { lines: [], at: 0 },
            { lines: [1], at: at("intro-goal", "at"), tone: "green" },
          ]}
        />
      </Reveal>
    </AbsoluteFill>
  );
};

export const Concept = () => {
  const { at } = useCues();
  return (
    <Cards
      cards={[
        {
          at: at("c-value"),
          name: "1. Functions are values",
          example: "greet = shout",
          meaning: "They can get a second name, and be handed to other functions",
          tone: "blue",
        },
        {
          at: at("c-closure"),
          name: "2. Closure",
          example: "double = make_multiplier(2)",
          meaning: "A new function that remembers where it was made",
          tone: "violet",
        },
        {
          at: at("c-decorator"),
          name: "3. Decorator",
          example: "@timed",
          meaning: "Takes a function, and gives back an improved version",
          tone: "green",
        },
      ]}
    />
  );
};

export const Why = () => {
  const { at } = useCues();
  const frame = useCurrentFrame();
  const jobs: { at: number; name: string; code: string; tone: Tone }[] = [
    { at: at("w-cross", "Measuring"), name: "Measuring time", code: "@timed", tone: "blue" },
    { at: at("w-cross", "Writing"), name: "Writing a log", code: "@logged", tone: "violet" },
    { at: at("w-cross", "Trying"), name: "Trying again", code: "@retry", tone: "amber" },
    { at: at("w-cross", "Checking"), name: "Checking the login", code: "@login_required", tone: "green" },
  ];
  const swap = at("w-frameworks", "FastAPI");
  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26 }}>
        {jobs.map((job) => (
          <Reveal
            key={job.name}
            at={job.at}
            style={{
              padding: "28px 36px",
              borderRadius: 14,
              border: `1.5px solid ${color.line}`,
              background: color.panel,
            }}
          >
            <div style={{ fontFamily: font.sans, fontSize: 38, color: color.text }}>{job.name}</div>
            <div
              style={{
                marginTop: 14,
                fontFamily: font.mono,
                fontSize: 36,
                color: toneColor[job.tone],
                opacity: ramp(frame, at("w-frameworks", "once")),
              }}
            >
              {job.code}
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal at={swap} style={{ marginTop: 34 }}>
        <CodeBlock
          code={'@app.get("/papers")\ndef list_papers():\n    ...'}
          filename="A web address in FastAPI"
          fontSize={34}
        />
      </Reveal>
    </>
  );
};

export const Analogy = () => {
  const { at } = useCues();
  const frame = useCurrentFrame();
  const box = ramp(frame, at("a-wrap", "box"), 26);
  const ribbon = ramp(frame, at("a-wrap", "ribbon"), 20);
  const label = { fontFamily: font.sans, fontSize: 36 } as const;
  return (
    <svg width={W} height={640} viewBox={`0 0 ${W} 640`}>
      <g opacity={ramp(frame, at("a-wrap"))}>
        <rect
          x={350}
          y={230}
          width={220}
          height={180}
          rx={14}
          fill={color.panel}
          stroke={color.blue}
          strokeWidth={4}
        />
        <text x={460} y={332} textAnchor="middle" fill={color.text} fontFamily={font.mono} fontSize={32}>
          original
        </text>
      </g>
      <g opacity={box} fill="none" stroke={color.violet} strokeWidth={5}>
        <rect x={230} y={130} width={460} height={380} rx={20} />
        <path d="M230 200 H690" strokeDasharray={460} strokeDashoffset={460 * (1 - ribbon)} />
        <path d="M460 130 c-90 -90 -160 -20 0 0 c90 -90 160 -20 0 0" opacity={ribbon} />
      </g>
      <text
        x={460}
        y={572}
        textAnchor="middle"
        fill={color.violet}
        opacity={box}
        fontFamily={font.mono}
        fontSize={32}
      >
        wrapper
      </text>
      {(
        [
          ["a-outside", "before", 170, "Something before", color.amber],
          ["a-outside", "after", 320, "Something after", color.amber],
          ["a-same", "same", 470, "From outside, it behaves like the original", color.green],
        ] as const
      ).map(([beat, word, y, text, fill]) => (
        <g key={text} opacity={ramp(frame, at(beat, word))}>
          <circle cx={830} cy={y - 12} r={9} fill={fill} />
          <text x={866} y={y} fill={color.text} {...label}>
            {text}
          </text>
        </g>
      ))}
    </svg>
  );
};

export const Order = () => {
  const { at, end } = useCues();
  const before = at("o-before");
  const call = at("o-before", "calls");
  const after = at("o-after", "returns");
  const back = at("o-back");
  return (
    <>
      <Diagram
        width={W}
        height={380}
        nodes={[
          {
            id: "main",
            x: 0,
            y: 90,
            w: 380,
            h: 190,
            title: "Your program",
            detail: "download()",
            at: at("o-call"),
            active: [
              [at("o-call"), before],
              [back, end("o-back")],
            ],
          },
          {
            id: "wrapper",
            x: 650,
            y: 90,
            w: 380,
            h: 190,
            title: "wrapper",
            detail: "looks at the clock",
            tone: "violet",
            at: at("o-call", "wrapper"),
            active: [
              [at("o-call", "wrapper"), call],
              [after, back],
            ],
          },
          {
            id: "original",
            x: 1300,
            y: 90,
            w: 380,
            h: 190,
            title: "original",
            detail: "does the work",
            tone: "green",
            at: call,
            active: [[call, after]],
          },
        ]}
        edges={[
          {
            from: "main",
            to: "wrapper",
            exit: "right",
            enter: "left",
            shift: -46,
            label: "call",
            at: at("o-call", "wrapper"),
            flow: [at("o-call", "wrapper"), call],
          },
          {
            from: "wrapper",
            to: "original",
            exit: "right",
            enter: "left",
            shift: -46,
            label: "call",
            tone: "violet",
            at: call,
            flow: [call, at("o-after")],
          },
          {
            from: "original",
            to: "wrapper",
            exit: "left",
            enter: "right",
            shift: 46,
            label: "result",
            tone: "green",
            at: after,
            flow: [after, back],
          },
          {
            from: "wrapper",
            to: "main",
            exit: "left",
            enter: "right",
            shift: 46,
            label: "result",
            tone: "green",
            at: back,
            flow: [back, end("o-back")],
          },
        ]}
      />
      <div
        style={{
          marginTop: 40,
          display: "flex",
          flexDirection: "column",
          gap: 22,
          fontFamily: font.sans,
          fontSize: 36,
          color: color.text,
        }}
      >
        {(
          [
            [before, "Start the clock", color.violet],
            [at("o-after"), "The original works, undisturbed", color.green],
            [at("o-after", "prints"), "Stop the clock, print the time", color.violet],
          ] as const
        ).map(([when, text, fill], i) => (
          <Reveal key={i} at={when} style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <Icon name="check" size={34} color={fill} />
            {text}
          </Reveal>
        ))}
      </div>
    </>
  );
};

export const Values = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="values.py"
      focus={[
        { lines: [1, 2], at: at("v-name") },
        { lines: [5, 6], at: at("v-pass"), tone: "violet" },
        { lines: [9, 10], at: at("v-pass", "adam"), tone: "green" },
      ]}
      plays={[
        { session: "values", at: 20 },
        { session: "values", step: 1, at: at("v-name", "parentheses") },
        { session: "values", step: 2, at: at("v-name", "Now") },
        { session: "values", step: 3, at: at("v-pass", "Twice") },
      ]}
    />
  );
};

export const Closure = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="counter.py"
      focus={[
        { lines: [2, 3], at: at("k-make", "contains"), tone: "violet" },
        { lines: [5], at: at("k-make", "returns") },
        { lines: [3], at: at("k-remember", "remembers"), tone: "violet" },
        { lines: [], at: at("k-remember", "finished") },
      ]}
      plays={[
        { session: "closure", at: at("k-make", "itself") - 30 },
        { session: "closure", step: 1, at: at("k-remember") },
        { session: "closure", step: 2, at: at("k-remember", "other") },
        { session: "closure", step: 3, at: at("k-remember", "finished") },
        { session: "closure", step: 4, at: at("k-remember", "values") },
      ]}
    />
  );
};

export const Hand = () => {
  const { at, file } = useCues();
  const replace = at("h-replace");
  const swap = at("h-at");
  return (
    <>
      <Layer at={4} until={replace}>
        <Demo
          filename="by_hand.py"
          from={4}
          to={11}
          focus={[
            { lines: [4], at: at("h-timed", "takes") },
            { lines: [5], at: at("h-timed", "wrapper"), tone: "violet" },
            { lines: [6], at: at("h-timed", "clock"), tone: "violet" },
            { lines: [7], at: at("h-timed", "original"), tone: "green" },
            { lines: [8], at: at("h-timed", "prints"), tone: "violet" },
            { lines: [9], at: at("h-timed", "returns"), tone: "violet" },
          ]}
        />
      </Layer>
      <Layer at={replace} until={swap}>
        <Demo
          filename="by_hand.py"
          from={14}
          focus={[
            { lines: [19], at: replace, tone: "violet" },
            { lines: [], at: at("h-run") },
            { lines: [14, 15, 16], at: at("h-run", "itself") },
          ]}
          plays={[{ session: "by-hand", at: at("h-run") - 30 }]}
        />
      </Layer>
      <Layer at={swap}>
        <CodeBlock
          code={part(file("by_hand.py"), 14, 19)}
          filename="By hand"
          fontSize={29}
          focus={[{ lines: [6], at: 0, tone: "violet" }]}
        />
        <div style={{ marginTop: 24 }}>
          <CodeBlock
            code={"@timed\n" + part(file("by_hand.py"), 14, 16)}
            filename="With the at sign"
            fontSize={29}
            focus={[{ lines: [1], at: 0, tone: "violet" }]}
          />
        </div>
      </Layer>
    </>
  );
};

export const Lines = () => (
  <Walkthrough
    filename={TIMING}
    from={5}
    notes={[
      {
        beat: "l08",
        lines: [8],
        title: "Keep the name",
        body: (
          <>
            Otherwise it is called <Mono>wrapper</Mono>.
          </>
        ),
        tone: "violet",
      },
      {
        beat: "l09",
        lines: [9],
        title: "Accept everything",
        body: (
          <>
            <Mono>*args</Mono> by position, <Mono>**kwargs</Mono> by name.
          </>
        ),
      },
      { beat: "l11", lines: [11], title: "Pass it on", body: "And keep the result.", tone: "green" },
      {
        beat: "l14",
        lines: [14],
        title: "Give it back",
        body: "The line that people forget.",
        tone: "amber",
      },
      { beat: "l16", lines: [16], title: "The new function", body: "No parentheses.", tone: "violet" },
    ]}
  />
);

export const Terminal = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="fetch.py"
      focus={[
        { lines: [6], at: at("t-code", "One"), tone: "violet" },
        { lines: [13], at: at("t-code", "one", 2) },
        { lines: [14], at: at("t-code", "second") },
        { lines: [], at: at("t-run") },
      ]}
      plays={[{ session: "run", at: at("t-code", "second"), outputAt: at("t-run") }]}
    />
  );
};

export const Argument = () => {
  const { at } = useCues();
  const layer = at("g-layer");
  const run = at("g-run");
  const use = (plays: boolean) => (
    <Demo
      filename="slow.py"
      from={21}
      focus={[
        { lines: [21], at: at("g-need", "parentheses"), tone: "violet" },
        { lines: [26, 27], at: run },
        { lines: [], at: at("g-run", "write") },
      ]}
      plays={plays ? [{ session: "slow", at: run + 16, outputAt: at("g-run", "second") }] : []}
    />
  );
  return (
    <>
      <Layer at={4} until={layer}>
        {use(false)}
      </Layer>
      <Layer at={layer} until={run}>
        <Demo
          filename="slow.py"
          from={5}
          to={18}
          focus={[
            { lines: [5], at: at("g-layer", "Slower"), tone: "violet" },
            { lines: [6, 18], at: at("g-layer", "returns"), tone: "green" },
            { lines: [6], at: at("g-layer", "decorator", 2), tone: "green" },
            { lines: [5], at: at("g-layer", "setting"), tone: "violet" },
            { lines: [6], at: at("g-layer", "setting") + 24, tone: "green" },
            { lines: [8], at: at("g-layer", "setting") + 50 },
          ]}
        />
      </Layer>
      <Layer at={run - 4}>{use(true)}</Layer>
    </>
  );
};

export const MistakeResult = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="no_result.py"
      focus={[{ lines: [4], at: at("m1-code", "calls"), tone: "red" }]}
      plays={[{ session: "no-result", at: at("m1-error") - 50 }]}
      fix={{ at: at("m1-error", "Always"), code: "return function(*args)" }}
    />
  );
};

export const MistakeWraps = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="no_wraps.py"
      focus={[
        { lines: [2], at: at("m2-code"), tone: "red" },
        { lines: [14], at: at("m2-code", "ask"), tone: "amber" },
      ]}
      plays={[{ session: "no-wraps", at: at("m2-code", "ask") }]}
      fix={{ at: at("m2-error", "log"), label: "Put this above the wrapper", code: "@wraps(function)" }}
    />
  );
};

export const MistakeCalled = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="called.py"
      from={6}
      focus={[{ lines: [10], at: at("m3-code", "write"), tone: "red" }]}
      plays={[{ session: "called", at: at("m3-error") - 50 }]}
      fix={{ at: at("m3-error", "Whenever"), code: "faster = timed(save)" }}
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
              A decorator <Mono>@retry</Mono>
            </>
          ),
        },
        {
          at: at("e-second"),
          text: (
            <>
              On a <Mono>ConnectionError</Mono>, try again. Three attempts in total
            </>
          ),
        },
        { at: at("e-third"), text: "After the third failure, raise an error" },
      ]}
      pauseAt={at("e-pause", "Pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  const run = at("z-run");
  return (
    <>
      <Layer at={4} until={run}>
        <Demo
          filename="retry.py"
          from={4}
          to={14}
          focus={[
            { lines: [7], at: at("z-code", "loop") },
            { lines: [8, 9], at: at("z-code", "works"), tone: "green" },
            { lines: [10, 11], at: at("z-code", "fails"), tone: "amber" },
            { lines: [12], at: at("z-code", "after"), tone: "red" },
          ]}
        />
      </Layer>
      <Layer at={run}>
        <Demo
          filename="retry.py"
          from={17}
          focus={[
            { lines: [17], at: at("z-run", "prepared") },
            { lines: [], at: at("z-run", "Two") },
          ]}
          plays={[{ session: "solution", at: run + 20, outputAt: at("z-run", "Two") }]}
        />
      </Layer>
    </>
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("sum-1", "Functions"), text: "Functions are values. Parentheses call them" },
        { at: at("sum-2"), text: "A closure remembers the values from where it was made" },
        { at: at("sum-3"), text: "A decorator takes a function, and returns a new one" },
        {
          at: at("sum-4"),
          text: (
            <>
              Use <Mono>@wraps</Mono>, pass the arguments on, return the result
            </>
          ),
        },
      ]}
      nextAt={at("sum-next")}
      next="Async and await"
    />
  );
};
