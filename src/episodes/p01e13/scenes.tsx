import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  Cards,
  CodeBlock,
  Demo,
  EpisodeTitle,
  ExerciseTasks,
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
const MODELS = "src/research_assistant/models.py";
const IMPORTING = "src/research_assistant/importing.py";

/** A grid of tests that turn green one after another; those in `red` turn red. */
const Dots = ({
  at,
  count,
  red = [],
  size = 54,
}: {
  at: number;
  count: number;
  red?: number[];
  size?: number;
}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: size * 0.45, width: W }}>
      {Array.from({ length: count }, (_, i) => {
        const done = ramp(frame, at + i, 6);
        const tone = red.includes(i) ? color.red : color.green;
        return (
          <div
            key={i}
            style={{
              width: size,
              height: size,
              borderRadius: size,
              border: `3px solid ${done > 0.5 ? tone : color.line}`,
              background: tone,
              opacity: 0.25 + 0.75 * done,
              backgroundClip: "content-box",
              padding: 9,
            }}
          />
        );
      })}
    </div>
  );
};

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 1, episode 13" title="Testing with pytest" />
      <div style={{ position: "absolute", left: 120, top: 480 }}>
        <Reveal at={at("intro-goal")}>
          <Dots at={at("intro-goal", "command")} count={63} red={[38]} />
        </Reveal>
      </div>
      <Reveal
        at={at("intro-one", "change")}
        until={at("intro-goal") - 8}
        style={{ position: "absolute", left: 120, top: 480, width: W }}
      >
        <CodeBlock
          code={
            "- for start in range(0, len(words), size):\n+ for start in range(0, len(words) - size + 1, size):"
          }
          language="diff"
          filename="One harmless line"
          fontSize={36}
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
          at: at("c-test"),
          name: "Test",
          example: "def test_split():",
          meaning: "Runs a piece of code, and compares the result",
          tone: "blue",
        },
        {
          at: at("c-assert"),
          name: "assert",
          example: "assert paper.pages == 15",
          meaning: "I claim that this is true",
          tone: "green",
        },
        {
          at: at("c-fixture"),
          name: "Fixture",
          example: "@pytest.fixture",
          meaning: "Prepares what a test needs",
          tone: "violet",
        },
        {
          at: at("c-double"),
          name: "Test double",
          example: "fake_fetch",
          meaning: "Stands in for something slow, expensive or far away",
          tone: "amber",
        },
      ]}
    />
  );
};

const Line = ({ at, tone, title, body }: { at: number; tone: Tone; title: string; body: string }) => (
  <Reveal
    at={at}
    style={{
      padding: "30px 38px",
      borderRadius: 14,
      border: `1.5px solid ${color.line}`,
      borderLeft: `6px solid ${toneColor[tone]}`,
      background: color.panel,
      fontFamily: font.sans,
    }}
  >
    <div style={{ fontSize: 42, fontWeight: 600, color: toneColor[tone] }}>{title}</div>
    <div style={{ marginTop: 10, fontSize: 34, color: color.text }}>{body}</div>
  </Reveal>
);

export const Why = () => {
  const { at } = useCues();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 28, paddingTop: 10 }}>
      <Line
        at={at("w-fear")}
        tone="red"
        title="Without tests"
        body="Every change is a risk, so the code gets older and stranger"
      />
      <Line
        at={at("w-docs")}
        tone="green"
        title="With tests"
        body="Change something, and one second later, you know"
      />
      <Line
        at={at("w-ai", "models")}
        tone="violet"
        title="Code written by AI"
        body="Somebody has to check it, every time"
      />
    </div>
  );
};

export const Analogy = () => {
  const { at } = useCues();
  const frame = useCurrentFrame();
  const alarm = at("a-alarm", "burns");
  const button = at("a-button", "press");
  const ringing = (frame > alarm && frame < at("a-button")) || (frame > button && frame < button + 60);
  const pulse = ringing ? 0.5 + 0.5 * Math.sin(frame / 4) : 0;
  const label = { fontFamily: font.sans, fontSize: 38 } as const;
  return (
    <svg width={W} height={640}>
      <g transform="translate(420 280)" fill="none" opacity={ramp(frame, at("a-detector", "detector"))}>
        {[1, 2, 3].map((i) => (
          <circle
            key={i}
            r={170 + i * 36}
            stroke={color.red}
            strokeWidth={5}
            opacity={pulse * (1 - i * 0.25)}
          />
        ))}
        <circle r={160} fill={color.panel} stroke={color.textSoft} strokeWidth={5} />
        <circle r={112} stroke={color.line} strokeWidth={5} />
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            d="M0 -98 V-66"
            stroke={color.line}
            strokeWidth={7}
            strokeLinecap="round"
            transform={`rotate(${i * 30})`}
          />
        ))}
        <circle
          r={34}
          fill={frame > button ? color.blue : color.bg}
          fillOpacity={0.5}
          stroke={color.blue}
          strokeWidth={4}
        />
        <circle cx={112} cy={-60} r={9} fill={ringing ? color.red : color.green} />
      </g>
      {(
        [
          [at("a-detector", "silent"), 170, "Silent, most of the time", color.green],
          [at("a-alarm", "immediately"), 290, "Loud, as soon as something burns", color.red],
          [at("a-alarm", "room"), 410, "And it tells you the room", color.red],
          [button, 530, "Press the test button", color.blue],
        ] as const
      ).map(([when, y, text, fill]) => (
        <g key={text} opacity={ramp(frame, when)}>
          <circle cx={800} cy={y - 13} r={9} fill={fill} />
          <text x={836} y={y} fill={color.text} {...label}>
            {text}
          </text>
        </g>
      ))}
    </svg>
  );
};

