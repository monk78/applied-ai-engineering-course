import { AbsoluteFill } from "remotion";
import {
  Browser,
  Cards,
  Demo,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
  Layer,
  Mono,
  Recap,
  Reveal,
  Terminals,
  Walkthrough,
} from "../../components";
import { useCues } from "../../lib/scene";
import { color, font, STAGE, toneColor, type Tone } from "../../theme/tokens";

const W = STAGE.width;
const MAIN = "src/research_assistant/main.py";
const SECOND = "src/research_assistant/second.py";
const THIRD = "src/research_assistant/third.py";

const Address = ({
  parts,
  size = 46,
}: {
  size?: number;
  parts: { text: string; tone?: Tone; note?: string; at: number }[];
}) => (
  <div style={{ display: "flex", alignItems: "flex-start", fontFamily: font.mono, fontSize: size }}>
    {parts.map((part) => (
      <div key={part.text}>
        <span style={{ color: part.tone ? toneColor[part.tone] : color.textSoft }}>{part.text}</span>
        {part.note && (
          <Reveal
            at={part.at}
            style={{
              marginTop: 14,
              paddingTop: 14,
              borderTop: `4px solid ${toneColor[part.tone ?? "blue"]}`,
              fontFamily: font.sans,
              fontSize: 32,
              color: toneColor[part.tone ?? "blue"],
            }}
          >
            {part.note}
          </Reveal>
        )}
      </div>
    ))}
  </div>
);

