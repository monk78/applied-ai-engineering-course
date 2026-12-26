import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  Cards,
  CodeBlock,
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
import { ramp, useCues } from "../../lib/scene";
import { color, font, STAGE, toneColor, type Tone } from "../../theme/tokens";

const W = STAGE.width;

export const Intro = () => {
  const { at, end } = useCues();
  const send = at("intro-one", "sends");
  const back = at("intro-one", "gets");
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 2, episode 1" title="What happens in an HTTP request" />
      <div style={{ position: "absolute", left: 120, top: 480 }}>
        <Diagram
          width={W}
          height={260}
          nodes={[
            {
              id: "you",
              x: 0,
              y: 20,
              w: 420,
              h: 190,
              title: "Your computer",
              detail: "asks",
              at: 10,
              active: [[send, back]],
            },
            {
              id: "other",
              x: 1260,
              y: 20,
              w: 420,
              h: 190,
              title: "Another computer",
              detail: "answers",
              tone: "violet",
              at: at("intro-one", "computer"),
              active: [[back, end("intro-one")]],
            },
          ]}
          edges={[
            {
              from: "you",
              to: "other",
              exit: "right",
              enter: "left",
              shift: -44,
              label: "a few lines of text",
              at: send,
              flow: [send, end("intro-goal")],
            },
            {
              from: "other",
              to: "you",
              exit: "left",
              enter: "right",
              shift: 44,
              label: "a few lines of text",
              tone: "violet",
              at: back,
              flow: [back, end("intro-goal")],
            },
          ]}
        />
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
          at: at("c-client"),
          name: "Client and server",
          example: "browser   ->   website",
          meaning: "One asks. The other one waits, and answers",
          tone: "blue",
        },
        {
          at: at("c-http"),
          name: "HTTP",
          example: "request   ->   response",
          meaning: "The rules for questions and answers",
          tone: "violet",
        },
        {
          at: at("c-url"),
          name: "URL",
          example: "https://pypi.org/pypi/fastapi/json",
          meaning: "The address of something",
          tone: "amber",
        },
        {
          at: at("c-curl"),
          name: "curl",
          example: "curl https://example.com",
          meaning: "Sends a request, and shows the plain answer",
          tone: "green",
        },
      ]}
    />
  );
};

const Quote = ({ at, who, text, tone }: { at: number; who: string; text: string; tone: Tone }) => (
  <Reveal
    at={at}
    style={{
      padding: "30px 38px",
      borderRadius: 14,
      background: color.panel,
      border: `1.5px solid ${color.line}`,
      borderLeft: `6px solid ${toneColor[tone]}`,
      fontFamily: font.sans,
    }}
  >
    <div style={{ fontSize: 30, color: toneColor[tone] }}>{who}</div>
    <div style={{ marginTop: 8, fontSize: 40, color: color.text }}>{text}</div>
  </Reveal>
);

export const Why = () => {
  const { at } = useCues();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 28, paddingTop: 10 }}>
      <Quote at={at("w-frame", "browser")} who="The browser" text="Failed to fetch" tone="red" />
      <Quote at={at("w-frame", "customer")} who="A customer" text="Your API is broken" tone="red" />
      <Quote at={at("w-look")} who="You" text="Let me see what really travels over the line" tone="green" />
    </div>
  );
};

const Slip = ({
  at,
  title,
  tone,
  rows,
}: {
  at: number;
  title: string;
  tone: Tone;
  rows: { at: number; text: string; note: string }[];
}) => {
  const frame = useCurrentFrame();
  return (
    <Reveal
      at={at}
      style={{
        flex: 1,
        padding: "34px 40px",
        borderRadius: 14,
        background: color.panel,
        border: `2px solid ${toneColor[tone]}`,
        fontFamily: font.sans,
        height: 420,
      }}
    >
      <div style={{ fontSize: 42, fontWeight: 600, color: toneColor[tone] }}>{title}</div>
      {rows.map((row) => (
        <div key={row.text} style={{ marginTop: 30, opacity: ramp(frame, row.at) }}>
          <div style={{ fontSize: 38, color: color.text }}>{row.text}</div>
          <div style={{ marginTop: 4, fontSize: 29, color: color.textSoft }}>{row.note}</div>
        </div>
      ))}
    </Reveal>
  );
};