export const Shape = () => {
  const { at } = useCues();
  const find = at("s-find");
  return (
    <>
      <Layer at={4} until={find}>
        <Demo
          filename="tests/test_split.py"
          from={4}
          to={7}
          focus={[
            { lines: [5], at: at("s-arrange", "arrange"), tone: "blue" },
            { lines: [6], at: at("s-act"), tone: "violet" },
            { lines: [7], at: at("s-assert"), tone: "green" },
          ]}
        />
        <div style={{ marginTop: 40, display: "flex", gap: 30 }}>
          {(
            [
              ["s-arrange", "arrange", "1. Arrange", "Prepare the situation", "blue"],
              ["s-act", "act", "2. Act", "Do the one thing", "violet"],
              ["s-assert", "assert", "3. Assert", "Compare with your claim", "green"],
            ] as const
          ).map(([beat, word, title, body, tone]) => (
            <div key={title} style={{ flex: 1 }}>
              <Line at={at(beat, word)} tone={tone} title={title} body={body} />
            </div>
          ))}
        </div>
      </Layer>
      <Layer at={find}>
        <CodeBlock
          code={
            "tests/\n    test_split.py\n        test_split_cuts_a_text_into_chunks\n        test_split_keeps_the_last_words\n    test_storage.py\n        test_papers_survive_the_round_trip"
          }
          language="text"
          filename="What pytest finds on its own"
          fontSize={38}
          focus={[
            { lines: [], at: 0 },
            { lines: [2, 5], at: at("s-find", "files"), tone: "violet" },
            { lines: [3, 4, 6], at: at("s-find", "functions"), tone: "green" },
          ]}
        />
      </Layer>
    </>
  );
};

export const Split = () => {
  const { at } = useCues();
  const run = at("t-run");
  return (
    <>
      <Layer at={4} until={run}>
        <Demo
          filename="tests/test_split.py"
          focus={[
            { lines: [4, 5, 6, 7], at: at("t-code", "first") },
            { lines: [10, 11, 12, 13], at: at("t-code", "second"), tone: "violet" },
            { lines: [13], at: at("t-code", "last"), tone: "amber" },
          ]}
        />
      </Layer>
      <Layer at={run}>
        <Demo
          filename="tests/test_split.py"
          from={10}
          layout="stack"
          focus={[{ lines: [13], at: at("t-read", "expected"), tone: "red" }]}
          plays={[
            { session: "install", at: run },
            { session: "split", at: run + 40, outputAt: at("t-run", "dot") - 20 },
          ]}
        />
      </Layer>
    </>
  );
};

export const Fix = () => {
  const { at, file } = useCues();
  const fix = at("f-fix");
  const fixed = file(MODELS).replace("len(words) - size + 1", "len(words)");
  return (
    <>
      <Layer at={4} until={fix}>
        <Demo filename={MODELS} from={10} focus={[{ lines: [13], at: at("f-line", "loop"), tone: "red" }]} />
      </Layer>
      <Layer at={fix}>
        <Demo
          filename={MODELS}
          code={fixed}
          from={10}
          focus={[
            { lines: [13], at: 0, tone: "green" },
            { lines: [], at: at("f-green") },
          ]}
          plays={[{ session: "fixed", at: at("f-green") }]}
        />
      </Layer>
    </>
  );
};

export const Double = () => {
  const { at } = useCues();
  const fake = at("d-fake");
  return (
    <>
      <Layer at={4} until={fake}>
        <Demo
          filename={IMPORTING}
          from={6}
          focus={[
            { lines: [6], at: at("d-code", "function", 2), tone: "violet" },
            { lines: [8], at: at("d-code", "network"), tone: "amber" },
          ]}
        />
      </Layer>
      <Layer at={fake}>
        <Demo
          filename="tests/test_importing.py"
          focus={[
            { lines: [4, 5], at: at("d-fake", "fake"), tone: "violet" },
            { lines: [9], at: at("d-fake", "network") },
            { lines: [10, 11], at: at("d-run"), tone: "green" },
          ]}
          plays={[{ session: "importing", at: at("d-run") - 40 }]}
        />
      </Layer>
    </>
  );
};