export const Intro = () => {
  const { at } = useCues();
  const wishes = [
    {
      at: at("intro-goal", "number"),
      text: "Paper number three, please",
      path: "/papers/3",
      tone: "blue" as Tone,
    },
    {
      at: at("intro-goal", "newest"),
      text: "The newest, but only five",
      path: "/papers?since=2018&limit=5",
      tone: "green" as Tone,
    },
  ];
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 2, episode 3" title="Path and query parameters" />
      <div
        style={{
          position: "absolute",
          left: 120,
          top: 470,
          width: W,
          display: "flex",
          flexDirection: "column",
          gap: 28,
        }}
      >
        {wishes.map((wish) => (
          <Reveal
            key={wish.path}
            at={wish.at}
            style={{
              display: "flex",
              alignItems: "center",
              height: 124,
              padding: "0 40px",
              borderRadius: 14,
              background: color.panel,
              border: `1.5px solid ${color.line}`,
              fontFamily: font.sans,
              fontSize: 38,
              color: color.text,
            }}
          >
            <div style={{ width: 640 }}>{wish.text}</div>
            <div style={{ fontFamily: font.mono, fontSize: 36, color: toneColor[wish.tone] }}>
              {wish.path}
            </div>
          </Reveal>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export const Concept = () => {
  const { at } = useCues();
  return (
    <div style={{ paddingTop: 50 }}>
      <Reveal at={at("c-url", "parts")}>
        <Address
          parts={[
            { text: "http://localhost:8000", at: 0 },
            { text: "/papers/", at: 0 },
            { text: "3", tone: "blue", at: 0 },
          ]}
        />
      </Reveal>
      <Reveal
        at={at("c-path", "says")}
        style={{ marginTop: 20, fontFamily: font.sans, fontSize: 38, color: color.blue }}
      >
        Path parameter: which thing
      </Reveal>
      <Reveal at={at("c-query")} style={{ marginTop: 80 }}>
        <Address
          parts={[
            { text: "http://localhost:8000", at: 0 },
            { text: "/papers", at: 0 },
            { text: "?since=2018", tone: "green", at: 0 },
            { text: "&limit=5", tone: "green", at: 0 },
          ]}
        />
      </Reveal>
      <Reveal
        at={at("c-query", "says")}
        style={{ marginTop: 20, fontFamily: font.sans, fontSize: 38, color: color.green }}
      >
        Query parameter: how you want the answer
      </Reveal>
      <Reveal
        at={at("c-rule", "address")}
        style={{ marginTop: 80, fontFamily: font.sans, fontSize: 40, lineHeight: 1.5, color: color.text }}
      >
        Necessary? Into the <span style={{ color: color.blue }}>path</span>. Optional? Into the{" "}
        <span style={{ color: color.green }}>query</span>.
      </Reveal>
    </div>
  );
};

export const Why = () => {
  const { at } = useCues();
  const hint = at("w-hint");
  return (
    <>
      <Layer at={4} until={hint}>
        <div style={{ paddingTop: 40, fontFamily: font.mono, fontSize: 60, color: color.textSoft }}>
          /papers/<span style={{ color: color.amber }}>"3"</span>
        </div>
        <div style={{ marginTop: 60, display: "flex", flexDirection: "column", gap: 24 }}>
          {[
            { word: "take", text: "Take it out of the text", code: 'path.split("/")[2]' },
            { word: "turn", text: "Turn it into a number", code: 'int("3")' },
            { word: "check", text: "Check it", code: "if number < 1: ..." },
            { word: "word", text: "And if it is a word?", code: 'int("adam")   # ValueError' },
          ].map((row, i) => (
            <Reveal
              key={row.word}
              at={at("w-check", row.word)}
              style={{
                display: "flex",
                alignItems: "center",
                height: 92,
                padding: "0 36px",
                borderRadius: 12,
                background: color.panel,
                border: `1.5px solid ${i === 3 ? color.red : color.line}`,
                fontFamily: font.sans,
                fontSize: 36,
                color: color.text,
              }}
            >
              <div style={{ width: 640 }}>{row.text}</div>
              <div
                style={{ fontFamily: font.mono, fontSize: 32, color: i === 3 ? color.red : color.textSoft }}
              >
                {row.code}
              </div>
            </Reveal>
          ))}
        </div>
      </Layer>
      <Layer at={hint}>
        <div style={{ paddingTop: 130, fontFamily: font.mono, fontSize: 64, color: color.textSoft }}>
          def get_paper(paper_id: <span style={{ color: color.green }}>int</span>):
        </div>
        <div style={{ marginTop: 70, display: "flex", gap: 32 }}>
          {[
            { at: at("w-hint", "readers"), text: "Readers", tone: "blue" as Tone },
            { at: at("w-hint", "tools"), text: "mypy and your editor", tone: "violet" as Tone },
            { at: at("w-hint", "FastAPI"), text: "FastAPI, while it runs", tone: "green" as Tone },
          ].map((reader) => (
            <Reveal
              key={reader.text}
              at={reader.at}
              style={{
                flex: 1,
                padding: "34px 36px",
                borderRadius: 14,
                background: color.panel,
                border: `1.5px solid ${toneColor[reader.tone]}`,
                fontFamily: font.sans,
                fontSize: 38,
                color: toneColor[reader.tone],
              }}
            >
              {reader.text}
            </Reveal>
          ))}
        </div>
      </Layer>
    </>
  );
};

export const Analogy = () => {
  const { at } = useCues();
  return (
    <Cards
      cards={[
        {
          at: at("a-path", "book"),
          name: "Path",
          example: "The book with number 3",
          meaning: "Exactly one thing",
          tone: "blue",
        },
        {
          at: at("a-query", "show"),
          name: "Query",
          example: "New ones, not more than 10",
          meaning: "The same shelf, with wishes",
          tone: "green",
        },
        {
          at: at("a-check", "book"),
          name: "Check",
          example: "Book number banana?",
          meaning: "Refused at the desk, before anybody searches",
          tone: "red",
        },
      ]}
    />
  );
};

export const Flow = () => {
  const { at, end } = useCues();
  const node = { y: 40, w: 370, h: 200 };
  const [match, convert, call, reject] = ["f-match", "f-convert", "f-call", "f-reject"].map((beat) =>
    at(beat),
  ) as [number, number, number, number];
  return (
    <Diagram
      width={W}
      height={620}
      nodes={[
        {
          ...node,
          id: "request",
          x: 0,
          title: "Request",
          detail: "/papers/3",
          at: match,
          active: [[match, at("f-match", "compares")]],
        },
        {
          ...node,
          id: "match",
          x: 437,
          title: "Match",
          detail: "/papers/{paper_id}",
          tone: "violet",
          at: at("f-match", "compares"),
          active: [[at("f-match", "compares"), convert]],
        },
        {
          ...node,
          id: "convert",
          x: 873,
          title: "Convert",
          detail: '"3" to 3',
          tone: "amber",
          at: convert,
          active: [
            [convert, call],
            [reject, end("f-reject")],
          ],
        },
        {
          ...node,
          id: "function",
          x: 1310,
          title: "get_paper(3)",
          detail: "your function",
          tone: "green",
          at: call,
          active: [[call, reject]],
        },
        {
          ...node,
          id: "error",
          x: 873,
          y: 400,
          title: "422",
          detail: "with an explanation",
          tone: "red",
          at: at("f-reject", "immediately"),
          active: [[at("f-reject", "immediately"), end("f-reject")]],
        },
      ]}
      edges={[
        {
          from: "request",
          to: "match",
          at: at("f-match", "compares"),
          flow: [at("f-match", "compares"), convert],
        },
        { from: "match", to: "convert", tone: "violet", at: convert, flow: [convert, call] },
        { from: "convert", to: "function", tone: "green", at: call, flow: [call, reject] },
        {
          from: "convert",
          to: "error",
          tone: "red",
          at: at("f-reject", "immediately"),
          flow: [at("f-reject", "immediately"), end("f-reject")],
        },
      ]}
    />
  );
};

export const Path = () => {
  const { at } = useCues();
  const run = at("p-run");
  const word = at("p-word");
  return (
    <>
      <Layer at={4} until={run}>
        <Demo filename="src/research_assistant/papers.py" />
      </Layer>
      <Layer at={at("p-code", "path")} until={word}>
        <Demo
          filename={MAIN}
          from={6}
          focus={[
            { lines: [9], at: at("p-code", "curly"), tone: "violet" },
            { lines: [10], at: at("p-code", "parameter"), tone: "green" },
          ]}
          plays={[
            { session: "one", at: run },
            { session: "three", at: at("p-run", "three") - 20 },
          ]}
        />
      </Layer>
      <Layer at={word}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "word", at: word + 6 }] }]} />
      </Layer>
    </>
  );
};