export const Analogy = () => {
  const { at } = useCues();
  return (
    <>
      <div style={{ display: "flex", gap: 40 }}>
        <Slip
          at={at("a-order", "slip")}
          title="The order slip: request"
          tone="blue"
          rows={[
            { at: at("a-order", "want"), text: "One pizza", note: "What you want: method and path" },
            { at: at("a-order", "note"), text: "No onions, table 4", note: "Notes: headers" },
          ]}
        />
        <Slip
          at={at("a-answer", "tray")}
          title="The tray: response"
          tone="violet"
          rows={[
            { at: at("a-answer", "card"), text: "Here you are", note: "The small card: status" },
            { at: at("a-answer", "food"), text: "The pizza", note: "What you wanted: body" },
          ]}
        />
      </div>
      <Reveal
        at={at("a-memory", "forgotten")}
        style={{ marginTop: 50, fontFamily: font.sans, fontSize: 40, color: color.amber }}
      >
        The kitchen forgets every slip. Write down everything, every time
      </Reveal>
    </>
  );
};

export const Url = () => {
  const { at } = useCues();
  const frame = useCurrentFrame();
  const size = 49;
  const parts: { text: string; at: number; name?: string; note?: string; tone: Tone }[] = [
    {
      text: "https",
      at: at("u-scheme", "scheme"),
      name: "Scheme",
      note: "Encrypted",
      tone: "blue",
    },
    { text: "://", at: 0, tone: "blue" },
    { text: "assistant.com", at: at("u-host", "host"), name: "Host", note: "Which computer", tone: "violet" },
    { text: ":443", at: at("u-host", "port"), name: "Port", note: "Which door", tone: "amber" },
    { text: "/papers", at: at("u-path"), name: "Path", note: "Which thing", tone: "green" },
    { text: "?", at: 0, tone: "green" },
    {
      text: "year=2017&topic=ai",
      at: at("u-query", "query"),
      name: "Query",
      note: "Extra wishes",
      tone: "red",
    },
  ];
  let x = 0;
  return (
    <svg width={W} height={460} style={{ marginTop: 60, overflow: "visible" }}>
      {parts.map((p, i) => {
        const left = x;
        const width = p.text.length * size * 0.6;
        x += width;
        const on = p.name ? ramp(frame, p.at) : 0;
        const low = i % 4 === 3;
        return (
          <g key={p.text}>
            <text
              x={left}
              y={80}
              fontFamily={font.mono}
              fontSize={size}
              fill={on > 0.5 ? toneColor[p.tone] : color.text}
              style={{ whiteSpace: "pre" }}
            >
              {p.text}
            </text>
            {p.name && (
              <g opacity={on}>
                <path
                  d={`M${left + 4} 108 H${left + width - 4} M${left + 12} 108 V${low ? 300 : 160}`}
                  stroke={toneColor[p.tone]}
                  strokeWidth={4}
                  fill="none"
                />
                <text
                  x={left}
                  y={low ? 344 : 204}
                  fontFamily={font.sans}
                  fontSize={36}
                  fontWeight={600}
                  fill={toneColor[p.tone]}
                >
                  {p.name}
                </text>
                <text x={left} y={low ? 386 : 246} fontFamily={font.sans} fontSize={29} fill={color.textSoft}>
                  {p.note}
                </text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
};

export const Listen = () => {
  const { at, session } = useCues();
  const first = at("l-first");
  const heard = session("heard")[0]!.output.split("\n").slice(1).join("\n");
  return (
    <>
      <Layer at={4} until={first}>
        <Terminals
          panes={[
            {
              title: "Terminal 1: the listener",
              plays: [
                { session: "listen", at: at("l-listen", "short") },
                { session: "heard", at: at("l-send", "send") + 70 },
              ],
            },
            {
              title: "Terminal 2: the client",
              at: at("l-send"),
              plays: [{ session: "ask", at: at("l-send", "send"), outputAt: at("l-send", "second", 2) }],
            },
          ]}
        />
      </Layer>
      <Layer at={first}>
        <CodeBlock
          code={heard}
          language="http"
          filename="The complete request"
          fontSize={42}
          focus={[
            { lines: [], at: 0 },
            { lines: [1], at: at("l-first", "first"), tone: "violet" },
            { lines: [2], at: at("l-headers", "host") },
            { lines: [3], at: at("l-headers", "program") },
            { lines: [4], at: at("l-headers", "accept") },
          ]}
        />
        <div style={{ marginTop: 36, display: "flex", gap: 60, fontFamily: font.sans, fontSize: 36 }}>
          {(
            [
              ["method", "GET", "Method"],
              ["path", "/papers?year=2017", "Path"],
              ["version", "HTTP/1.1", "Version"],
            ] as const
          ).map(([word, text, name]) => (
            <Reveal key={word} at={at("l-first", word)}>
              <div style={{ color: color.violet, fontFamily: font.mono }}>{text}</div>
              <div style={{ marginTop: 6, color: color.textSoft, fontSize: 30 }}>{name}</div>
            </Reveal>
          ))}
        </div>
      </Layer>
    </>
  );
};

export const Respond = () => {
  const { at, session } = useCues();
  const show = at("r-ask", "first");
  return (
    <>
      <Layer at={4} until={show}>
        <Terminals
          panes={[
            { title: "Terminal 1: the server", plays: [{ session: "serve", at: at("r-serve", "Python") }] },
            {
              title: "Terminal 2: the client",
              at: at("r-ask"),
              plays: [{ session: "answer", at: at("r-ask") }],
            },
          ]}
        />
      </Layer>
      <Layer at={show}>
        <CodeBlock
          code={session("answer")[0]!.output.trimEnd()}
          language="http"
          filename="The complete response"
          fontSize={38}
          focus={[
            { lines: [1], at: 0, tone: "green" },
            { lines: [2, 3, 4, 5, 6], at: at("r-headers") },
            { lines: [4], at: at("r-headers", "content") },
            { lines: [5], at: at("r-headers", "length") },
            { lines: [7], at: at("r-body"), tone: "amber" },
            { lines: [8], at: at("r-body", "body", 2), tone: "violet" },
          ]}
        />
      </Layer>
    </>
  );
};

export const Status = () => {
  const { at } = useCues();
  const digits = at("s-digits");
  const method = at("s-method");
  const rows: { word: string; code: string; text: string; tone: Tone }[] = [
    { word: "Two", code: "2xx", text: "It worked", tone: "green" },
    { word: "Three", code: "3xx", text: "Look somewhere else", tone: "blue" },
    { word: "Four", code: "4xx", text: "You made a mistake", tone: "amber" },
    { word: "five", code: "5xx", text: "The server has a problem", tone: "red" },
  ];
  return (
    <>
      <Layer at={4} until={digits}>
        <Terminals
          panes={[
            {
              title: "Terminal 2: the client",
              plays: [{ session: "missing", at: at("s-missing"), outputAt: at("s-missing", "famous") }],
            },
          ]}
        />
      </Layer>
      <Layer at={digits} until={method}>
        {rows.map((row) => (
          <Reveal
            key={row.code}
            at={at("s-digits", row.word)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 60,
              marginTop: 24,
              padding: "24px 40px",
              borderRadius: 14,
              background: color.panel,
              border: `1.5px solid ${color.line}`,
            }}
          >
            <span style={{ fontFamily: font.mono, fontSize: 56, color: toneColor[row.tone] }}>
              {row.code}
            </span>
            <span style={{ fontFamily: font.sans, fontSize: 42, color: color.text }}>{row.text}</span>
          </Reveal>
        ))}
      </Layer>
      <Layer at={method}>
        <div style={{ display: "flex", gap: 20, marginBottom: 34 }}>
          {(
            [
              ["GET", "read", "blue"],
              ["POST", "create", "green"],
              ["PUT", "replace", "amber"],
              ["PATCH", "change", "amber"],
              ["DELETE", "remove", "red"],
            ] as const
          ).map(([name, text, tone]) => (
            <Reveal
              key={name}
              at={at("s-method", name)}
              style={{
                flex: 1,
                padding: "22px 28px",
                borderRadius: 14,
                background: color.panel,
                border: `1.5px solid ${color.line}`,
              }}
            >
              <div style={{ fontFamily: font.mono, fontSize: 40, color: toneColor[tone] }}>{name}</div>
              <div style={{ marginTop: 6, fontFamily: font.sans, fontSize: 32, color: color.text }}>
                {text}
              </div>
            </Reveal>
          ))}
        </div>
        <Terminals
          height={420}
          panes={[
            {
              title: "Terminal 2: the client",
              at: at("s-method", "server") - 40,
              plays: [{ session: "post", at: at("s-method", "server") - 30 }],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const Lines = () => (
  <Walkthrough
    filename="look_up.py"
    notes={[
      {
        beat: "n1",
        lines: [3],
        title: "Send, and wait",
        body: "A GET request to a public API.",
        tone: "violet",
      },
      { beat: "n5", lines: [5], title: "The status", body: "A normal number." },
      { beat: "n6", lines: [6], title: "The headers", body: "Used like a dictionary." },
      { beat: "n8", lines: [8], title: "The body", body: "JSON becomes Python.", tone: "green" },
    ]}
  />
);

export const Terminal = () => {
  const { at } = useCues();
  return (
    <Terminals
      panes={[
        {
          title: "Terminal",
          plays: [
            { session: "public", at: at("t-curl", "address"), outputAt: at("t-curl", "picks") },
            { session: "look-up", at: at("t-python") },
          ],
        },
      ]}
    />
  );
};

export const MistakeUnchecked = () => {
  const { at } = useCues();
  const swap = at("m1-error", "server") - 30;
  return (
    <>
      <Layer at={4} until={swap}>
        <Demo
          filename="unchecked.py"
          layout="stack"
          focus={[
            { lines: [3], at: at("m1-code", "typing"), tone: "red" },
            { lines: [4], at: at("m1-code", "without"), tone: "amber" },
          ]}
          plays={[{ session: "unchecked", at: at("m1-error") - 60 }]}
        />
      </Layer>
      <Layer at={swap}>
        <Demo
          filename="checked.py"
          layout="stack"
          focus={[{ lines: [4], at: 0, tone: "green" }]}
          plays={[{ session: "checked", at: swap + 10 }]}
        />
      </Layer>
    </>
  );
};

export const MistakeRefused = () => {
  const { at } = useCues();
  const row = (when: number, tone: Tone, code: string, text: string) => (
    <Reveal
      at={when}
      style={{
        marginTop: 28,
        padding: "26px 38px",
        borderRadius: 14,
        background: color.panel,
        border: `1.5px solid ${color.line}`,
        borderLeft: `6px solid ${toneColor[tone]}`,
        fontFamily: font.sans,
        fontSize: 38,
        color: color.text,
      }}
    >
      <span style={{ display: "inline-block", width: 460, color: toneColor[tone] }}>{code}</span>
      {text}
    </Reveal>
  );
  return (
    <>
      <Terminals
        height={330}
        panes={[{ title: "Terminal", plays: [{ session: "refused", at: at("m2-code", "ask") }] }]}
      />
      {row(at("m2-error", "404"), "amber", "404", "The server is alive, and has understood you")}
      {row(
        at("m2-error", "Failed", 2),
        "red",
        "Failed to connect",
        "Nobody is there: address, port, or not running",
      )}
    </>
  );
};

export const MistakeQuotes = () => {
  const { at } = useCues();
  return (
    <Terminals
      panes={[
        {
          title: "Terminal 2: the client",
          plays: [
            { session: "amp", at: at("m3-code", "address") },
            { session: "amp", step: 2, at: at("m3-error", "With") - 20 },
          ],
        },
        {
          title: "Terminal 1: the server",
          at: at("m3-error"),
          plays: [
            { session: "amp", step: 1, at: at("m3-error") + 20 },
            { session: "amp", step: 3, at: at("m3-error", "everything") + 40 },
          ],
        },
      ]}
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
              A function <Mono>summary(package)</Mono>
            </>
          ),
        },
        {
          at: at("e-second"),
          text: (
            <>
              If the package doesn't exist, return <Mono>None</Mono>
            </>
          ),
        },
        { at: at("e-third"), text: "For anything else that goes wrong, raise an error" },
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
      from={4}
      layout="stack"
      focus={[
        { lines: [5], at: at("z-code", "address"), tone: "blue" },
        { lines: [6, 7], at: at("z-code", "status"), tone: "amber" },
        { lines: [8], at: at("z-code", "every"), tone: "red" },
        { lines: [], at: at("z-run") },
      ]}
      plays={[{ session: "solution", at: at("z-run") - 50 }]}
    />
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("sum-1", "HTTP"), text: "HTTP is text: method, path, headers" },
        { at: at("sum-2"), text: "The answer: status, headers, body" },
        { at: at("sum-3"), text: "4xx: you have to act. 5xx: the server" },
        { at: at("sum-4"), text: "The server forgets you after every request" },
      ]}
      nextAt={at("sum-next")}
      next="Your first FastAPI app"
    />
  );
};