export const Lines = () => (
  <Walkthrough
    filename="tests/test_storage.py"
    from={7}
    notes={[
      { beat: "l07", lines: [7], title: "A fixture", body: "Prepares two papers.", tone: "violet" },
      {
        beat: "l12",
        lines: [12],
        title: "Ask by name",
        body: (
          <>
            <Mono>tmp_path</Mono> is an empty folder.
          </>
        ),
      },
      { beat: "l15", lines: [15], title: "The claim", body: "What goes in comes out.", tone: "green" },
      { beat: "l19", lines: [19], title: "The unusual case", body: "No file, no crash.", tone: "amber" },
    ]}
  />
);

export const Terminal = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="tests/test_storage.py"
      from={18}
      layout="stack"
      focus={[{ lines: [18], at: at("r-names", "missing"), tone: "green" }]}
      plays={[{ session: "all", at: at("r-run"), outputAt: at("r-run", "verbose") }]}
    />
  );
};

export const MistakeLost = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="mistakes/test_lost.py"
      focus={[
        { lines: [1], at: at("m1-code", "isn't"), tone: "red" },
        { lines: [2], at: at("m1-code", "claim"), tone: "amber" },
        { lines: [1], at: at("m1-error"), tone: "red" },
      ]}
      plays={[{ session: "lost", at: at("m1-error") - 60 }]}
      fix={{ at: at("m1-error", "Always"), code: "def test_pages():" }}
    />
  );
};

export const MistakeShared = () => {
  const { at } = useCues();
  const run = at("m2-error") - 60;
  return (
    <Demo
      filename="mistakes/test_shared.py"
      from={3}
      layout="side"
      focus={[
        { lines: [3], at: at("m2-code", "same"), tone: "red" },
        { lines: [13], at: at("m2-error"), tone: "amber" },
        { lines: [3], at: at("m2-error", "never"), tone: "red" },
      ]}
      plays={[{ session: "shared", at: run }]}
    />
  );
};

export const MistakeGreen = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="mistakes/test_never_fails.py"
      from={4}
      focus={[
        { lines: [7], at: at("m3-code", "check"), tone: "blue" },
        { lines: [5], at: at("m3-code", "forgot"), tone: "red" },
        { lines: [6], at: at("m3-code", "loop"), tone: "red" },
      ]}
      plays={[{ session: "never-fails", at: at("m3-error") - 60 }]}
      fix={{
        at: at("m3-error", "Break"),
        label: "The missing line",
        code: 'paper.split("one two three four five", size=4)',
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
          at: at("e-start", "Our"),
          text: (
            <>
              An empty text must raise a <Mono>ValueError</Mono>
            </>
          ),
        },
        {
          at: at("e-second"),
          text: (
            <>
              Use <Mono>with pytest.raises(ValueError):</Mono>
            </>
          ),
        },
        {
          at: at("e-third"),
          text: (
            <>
              Try <Mono>""</Mono>, <Mono>" "</Mono> and <Mono>"\n"</Mono>
            </>
          ),
        },
      ]}
      pauseAt={at("e-pause", "Pause")}
    />
  );
};

export const Solution = () => {
  const { at, file } = useCues();
  const fix = at("z-fix");
  return (
    <>
      <Layer at={4} until={fix}>
        <Demo
          filename="later/test_empty.py"
          title="tests/test_empty.py"
          from={6}
          layout="stack"
          focus={[
            { lines: [6], at: at("z-code", "Parametrize"), tone: "violet" },
            { lines: [9], at: at("z-code", "lambda"), tone: "green" },
            { lines: [], at: at("z-run") },
          ]}
          plays={[{ session: "solution", at: at("z-run") - 80, outputAt: at("z-run") }]}
        />
      </Layer>
      <Layer at={fix}>
        <Demo
          filename={IMPORTING}
          code={part(file(IMPORTING), 1).replace("if not text:", "if not text.strip():")}
          from={6}
          focus={[
            { lines: [9], at: at("z-fix", "strip"), tone: "green" },
            { lines: [], at: at("z-fix", "Eight") },
          ]}
          plays={[{ session: "solution-fixed", at: at("z-fix", "removes") }]}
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
        { at: at("sum-1", "test"), text: "Arrange, act, assert" },
        { at: at("sum-2"), text: "Fixtures prepare what a test needs, new every time" },
        { at: at("sum-3"), text: "Doubles replace what is slow, expensive or far away" },
        { at: at("sum-4"), text: "Look at the unusual cases" },
      ]}
      nextAt={at("sum-next")}
      next="Debugging practical applications"
    />
  );
};
