import type { ReactNode } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  CodeBlock,
  Definition,
  Diagram,
  Mistake,
  Mono,
  Points,
  Reveal,
  Terminal,
  typedBy,
  Walkthrough,
  type LineNote,
} from "../../components";
import { ramp, useCues, useRamp } from "../../lib/scene";
import { color, font, STAGE, toneColor, type Tone } from "../../theme/tokens";

const W = STAGE.width;
const H = STAGE.height;

/** Text with its outer spaces made visible. */
const Raw = ({ text }: { text: string }) => {
  const core = text.trim();
  const [before, after] = text.split(core);
  const dots = (s = "") => <span style={{ color: color.amber }}>{"·".repeat(s.length)}</span>;
  return (
    <span style={{ whiteSpace: "pre" }}>
      "{dots(before)}
      {core}
      {dots(after)}"
    </span>
  );
};

export const Intro = () => {
  const { at, file, session } = useCues();
  const raw = /raw_title = "(.*)"/.exec(file("clean_title.py"))![1]!;
  const clean = session("run")[0]!.output.split("\n")[0]!;
  return (
    <AbsoluteFill style={{ fontFamily: font.sans }}>
      <Reveal at={6} duration={30} style={{ position: "absolute", left: 120, top: 130 }}>
        <div style={{ fontSize: 34, color: color.blue, fontWeight: 500 }}>Phase 1, episode 2</div>
        <div
          style={{
            marginTop: 14,
            fontSize: 96,
            fontWeight: 600,
            letterSpacing: "-0.035em",
            color: color.text,
          }}
        >
          Values, types and text
        </div>
      </Reveal>
      <Reveal at={at("intro-mess", "title")} style={{ position: "absolute", left: 120, top: 440 }}>
        <div style={{ fontSize: 30, color: color.textSoft }}>How it arrives</div>
        <div style={{ marginTop: 14, fontFamily: font.mono, fontSize: 50, color: color.text }}>
          <Raw text={raw} />
        </div>
      </Reveal>
      <Reveal at={at("intro-goal", "clean")} style={{ position: "absolute", left: 120, top: 640 }}>
        <div style={{ fontSize: 30, color: color.textSoft }}>What we want</div>
        <div style={{ marginTop: 14, fontFamily: font.mono, fontSize: 50, color: color.green }}>{clean}</div>
      </Reveal>
    </AbsoluteFill>
  );
};

const TypeCard = ({
  at,
  name,
  example,
  meaning,
  tone,
  style,
}: {
  at: number;
  name: string;
  example: string;
  meaning: string;
  tone: Tone;
  style?: React.CSSProperties;
}) => (
  <Reveal
    at={at}
    style={{
      padding: "20px 34px",
      borderRadius: 14,
      background: color.panel,
      border: `1.5px solid ${color.line}`,
      ...style,
    }}
  >
    <div style={{ fontFamily: font.mono, fontSize: 40, fontWeight: 600, color: toneColor[tone] }}>{name}</div>
    <div style={{ marginTop: 10, fontFamily: font.mono, fontSize: 34, color: color.text, whiteSpace: "pre" }}>
      {example}
    </div>
    <div style={{ marginTop: 6, fontFamily: font.sans, fontSize: 29, color: color.textSoft }}>{meaning}</div>
  </Reveal>
);

export const Concept = () => {
  const { at } = useCues();
  const four = at("c-four");
  const row = (when: number, expression: string, verdict: string, tone: Tone) => (
    <Reveal at={when} style={{ display: "flex", alignItems: "baseline", gap: 60, marginBottom: 60 }}>
      <span style={{ fontFamily: font.mono, fontSize: 48, color: color.text, width: 900 }}>{expression}</span>
      <span style={{ fontFamily: font.sans, fontSize: 40, color: toneColor[tone] }}>{verdict}</span>
    </Reveal>
  );
  return (
    <>
      <Reveal at={0} until={four - 10} y={0} style={{ position: "absolute", top: 170 }}>
        {row(at("c-type", "number"), "6000 / 2", "Works", "green")}
        {row(at("c-type", "title"), '"Attention Is All You Need" / 2', "Makes no sense", "red")}
      </Reveal>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
          alignContent: "start",
        }}
      >
        <TypeCard at={at("c-four", "int")} name="int" example="2017" meaning="A whole number" tone="blue" />
        <TypeCard
          at={at("c-four", "float")}
          name="float"
          example="30.0"
          meaning="A number with a decimal point"
          tone="blue"
        />
        <TypeCard
          at={at("c-four", "str")}
          name="str"
          example={'"Attention Is All You Need"'}
          meaning="Text"
          tone="green"
        />
        <TypeCard
          at={at("c-four", "bool")}
          name="bool"
          example="True   False"
          meaning="Yes or no"
          tone="amber"
        />
        <TypeCard
          at={at("c-none", "None")}
          name="None"
          example="citations = None"
          meaning="There is no value here. Not the same as zero."
          tone="violet"
          style={{ gridColumn: "span 2" }}
        />
      </div>
    </>
  );
};