export const Query = () => {
  const { at } = useCues();
  const run = at("q-all");
  return (
    <>
      <Layer at={4} until={run}>
        <Demo
          filename={SECOND}
          title={MAIN}
          from={14}
          focus={[
            { lines: [15], at: at("q-code", "two"), tone: "blue" },
            { lines: [14], at: at("q-code", "path"), tone: "violet" },
            { lines: [15], at: at("q-default"), tone: "green" },
            { lines: [17, 18], at: at("q-default", "filter") - 30, tone: "blue" },
            { lines: [19], at: at("q-default", "filter") + 30, tone: "blue" },
          ]}
        />
      </Layer>
      <Layer at={run}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "all", at: run + 6 },
                { session: "since", at: at("q-all", "since") - 10 },
                { session: "both", at: at("q-both", "connect") - 20 },
                { session: "minus", at: at("q-minus", "minus") - 10 },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const Lines = () => (
  <Walkthrough
    filename={THIRD}
    title={MAIN}
    notes={[
      { beat: "l01", lines: [1], title: "Annotated", body: "A type, plus an extra note.", tone: "violet" },
      {
        beat: "l18",
        lines: [18],
        title: "Type and rules",
        body: (
          <>
            <Mono>ge</Mono> is at least, <Mono>le</Mono> is at most.
          </>
        ),
        tone: "green",
      },
      { beat: "l17", lines: [17], title: "No note", body: "A type and a default are enough." },
      { beat: "l23", lines: [23], title: "A safe number", body: "Always from 1 to 100.", tone: "amber" },
    ]}
  />
);

export const Terminal = () => {
  const { at } = useCues();
  const docs = at("t-docs");
  const status = at("t-status");
  return (
    <>
      <Layer at={4} until={status}>
        <Terminals
          panes={[{ title: "Terminal", plays: [{ session: "limits", at: at("t-limits", "minus") }] }]}
        />
      </Layer>
      <Layer at={status} until={docs}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "status", at: status + 6 }] }]} />
      </Layer>
      <Layer at={docs}>
        <Browser
          height={650}
          pages={[{ image: "images/p02e03/docs-rules.jpg", url: "http://127.0.0.1:8000/docs", at: 0 }]}
        />
      </Layer>
    </>
  );
};

export const MistakeTypo = () => {
  const { at } = useCues();
  return (
    <>
      <Terminals
        panes={[
          {
            title: "Terminal",
            plays: [
              { session: "noquotes", at: at("m1-code", "ask") },
              { session: "both", at: at("m1-error", "quotes") - 10 },
            ],
          },
        ]}
      />
    </>
  );
};

export const MistakeOrder = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="order.py"
      from={8}
      layout="stack"
      focus={[
        { lines: [13, 14, 15], at: at("m2-code", "add"), tone: "blue" },
        { lines: [8], at: at("m2-error", "first"), tone: "red" },
        { lines: [13], at: at("m2-error", "fixed"), tone: "green" },
      ]}
      plays={[{ session: "order", at: at("m2-code", "says") - 20 }]}
    />
  );
};

export const MistakeNames = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="names.py"
      from={8}
      layout="stack"
      focus={[
        { lines: [8], at: at("m3-code", "gap"), tone: "red" },
        { lines: [9], at: at("m3-code", "parameter"), tone: "red" },
      ]}
      plays={[{ session: "names", at: at("m3-error") }]}
      fix={{ at: at("m3-error", "Use"), label: "The same name", code: '@app.get("/papers/{paper_id}")' }}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        {
          at: at("e-start", "Let"),
          text: (
            <>
              Search for a title: <Mono>/papers?title=ber</Mono>
            </>
          ),
        },
        { at: at("e-second"), text: "Optional, and capital letters don't matter" },
        {
          at: at("e-third"),
          text: (
            <>
              At least two letters: <Mono>min_length</Mono>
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
    <Demo
      filename="solution.py"
      from={10}
      layout="stack"
      focus={[
        { lines: [11], at: at("z-code", "parameter"), tone: "green" },
        { lines: [13, 14], at: at("z-code", "title"), tone: "blue" },
      ]}
      plays={[
        { session: "solution", at: at("z-run") },
        { session: "solution", step: 1, at: at("z-run", "single") - 20 },
      ]}
    />
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("sum-1", "path"), text: "Path: which thing. Query: how" },
        {
          at: at("sum-2"),
          text: (
            <>
              Names in <Mono>{"{ }"}</Mono> come from the path, the others from the query
            </>
          ),
        },
        { at: at("sum-3"), text: "The type hint converts and checks" },
        {
          at: at("sum-4"),
          text: (
            <>
              <Mono>Annotated</Mono> adds rules for the value
            </>
          ),
        },
      ]}
      nextAt={at("sum-next", "add")}
      next="Request bodies with Pydantic"
    />
  );
};
