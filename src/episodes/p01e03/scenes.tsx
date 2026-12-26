import type { ReactNode } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  CodeBlock,
  Definition,
  Diagram,
  Icon,
  InfoCard,
  Mistake,
  Mono,
  NextUp,
  PausePrompt,
  Points,
  Reveal,
  Terminal,
  typedBy,
  useSessionSteps,
  Walkthrough,
  type IconName,
  type LineNote,
} from "../../components";
import { ramp, useCues } from "../../lib/scene";
import { color, font, STAGE, toneColor, type Tone } from "../../theme/tokens";

const W = STAGE.width;
const H = STAGE.height;

export const Intro = () => {
  const { at } = useCues();
  const many = at("intro-one", "hundreds");
  return (
    <AbsoluteFill style={{ fontFamily: font.sans }}>
      <Reveal at={6} duration={30} style={{ position: "absolute", left: 120, top: 130 }}>
        <div style={{ fontSize: 34, color: color.blue, fontWeight: 500 }}>Phase 1, episode 3</div>
        <div
          style={{
            marginTop: 14,
            fontSize: 84,
            fontWeight: 600,
            letterSpacing: "-0.035em",
            color: color.text,
          }}
        >
          Lists, tuples, dictionaries and sets
        </div>
      </Reveal>
      <div
        style={{
          position: "absolute",
          left: 120,
          top: 440,
          width: W,
          display: "grid",
          gridTemplateColumns: "repeat(14, 1fr)",
          rowGap: 34,
          justifyItems: "center",
        }}
      >
        {Array.from({ length: 56 }, (_, i) => (
          <Reveal key={i} at={i === 0 ? at("intro-one", "one") : many + i * 1.2} duration={14}>
            <Icon name="file" size={72} color={i === 0 ? color.blue : "#66708A"} />
          </Reveal>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export const Concept = () => {
  const { at } = useCues();
  return (
    <>
      <Reveal
        at={at("c-what")}
        until={at("c-list") - 12}
        style={{ position: "absolute", top: 200, fontFamily: font.sans, fontSize: 48, color: color.text }}
      >
        A collection is one value that holds other values
      </Reveal>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
        <InfoCard
          at={at("c-list")}
          name="list"
          example={'["nlp", "vision", "audio"]'}
          meaning="In order, and you can change it"
          tone="blue"
          style={{ height: 270, paddingTop: 44 }}
        />
        <InfoCard
          at={at("c-tuple")}
          name="tuple"
          example={'("Adam", 2014)'}
          meaning="In order, and fixed"
          tone="amber"
          style={{ height: 270, paddingTop: 44 }}
        />
        <InfoCard
          at={at("c-dict")}
          name="dict"
          example={'{"title": "Adam", "year": 2014}'}
          meaning="Values that you look up by key"
          tone="violet"
          style={{ height: 270, paddingTop: 44 }}
        />
        <InfoCard
          at={at("c-set")}
          name="set"
          example={'{"nlp", "vision"}'}
          meaning="Each value only once"
          tone="green"
          style={{ height: 270, paddingTop: 44 }}
        />
      </div>
    </>
  );
};

const MANY_NAMES = `title_1 = "Attention Is All You Need"
title_2 = "Deep Residual Learning"
title_3 = "Adam"

print(title_1)
print(title_2)
print(title_3)`;

const ONE_NAME = `titles = [
    "Attention Is All You Need",
    "Deep Residual Learning",
    "Adam",
]

for title in titles:
    print(title)`;

export const Why = () => {
  const { at } = useCues();
  const loop = at("w-loop");
  const label = (when: number, text: string, tone: Tone) => (
    <Reveal at={when} style={{ marginTop: 30, fontFamily: font.sans, fontSize: 36, color: toneColor[tone] }}>
      {text}
    </Reveal>
  );
  return (
    <div style={{ display: "flex", gap: 40 }}>
      <Reveal at={at("w-names", "three")} style={{ flex: 1 }}>
        <CodeBlock
          code={MANY_NAMES}
          filename="One name per paper"
          fontSize={29}
          style={{ height: 500 }}
          focus={[
            { lines: [], at: 0 },
            { lines: [5, 6, 7], at: at("w-names", "print"), tone: "amber" },
            { lines: [], at: at("w-many") },
          ]}
        />
        {label(at("w-many", "data"), "A fourth paper means editing the program", "amber")}
      </Reveal>
      <Reveal at={loop} style={{ flex: 1 }}>
        <CodeBlock
          code={ONE_NAME}
          filename="One name for all of them"
          fontSize={29}
          style={{ height: 500 }}
          focus={[
            { lines: [], at: 0 },
            { lines: [7, 8], at: at("w-loop", "instructions"), tone: "violet" },
          ]}
        />
        {label(at("w-loop", "whether"), "Three papers or three thousand: same code", "violet")}
      </Reveal>
    </div>
  );
};

export const Analogy = () => {
  const { at } = useCues();
  const column = (beat: string, icon: IconName, thing: string, name: string, line: string, tone: Tone) => (
    <Reveal at={at(beat)} style={{ flex: 1, fontFamily: font.sans }}>
      <Icon name={icon} size={120} color={toneColor[tone]} />
      <div style={{ marginTop: 28, fontSize: 38, fontWeight: 600, color: color.text }}>{thing}</div>
      <div style={{ marginTop: 6, fontFamily: font.mono, fontSize: 32, color: toneColor[tone] }}>{name}</div>
      <div style={{ marginTop: 20, fontSize: 30, lineHeight: 1.45, color: color.textSoft }}>{line}</div>
    </Reveal>
  );
  return (
    <>
      <div style={{ display: "flex", gap: 50, paddingTop: 30 }}>
        {column("a-list", "stack", "Pile of papers", "list", "Has an order. Add or remove.", "blue")}
        {column(
          "a-tuple",
          "receipt",
          "Printed receipt",
          "tuple",
          "Parts belong together. Never edited.",
          "amber",
        )}
        {column("a-dict", "card", "Index card", "dict", "Find a value by its label.", "violet")}
        {column("a-set", "check", "Guest list", "set", "On it, or not on it.", "green")}
      </div>
      <Reveal
        at={at("a-limit", "dictionary")}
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
        Searching a list gets slower as it grows. Finding a key in a <Mono tone="violet">dict</Mono> or a
        value in a <Mono tone="green">set</Mono> stays fast.
      </Reveal>
    </>
  );
};

const CELL = 250;
const GAP = 24;

/** The values of a list, drawn side by side. */
const Cells = ({
  values,
  at,
  lit,
  children,
}: {
  values: string[];
  at: number;
  lit: (i: number) => number;
  children?: ReactNode;
}) => (
  <div style={{ position: "relative", height: 150, width: values.length * (CELL + GAP) }}>
    {values.map((v, i) => (
      <Reveal
        key={i}
        at={at + i * 5}
        style={{ position: "absolute", left: i * (CELL + GAP), width: CELL, height: 150 }}
      >
        <div
          style={{
            position: "relative",
            height: "100%",
            borderRadius: 14,
            border: `2px solid ${color.line}`,
            background: color.panel,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: font.mono,
            fontSize: 56,
            color: color.text,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: -2,
              borderRadius: 14,
              border: `3px solid ${color.blue}`,
              background: `${color.blue}1c`,
              opacity: lit(i),
            }}
          />
          {v}
        </div>
      </Reveal>
    ))}
    {children}
  </div>
);

const useYears = () => {
  const { session } = useCues();
  return session("slices")[0]!
    .input.replace(/.*\[|\]/g, "")
    .split(", ");
};

export const Positions = () => {
  const { at, session } = useCues();
  const frame = useCurrentFrame();
  const years = useYears();
  const slice = at("p-slice", "one");
  const on = ramp(frame, slice, 16);
  const run = session("slices")[1]!;
  const left = (W - (4 * CELL + 3 * GAP)) / 2;
  const numbers = (when: (i: number) => number, text: (i: number) => string, tone: Tone) => (
    <div style={{ position: "relative", height: 60 }}>
      {years.map((_, i) => (
        <Reveal
          key={i}
          at={when(i)}
          y={8}
          style={{
            position: "absolute",
            left: i * (CELL + GAP),
            width: CELL,
            textAlign: "center",
            fontFamily: font.mono,
            fontSize: 40,
            color: toneColor[tone],
          }}
        >
          {text(i)}
        </Reveal>
      ))}
    </div>
  );
  return (
    <div style={{ position: "absolute", left, top: 60 }}>
      {numbers(
        (i) => at("p-zero", "positions") + 20 + i * 14,
        (i) => String(i),
        "blue",
      )}
      <Cells values={years} at={at("p-zero", "inside")} lit={(i) => (i === 1 || i === 2 ? on : 0)} />
      <div style={{ height: 16 }} />
      {numbers(
        (i) =>
          i === 3
            ? at("p-negative", "one")
            : i === 2
              ? at("p-negative", "two")
              : at("p-negative", "know") + (1 - i) * 8,
        (i) => String(i - 4),
        "violet",
      )}
      <Reveal
        at={slice}
        style={{ marginTop: 60, textAlign: "center", fontFamily: font.mono, fontSize: 50, color: color.text }}
      >
        {run.input}
        <Reveal at={at("p-slice", "get")} style={{ marginTop: 18, color: color.green }}>
          {run.output}
        </Reveal>
      </Reveal>
    </div>
  );
};

export const Loop = () => {
  const { at } = useCues();
  const frame = useCurrentFrame();
  const years = useYears();
  const stops = [
    at("lp-first", "year"),
    at("lp-first", "moves"),
    at("lp-first", "again", 2),
    at("lp-first", "again", 3),
  ];
  const left = (W - (4 * CELL + 3 * GAP)) / 2;
  const place = stops.slice(1).reduce((sum, t) => sum + ramp(frame, t, 14), 0);
  const over = ramp(frame, at("lp-end", "stops"), 14);
  const lit = (i: number) => {
    const next = stops[i + 1];
    return ramp(frame, stops[i]!, 10) * (1 - (next === undefined ? over : ramp(frame, next, 10)));
  };
  const body = stops.map((t) => ({ lines: [2], at: t + 12, tone: "violet" as const }));
  const head = stops.map((t) => ({ lines: [1], at: t }));
  const focus = [...head, ...body].sort((a, b) => a.at - b.at);
  return (
    <>
      <div style={{ position: "absolute", left, top: 100 }}>
        <Cells values={years} at={at("lp-start")} lit={lit}>
          <div
            style={{
              position: "absolute",
              top: -86,
              left: place * (CELL + GAP),
              width: CELL,
              display: "flex",
              justifyContent: "center",
              opacity: ramp(frame, at("lp-start", "year"), 14) * (1 - over),
            }}
          >
            <span
              style={{
                padding: "8px 26px",
                borderRadius: 10,
                background: color.violet,
                color: "#120C26",
                fontFamily: font.mono,
                fontWeight: 600,
                fontSize: 36,
              }}
            >
              year
            </span>
          </div>
        </Cells>
      </div>
      <Reveal at={at("lp-start", "loop")} style={{ position: "absolute", left, top: 330, width: 640 }}>
        <CodeBlock
          code={"for year in years:\n    print(year)"}
          filename="The loop"
          fontSize={38}
          focus={[{ lines: [], at: 0 }, ...focus, { lines: [], at: at("lp-end") }]}
        />
      </Reveal>
      <div
        style={{
          position: "absolute",
          left: left + 720,
          top: 330,
          fontFamily: font.mono,
          fontSize: 38,
          lineHeight: "56px",
          color: color.textSoft,
        }}
      >
        <Reveal at={stops[0]! - 10} style={{ fontFamily: font.sans, fontSize: 28 }}>
          Printed so far
        </Reveal>
        {years.map((y, i) => (
          <Reveal key={y} at={stops[i]! + 14} y={6}>
            {y}
          </Reveal>
        ))}
      </div>
    </>
  );
};

export const Shared = () => {
  const { at, end, session } = useCues();
  const steps = session("shared");
  const before = steps[0]!.input.replace("first = ", "");
  const change = at("sh-change", "add");
  const code = steps
    .slice(0, 3)
    .map((s) => s.input)
    .join("\n");
  return (
    <>
      <Reveal
        at={at("sh-start", "several")}
        until={at("sh-same") - 14}
        style={{ position: "absolute", top: 200, fontFamily: font.sans, fontSize: 48, color: color.text }}
      >
        Several names can refer to the same value
      </Reveal>
      <Reveal at={at("sh-same") - 6}>
        <CodeBlock
          code={code}
          fontSize={33}
          typing={[
            { from: 1, to: 1, at: at("sh-same"), duration: 36 },
            { from: 2, to: 2, at: at("sh-same", "second"), duration: 36 },
            { from: 3, to: 3, at: change, duration: 48 },
          ]}
          focus={[
            { lines: [], at: 0 },
            { lines: [1], at: at("sh-same") },
            { lines: [2], at: at("sh-same", "second") },
            { lines: [3], at: change },
          ]}
        />
      </Reveal>
      <div style={{ position: "absolute", top: 240 }}>
        <Diagram
          width={W}
          height={420}
          nodes={[
            {
              id: "first",
              x: 0,
              y: 10,
              w: 420,
              h: 150,
              title: "first",
              detail: "A name",
              tone: "violet",
              at: at("sh-same"),
              active: [[at("sh-change", "look"), at("sh-change", "look") + 80]],
            },
            {
              id: "second",
              x: 0,
              y: 220,
              w: 420,
              h: 150,
              title: "second",
              detail: "A name",
              tone: "violet",
              at: at("sh-same", "ties"),
              active: [[change, change + 80]],
            },
            {
              id: "old",
              x: 980,
              y: 90,
              w: 700,
              h: 200,
              title: before,
              detail: "One list",
              tone: "blue",
              at: at("sh-same", "list"),
              until: change + 48,
            },
            {
              id: "list",
              x: 980,
              y: 90,
              w: 700,
              h: 200,
              title: steps[3]!.output,
              detail: "Still one list",
              tone: "blue",
              at: change + 54,
              active: [[change + 54, end("sh-change")]],
            },
          ]}
          edges={[
            { from: "first", to: "old", at: at("sh-same", "list"), tone: "violet" },
            { from: "second", to: "old", at: at("sh-same", "ties"), tone: "violet" },
          ]}
        />
      </div>
    </>
  );
};

export const Lists = () => {
  const { at } = useCues();
  const steps = useSessionSteps("lists", [
    { at: at("li-make", "Square") },
    { at: at("li-index", "Zero") - 10 },
    { at: at("li-index", "minus") - 10 },
    { at: at("li-append") },
    { at: at("li-append", "len") - 10 },
  ]);
  return (
    <div style={{ display: "flex", gap: 50 }}>
      <Terminal height={H - 94} fontSize={34} style={{ width: 1080 }} steps={steps} />
      <div style={{ flex: 1, paddingTop: 30, display: "flex", flexDirection: "column", gap: 40 }}>
        <Definition at={at("li-make", "Square")} term={<Mono>[ ]</Mono>}>
          Make a list
        </Definition>
        <Definition at={at("li-index")} term={<Mono>topics[0]</Mono>}>
          Pick a value by position
        </Definition>
        <Definition at={at("li-append")} term={<Mono>append</Mono>}>
          Add to the end, in place
        </Definition>
        <Definition at={at("li-append", "len")} term={<Mono>len</Mono>}>
          How many values
        </Definition>
      </div>
    </div>
  );
};

export const Dicts = () => {
  const { at } = useCues();
  const steps = useSessionSteps("dicts", [
    { at: at("di-make") },
    { at: at("di-read", "read") },
    { at: at("di-read", "assign") - 14 },
    { at: at("di-read", "exists") },
    { at: at("di-get", "get") },
  ]);
  return (
    <div style={{ display: "flex", gap: 50 }}>
      <Terminal height={H - 94} fontSize={32} style={{ width: 1080 }} steps={steps} />
      <div style={{ flex: 1, paddingTop: 30, display: "flex", flexDirection: "column", gap: 44 }}>
        <Definition at={at("di-make")} term={<Mono tone="violet">{"{key: value}"}</Mono>} tone="violet">
          Make a dictionary
        </Definition>
        <Definition at={at("di-read")} term={<Mono tone="violet">paper["year"]</Mono>} tone="violet">
          Read or set a value by key
        </Definition>
        <Definition at={at("di-get", "fallback")} term={<Mono tone="violet">get</Mono>} tone="violet">
          Read it, with a fallback
        </Definition>
      </div>
    </div>
  );
};

export const Others = () => {
  const { at } = useCues();
  const steps = useSessionSteps("others", [
    { at: at("ot-tuple") },
    { at: at("ot-tuple", "unpack") },
    { at: at("ot-tuple", "Now") - 10 },
    { at: at("ot-set") },
    { at: at("ot-set", "put") },
    { at: at("ot-set", "in", 2) - 6 },
  ]);
  return (
    <div style={{ display: "flex", gap: 50 }}>
      <Terminal height={H - 94} fontSize={33} style={{ width: 1080 }} steps={steps} />
      <div style={{ flex: 1, paddingTop: 30, display: "flex", flexDirection: "column", gap: 44 }}>
        <Definition at={at("ot-tuple", "unpack")} term="Unpacking" tone="amber">
          Each part gets its own name
        </Definition>
        <Definition at={at("ot-set", "duplicates")} term={<Mono tone="green">set</Mono>} tone="green">
          Duplicates disappear
        </Definition>
        <Definition at={at("ot-set", "asks")} term={<Mono tone="green">in</Mono>} tone="green">
          Is it there? True or False
        </Definition>
      </div>
    </div>
  );
};

export const Library = () => {
  const { at, end, file } = useCues();
  return (
    <CodeBlock
      code={file("library.py")}
      filename="library.py"
      fontSize={28}
      style={{ height: H }}
      typing={[
        {
          from: 1,
          to: 6,
          at: at("code-data", "library"),
          duration: end("code-data") - at("code-data", "library") - 60,
        },
        {
          from: 7,
          to: 11,
          at: at("code-loop", "start"),
          duration: end("code-loop") - at("code-loop", "start"),
        },
        { from: 12, to: 12, at: at("code-print"), duration: 80 },
      ]}
    />
  );
};

export const LineByLine = () => {
  const notes: LineNote[] = [
    {
      beat: "l1",
      lines: [1, 5],
      title: "A list, over several lines",
      body: (
        <>
          Everything between <Mono>[</Mono> and <Mono>]</Mono> belongs together.
        </>
      ),
    },
    {
      beat: "l2",
      lines: [2, 3, 4],
      title: "Three dictionaries",
      body: (
        <>
          Same keys in each: <Mono>"title"</Mono> and <Mono>"year"</Mono>.
        </>
      ),
      tone: "violet",
    },
    { beat: "l7", lines: [7], title: "An empty list", body: <>We add to it inside the loop.</> },
    {
      beat: "l8",
      lines: [8],
      title: "The loop",
      body: (
        <>
          <Mono>paper</Mono> refers to the next dictionary each time.
        </>
      ),
      tone: "violet",
    },
    {
      beat: "l9",
      lines: [9],
      title: "The condition",
      body: (
        <>
          <Mono>{">="}</Mono> means greater than or equal to.
        </>
      ),
    },
    {
      beat: "l10",
      lines: [10],
      title: "Two levels deep",
      body: (
        <>
          Inside the <Mono>if</Mono>, inside the <Mono>for</Mono>: eight spaces.
        </>
      ),
    },
    { beat: "l12", lines: [12], title: "After the loop", body: <>No indent, so it runs once.</> },
  ];
  return <Walkthrough filename="library.py" notes={notes} fontSize={26} />;
};

export const RunIt = () => {
  const { at, session } = useCues();
  return (
    <>
      <Terminal
        height={260}
        fontSize={33}
        steps={[{ run: session("run")[0]!, typeAt: at("t-run"), outputAt: at("t-out") }]}
      />
      <Reveal at={at("t-run", "guess")} style={{ marginTop: 40, display: "flex", gap: 28 }}>
        {[
          ["Attention Is All You Need", "2017"],
          ["Deep Residual Learning", "2015"],
          ["Adam", "2014"],
        ].map(([title, year], i) => (
          <Outcome
            key={title}
            title={title!}
            year={year!}
            kept={i < 2}
            at={at("t-out", i < 2 ? "Two" : "Adam")}
          />
        ))}
      </Reveal>
    </>
  );
};

const Outcome = ({ title, year, kept, at }: { title: string; year: string; kept: boolean; at: number }) => {
  const shown = ramp(useCurrentFrame(), at);
  const tone = kept ? color.green : color.red;
  return (
    <div
      style={{
        position: "relative",
        flex: 1,
        height: 210,
        padding: "30px 32px",
        borderRadius: 14,
        border: `2px solid ${color.line}`,
        background: color.panel,
        fontFamily: font.sans,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: -2,
          borderRadius: 14,
          border: `2px solid ${tone}`,
          opacity: shown,
        }}
      />
      <div style={{ fontSize: 32, fontWeight: 600, color: color.text }}>{title}</div>
      <div style={{ marginTop: 10, fontFamily: font.mono, fontSize: 34, color: color.textSoft }}>{year}</div>
      <div style={{ marginTop: 16, fontSize: 30, color: tone, opacity: shown }}>
        {kept ? "Kept" : "Skipped"}
      </div>
    </div>
  );
};

export const MistakeIndex = () => {
  const { at } = useCues();
  return (
    <Mistake
      file="index_error.py"
      from={1}
      to={2}
      bad={2}
      sessionName="index-error"
      codeAt={6}
      runAt={at("m1-error") - 40}
      fix={{ at: at("m1-error", "minus"), code: "print(years[-1])" }}
    />
  );
};

export const MistakeCopy = () => {
  const { at } = useCues();
  return (
    <Mistake
      file="shared_list.py"
      from={1}
      to={4}
      bad={2}
      sessionName="shared-list"
      codeAt={6}
      runAt={at("m2-error") - 40}
      fix={{ at: at("m2-error", "backup", 2), code: "backup = topics.copy()" }}
    />
  );
};

export const MistakeKey = () => {
  const { at } = useCues();
  return (
    <Mistake
      file="missing_key.py"
      from={1}
      to={2}
      bad={2}
      sessionName="missing-key"
      codeAt={6}
      runAt={at("m3-error") - 40}
      fix={{
        at: at("m3-error", "get"),
        code: 'print(paper.get("year", "unknown"))',
        label: "If a missing value is normal",
      }}
    />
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
            at: at("e-start", "list"),
            text: (
              <>
                Make a list of three papers, each a dictionary with <Mono>"title"</Mono> and{" "}
                <Mono>"pages"</Mono>
              </>
            ),
          },
          {
            at: at("e-tasks"),
            text: (
              <>
                Start with <Mono>total = 0</Mono>
              </>
            ),
          },
          { at: at("e-tasks", "Loop"), text: <>Loop over the papers and add up the pages</> },
          { at: at("e-tasks", "After"), text: <>Print the total once, after the loop</> },
        ]}
      />
      <PausePrompt at={at("e-pause")} />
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
        code={file("total_pages.py")}
        filename="total_pages.py"
        fontSize={27}
        style={{ width: 1000 }}
        focus={[
          { lines: [], at: 0 },
          { lines: [9], at: at("s-code", "Line"), tone: "violet" },
          { lines: [], at: typeAt },
          { lines: [11], at: at("s-run", "indented"), tone: "amber" },
        ]}
      />
      <Terminal
        height={48 + 11 * 44}
        fontSize={24}
        style={{ width: 650 }}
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
          { at: at("sum-1", "Lists"), text: "Lists: many things in order. Tuples: small, fixed groups" },
          { at: at("sum-2"), text: "Dictionaries look up by name. Sets keep each value once" },
          { at: at("sum-3"), text: "Positions start at zero. The end of a slice is not included" },
          { at: at("sum-4"), text: "A second name is not a copy" },
        ]}
      />
      <NextUp at={at("sum-next")} title="Functions" />
    </div>
  );
};