export const Why = () => {
  const { at, end } = useCues();
  const same = at("w-same");
  const arrive = at("w-outside", "arrives");
  const source = (id: string, y: number, icon: "person" | "file" | "cloud", title: string, word: string) => ({
    id,
    x: 0,
    y,
    w: 520,
    h: 170,
    icon,
    title,
    at: at("w-outside", word),
  });
  const tiles = (chars: string[], tone: Tone, from: number): ReactNode => (
    <div style={{ display: "flex", gap: 12 }}>
      {chars.map((c, i) => (
        <Reveal
          key={i}
          at={from + i * 4}
          style={{
            width: chars.length > 1 ? 96 : 420,
            height: 120,
            borderRadius: 12,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: `2px solid ${toneColor[tone]}`,
            background: color.panel,
            fontFamily: font.mono,
            fontSize: 60,
            color: color.text,
          }}
        >
          {c}
        </Reveal>
      ))}
    </div>
  );
  const column = (
    label: string,
    body: ReactNode,
    sum: string,
    result: string,
    tone: Tone,
    when: number,
    resultAt: number,
  ) => (
    <Reveal at={when} style={{ flex: 1, fontFamily: font.sans }}>
      <div style={{ fontSize: 34, color: color.textSoft, marginBottom: 24 }}>{label}</div>
      {body}
      <Reveal at={resultAt} style={{ marginTop: 40 }}>
        <div style={{ fontFamily: font.mono, fontSize: 40, color: color.text }}>{sum}</div>
        <div style={{ marginTop: 12, fontFamily: font.mono, fontSize: 40, color: toneColor[tone] }}>
          {result}
        </div>
      </Reveal>
    </Reveal>
  );
  return (
    <>
      <Reveal at={0} until={same - 10} y={0} style={{ position: "absolute", top: 20 }}>
        <Diagram
          width={W}
          height={620}
          nodes={[
            source("person", 0, "person", "What a person types", "types"),
            source("file", 225, "file", "What a file contains", "file"),
            source("web", 450, "cloud", "What a website sends", "website"),
            {
              id: "text",
              x: 980,
              y: 200,
              w: 700,
              h: 220,
              icon: "speech",
              title: "Text",
              detail: "At first, it is all characters",
              tone: "green",
              at: arrive,
              active: [[at("w-outside", "characters"), same]],
            },
          ]}
          edges={(["person", "file", "web"] as const).map((from, i) => ({
            from,
            to: "text",
            at: at("w-outside", ["types", "file", "website"][i]) + 6,
            flow: [at("w-outside", "website"), end("w-outside")] as [number, number],
          }))}
        />
      </Reveal>
      <div style={{ position: "absolute", top: 30, left: 0, right: 0, display: "flex", gap: 100 }}>
        {column(
          "With quotes: four characters",
          tiles(["2", "0", "1", "7"], "green", at("w-same", "four")),
          '"2017" + 1',
          "TypeError",
          "red",
          same,
          at("w-same", "error"),
        )}
        {column(
          "Without quotes: one number",
          tiles(["2017"], "blue", at("w-same", "number")),
          "2017 + 1",
          "2018",
          "green",
          same,
          at("w-same", "next"),
        )}
      </div>
      <Reveal
        at={at("w-strict", "refuses")}
        style={{
          position: "absolute",
          top: 520,
          left: 0,
          right: 0,
          paddingTop: 32,
          borderTop: `1px solid ${color.line}`,
          fontFamily: font.sans,
          fontSize: 38,
          color: color.text,
        }}
      >
        Python won't guess. You say what you mean with a{" "}
        <span style={{ color: color.violet }}>conversion</span>.
      </Reveal>
    </>
  );
};

const Suitcase = ({
  x,
  label,
  kind,
  tone,
  shown,
}: {
  x: number;
  label: string;
  kind: string;
  tone: Tone;
  shown: number;
}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: 270,
      width: 440,
      opacity: shown,
      transform: `translateY(${(1 - shown) * 20}px)`,
    }}
  >
    <div
      style={{
        margin: "0 auto",
        width: 130,
        height: 46,
        border: `5px solid ${toneColor[tone]}`,
        borderBottom: 0,
        borderRadius: "18px 18px 0 0",
      }}
    />
    <div
      style={{
        height: 230,
        borderRadius: 24,
        border: `3px solid ${toneColor[tone]}`,
        background: color.panel,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div style={{ fontFamily: font.mono, fontSize: 64, color: color.text }}>{label}</div>
      <div style={{ marginTop: 14, fontFamily: font.sans, fontSize: 30, color: toneColor[tone] }}>{kind}</div>
    </div>
  </div>
);

const Tag = ({
  x,
  y,
  name,
  anchorX,
  opacity,
}: {
  x: number;
  y: number;
  name: string;
  anchorX: number;
  opacity: number;
}) => (
  <div style={{ position: "absolute", inset: 0, opacity }}>
    <svg width={W} height={H} style={{ position: "absolute", overflow: "visible" }}>
      <path
        d={`M${x + 24} ${y + 42} C${x - 30} ${y + 130} ${anchorX - 60} 210 ${anchorX} 272`}
        fill="none"
        stroke={color.textSoft}
        strokeWidth={3}
      />
    </svg>
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        height: 84,
        padding: "0 34px 0 52px",
        display: "flex",
        alignItems: "center",
        borderRadius: "42px 12px 12px 42px",
        background: color.violet,
        fontFamily: font.mono,
        fontSize: 40,
        fontWeight: 600,
        color: "#120C26",
      }}
    >
      <span
        style={{
          position: "absolute",
          left: 17,
          width: 16,
          height: 16,
          borderRadius: 8,
          background: color.bg,
        }}
      />
      {name}
    </div>
  </div>
);

export const Analogy = () => {
  const { at } = useCues();
  const frame = useCurrentFrame();
  const label = at("a-label", "luggage");
  const move = ramp(frame, at("a-move", "tie"), 40);
  const shift = move * 840;
  return (
    <>
      <Reveal
        at={at("a-box", "box")}
        until={at("a-label") - 6}
        style={{
          position: "absolute",
          left: 540,
          top: 90,
          width: 600,
          textAlign: "center",
          fontFamily: font.sans,
        }}
      >
        <div style={{ fontFamily: font.mono, fontSize: 42, color: color.textSoft, marginBottom: 20 }}>
          year
        </div>
        <div
          style={{
            height: 300,
            border: `4px solid ${color.amber}`,
            borderTopWidth: 0,
            borderRadius: "0 0 18px 18px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: font.mono,
            fontSize: 84,
            color: color.text,
          }}
        >
          2017
        </div>
        <Reveal at={at("a-box", "shape")} style={{ marginTop: 28, fontSize: 34, color: color.amber }}>
          Only numbers fit
        </Reveal>
      </Reveal>
      <Suitcase x={200} label="2017" kind="int" tone="blue" shown={ramp(frame, at("a-label", "suitcase"))} />
      <Suitcase
        x={1040}
        label={'"2017"'}
        kind="str"
        tone="green"
        shown={ramp(frame, at("a-move", "different") - 12)}
      />
      <Tag
        name="year"
        x={330 + shift}
        y={60 - Math.sin(move * Math.PI) * 40}
        anchorX={420 + shift}
        opacity={ramp(frame, label)}
      />
      <Tag name="published" x={1410} y={60} anchorX={1310} opacity={ramp(frame, at("a-limit", "several"))} />
      <Reveal
        at={at("a-move", "belongs")}
        style={{
          position: "absolute",
          top: 600,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: font.sans,
          fontSize: 38,
          color: color.text,
        }}
      >
        The type belongs to the value, not to the name
      </Reveal>
    </>
  );
};

export const Architecture = () => {
  const { at, end, session } = useCues();
  const [first, , second] = session("types");
  const swap = at("v-second", "moves");
  const last = end("v-proof");
  return (
    <>
      <CodeBlock
        code={`${first!.input}\n${second!.input}`}
        fontSize={36}
        typing={[
          { from: 1, to: 1, at: at("v-first", "year"), duration: 45 },
          { from: 2, to: 2, at: at("v-second", "assign"), duration: 50 },
        ]}
        focus={[
          { lines: [1], at: 0 },
          { lines: [2], at: at("v-second", "assign") },
        ]}
      />
      <div style={{ position: "absolute", top: 205 }}>
        <Diagram
          width={W}
          height={460}
          nodes={[
            {
              id: "name",
              x: 0,
              y: 120,
              w: 420,
              h: 180,
              title: "year",
              detail: "A name",
              tone: "violet",
              at: at("v-first", "ties"),
              active: [[swap, end("v-second")]],
            },
            {
              id: "int",
              x: 980,
              y: 0,
              w: 700,
              h: 190,
              title: "2017",
              detail: "Type: int",
              at: at("v-first", "creates"),
              until: at("v-proof", "remove") + 10,
              active: [[at("v-first", "creates"), end("v-first")]],
            },
            {
              id: "str",
              x: 980,
              y: 240,
              w: 700,
              h: 190,
              title: '"2017"',
              detail: "Type: str",
              tone: "green",
              at: at("v-second", "creates"),
              active: [
                [at("v-second", "creates"), end("v-second")],
                [at("v-dynamic", "values"), last],
              ],
            },
          ]}
          edges={[
            { from: "name", to: "int", at: at("v-first", "ties"), until: swap, tone: "violet" },
            { from: "name", to: "str", at: swap + 6, tone: "violet" },
          ]}
        />
      </div>
    </>
  );
};

/** Types recorded steps one after another, none earlier than its cue. */
const useSteps = (name: string, cues: { at: number; outputAt?: number }[]) => {
  const { session } = useCues();
  let free = 0;
  return session(name).map((run, i) => {
    const cue = cues[i]!;
    const typeAt = Math.max(cue.at, free);
    const outputAt = Math.max(typedBy({ run, typeAt }), cue.outputAt ?? 0);
    free = outputAt + 8;
    return { run, typeAt, outputAt };
  });
};

export const SeeTypes = () => {
  const { at } = useCues();
  const steps = useSteps("types", [
    { at: at("st-int", "set") },
    { at: at("st-int", "ask"), outputAt: at("st-int", "answer") },
    { at: at("st-str", "set") },
    { at: at("st-str", "ask"), outputAt: at("st-str", "answer") },
  ]);
  return (
    <div style={{ display: "flex", gap: 60 }}>
      <Terminal height={H - 114} fontSize={40} style={{ width: 1000 }} steps={steps} />
      <div style={{ flex: 1, paddingTop: 90 }}>
        <Definition at={at("st-int", "answer")} term={<Mono>int</Mono>}>
          The name year refers to a number.
        </Definition>
        <Definition
          at={at("st-str", "answer")}
          term={<Mono tone="green">str</Mono>}
          tone="green"
          style={{ marginTop: 60 }}
        >
          The same name now refers to text.
        </Definition>
      </div>
    </div>
  );
};

export const TextTools = () => {
  const { at } = useCues();
  const steps = useSteps("text", [
    { at: at("tt-strip") - 10 },
    { at: at("tt-strip", "lower") },
    { at: at("tt-title") },
    { at: at("tt-replace", "replace") },
  ]);
  const part = (text: string, label: string, word: string, tone: Tone) => (
    <Reveal at={at("tt-method", word, word === "value" ? 2 : 1)} style={{ textAlign: "center" }}>
      <div style={{ fontFamily: font.mono, fontSize: 58, color: toneColor[tone], whiteSpace: "pre" }}>
        {text}
      </div>
      <div style={{ marginTop: 10, fontFamily: font.sans, fontSize: 27, color: color.textSoft }}>{label}</div>
    </Reveal>
  );
  return (
    <>
      <div style={{ display: "flex", gap: 14, height: 150 }}>
        {part('"text"', "value", "value", "green")}
        {part(".", "dot", "dot", "neutral")}
        {part("strip", "method name", "name", "blue")}
        {part("()", "run it", "parentheses", "violet")}
      </div>
      <Reveal at={at("tt-strip") - 24}>
        <Terminal height={430} fontSize={30} steps={steps} />
      </Reveal>
      <Reveal
        at={at("tt-replace", "new")}
        style={{
          position: "absolute",
          right: 0,
          top: 30,
          width: 760,
          fontFamily: font.sans,
          fontSize: 34,
          lineHeight: 1.4,
          color: color.text,
        }}
      >
        Every method gives back a <span style={{ color: color.violet }}>new</span> string. The original stays
        as it was.
      </Reveal>
    </>
  );
};

export const Convert = () => {
  const { at } = useCues();
  const steps = useSteps("convert", [
    { at: at("cv-int", "turns") },
    { at: at("cv-str") },
    { at: at("cv-str", "float") - 12 },
    { at: at("cv-fail") - 6, outputAt: at("cv-fail", "raises") },
  ]);
  return (
    <div style={{ display: "flex", gap: 50 }}>
      <Terminal height={H - 74} fontSize={27} style={{ width: 1080 }} steps={steps} />
      <div style={{ flex: 1, paddingTop: 30, display: "flex", flexDirection: "column", gap: 34 }}>
        <Definition at={at("cv-int", "whole")} term={<Mono>int( )</Mono>}>
          Text to a whole number
        </Definition>
        <Definition at={at("cv-str", "text")} term={<Mono tone="green">str( )</Mono>}>
          Anything to text
        </Definition>
        <Definition at={at("cv-str", "float")} term={<Mono>float( )</Mono>}>
          Text to a decimal number
        </Definition>
        <Definition at={at("cv-fail", "ValueError")} term="ValueError" tone="red">
          Right type, impossible value
        </Definition>
      </div>
    </div>
  );
};

export const CleanUp = () => {
  const { at, end, file } = useCues();
  return (
    <CodeBlock
      code={file("clean_title.py")}
      filename="clean_title.py"
      fontSize={33}
      style={{ height: H }}
      typing={[
        { from: 1, to: 4, at: at("code-raw", "raw"), duration: end("code-raw") - at("code-raw", "raw") },
        { from: 5, to: 7, at: at("code-clean"), duration: 120 },
        { from: 8, to: 9, at: at("code-print"), duration: 70 },
        { from: 10, to: 11, at: at("code-print", "if"), duration: 85 },
      ]}
    />
  );
};

export const LineByLine = () => {
  const notes: LineNote[] = [
    { beat: "l1", lines: [1], title: "Raw text", body: <>Spaces inside the quotes are part of the value.</> },
    {
      beat: "l2",
      lines: [2],
      title: "Still text",
      body: (
        <>
          <Mono>"2017"</Mono> is a string, as it would arrive from a form or a file.
        </>
      ),
    },
    {
      beat: "l3",
      lines: [3],
      title: "No value",
      body: (
        <>
          <Mono>None</Mono> says that we don't know the number.
        </>
      ),
      tone: "violet",
    },
    {
      beat: "l5",
      lines: [5],
      title: "Two methods",
      body: (
        <>
          Left to right: <Mono>strip</Mono> first, then <Mono>title</Mono> on its result.
        </>
      ),
    },
    {
      beat: "l6",
      lines: [6],
      title: "Convert first",
      body: (
        <>
          <Mono>int(year)</Mono> gives a number. <Mono>year</Mono> itself is still text.
        </>
      ),
    },
    {
      beat: "l8",
      lines: [8],
      title: "f-string",
      body: (
        <>
          <Mono>f"…"</Mono> fills in whatever is inside <Mono>{"{}"}</Mono>.
        </>
      ),
      tone: "violet",
    },
    {
      beat: "l10",
      lines: [10],
      title: "Is it None?",
      body: (
        <>
          Use <Mono>is None</Mono>, not <Mono>== None</Mono>.
        </>
      ),
    },
    { beat: "l11", lines: [11], title: "Inside the if", body: <>Runs only when the answer is yes.</> },
  ];
  return <Walkthrough filename="clean_title.py" notes={notes} />;
};

export const RunIt = () => {
  const { at, session } = useCues();
  return (
    <Terminal
      height={H - 114}
      fontSize={36}
      steps={[{ run: session("run")[0]!, typeAt: at("t-run", "terminal"), outputAt: at("t-out") }]}
    />
  );
};

export const Truth = () => {
  const { at } = useCues();
  const steps = useSteps("truth", [
    { at: at("tr-false") - 8, outputAt: at("tr-false", "false") },
    { at: at("tr-false", "zero") - 20 },
    { at: at("tr-false", "None") - 20 },
    { at: at("tr-true", "one") - 10, outputAt: at("tr-true", "text") },
  ]);
  return (
    <div style={{ display: "flex", gap: 60 }}>
      <Terminal height={H - 114} fontSize={38} style={{ width: 900 }} steps={steps} />
      <div style={{ flex: 1, paddingTop: 50 }}>
        <Definition at={at("tr-rule", "truthiness")} term="Truthiness" tone="violet">
          Whether a value counts as true in an if
        </Definition>
        <Definition at={at("tr-false", "Empty")} term="Counts as false" tone="red" style={{ marginTop: 44 }}>
          Empty text, zero and None
        </Definition>
        <Definition at={at("tr-true")} term="Counts as true" tone="green" style={{ marginTop: 44 }}>
          Almost everything else, even <Mono tone="green">"0"</Mono>
        </Definition>
      </div>
    </div>
  );
};

export const MistakeJoin = () => {
  const { at } = useCues();
  return (
    <Mistake
      file="join_error.py"
      from={1}
      to={2}
      bad={2}
      sessionName="join-error"
      codeAt={6}
      runAt={at("m1-code", "mix") - 20}
    />
  );
};

export const MistakeStrip = () => {
  const { at } = useCues();
  return (
    <Mistake
      file="lost_strip.py"
      from={1}
      to={3}
      bad={2}
      sessionName="lost-strip"
      codeAt={6}
      runAt={at("m2-code", "error") - 40}
    />
  );
};

export const MistakeZero = () => {
  const { at } = useCues();
  return (
    <Mistake
      file="zero_citations.py"
      from={1}
      to={6}
      bad={3}
      sessionName="zero"
      codeAt={6}
      runAt={at("m3-error") - 40}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  const pause = useRamp(at("e-pause"));
  return (
    <div style={{ paddingTop: 20 }}>
      <Points
        size={42}
        gap={34}
        items={[
          {
            at: at("e-start", "author"),
            text: (
              <>
                Start with <Mono>raw_author = "&nbsp;&nbsp;VASWANI, ashish "</Mono> and{" "}
                <Mono>pages = "15"</Mono>
              </>
            ),
          },
          { at: at("e-tasks"), text: <>Clean the name</> },
          { at: at("e-tasks", "Convert"), text: <>Convert the page count to a number</> },
          {
            at: at("e-tasks", "multiply"),
            text: (
              <>
                Multiply it by <Mono>2</Mono> minutes per page
              </>
            ),
          },
          { at: at("e-tasks", "print"), text: <>Print one sentence with an f-string</> },
        ]}
      />
      <div style={{ marginTop: 60, display: "flex", alignItems: "center", gap: 26, opacity: pause }}>
        <div style={{ display: "flex", gap: 12 }}>
          {[0, 1].map((i) => (
            <div key={i} style={{ width: 16, height: 54, borderRadius: 4, background: color.violet }} />
          ))}
        </div>
        <span style={{ fontFamily: font.sans, fontSize: 40, color: color.text }}>
          Pause the video and try it
        </span>
      </div>
    </div>
  );
};

export const Solution = () => {
  const { at, file, session } = useCues();
  const run = session("solution")[0]!;
  const typeAt = at("s-run") - 60;
  return (
    <>
      <CodeBlock
        code={file("clean_author.py")}
        filename="clean_author.py"
        fontSize={29}
        focus={[
          { lines: [], at: 0 },
          { lines: [5], at: at("s-code", "Line") },
          { lines: [6], at: at("s-code", "Line", 2) },
          { lines: [], at: typeAt },
          { lines: [6], at: at("s-run", "skipped"), tone: "amber" },
        ]}
      />
      <Terminal
        height={120}
        fontSize={26}
        style={{ marginTop: 20 }}
        steps={[{ run, typeAt, outputAt: Math.max(typedBy({ run, typeAt }), at("s-run")) }]}
      />
    </>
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
          { at: at("sum-1", "type"), text: "The type belongs to the value. A name is a label you can move" },
          { at: at("sum-2"), text: "Data from outside is text. Convert it before you calculate" },
          { at: at("sum-3"), text: "String methods return new text. Keep the result" },
          {
            at: at("sum-4"),
            text: (
              <>
                Check for missing values with <Mono>is None</Mono>
              </>
            ),
          },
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
        Next: <span style={{ color: color.text }}>Lists, tuples, dictionaries and sets</span>
      </Reveal>
    </div>
  );
};
