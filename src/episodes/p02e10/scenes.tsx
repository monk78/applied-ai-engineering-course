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
  Panel,
  Recap,
  Reveal,
  Rows,
  Terminals,
  Walkthrough,
} from "../../components";
import { useCues } from "../../lib/scene";
import { color, font, STAGE } from "../../theme/tokens";

import blocked from "../../../public/images/p02e10/blocked.json";

const MAIN = "src/research_assistant/main.py";
const PAGE = "http://localhost:5173";
const shot = (name: string) => `images/p02e10/${name}.jpg`;

const Console = ({ at }: { at: number }) => (
  <Reveal at={at}>
    <Panel title="Developer tools (F12): console">
      <div
        style={{
          padding: "22px 30px",
          fontFamily: font.mono,
          fontSize: 28,
          lineHeight: 1.5,
          color: color.red,
        }}
      >
        {blocked[0]!.text}
      </div>
    </Panel>
  </Reveal>
);

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 2, episode 10" title="Browsers, origins and CORS" />
      <div style={{ position: "absolute", left: 120, top: 460, width: STAGE.width }}>
        <Rows
          split={420}
          mono
          rows={[
            { at: at("intro-one", "terminal,"), left: "curl", right: '["Adam","BERT"]', tone: "green" },
            {
              at: at("intro-one", "browser,"),
              left: "Browser",
              right: "Error: Failed to fetch",
              tone: "red",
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
          at: at("c-origin", "origin."),
          name: "Origin",
          example: "http://localhost:5173",
          meaning: "Protocol, host and port. One differs? Another origin",
          tone: "blue",
        },
        {
          at: at("c-policy", "same-origin"),
          name: "Same-origin policy",
          example: "page 5173 → API 8000: hidden",
          meaning: "A page may read answers only from its own origin",
          tone: "red",
        },
        {
          at: at("c-cors", "CORS"),
          name: "CORS",
          example: "access-control-allow-origin: http://localhost:5173",
          meaning: "One header: this other origin may read it",
          tone: "green",
        },
      ]}
    />
  );
};

export const Why = () => {
  const { at } = useCues();
  const browser = at("w-browser");
  const tools = at("w-console");
  return (
    <>
      <Layer at={4} until={browser}>
        <Terminals
          panes={[{ title: "Terminal", plays: [{ session: "curl", at: at("w-curl", "curl.") - 10 }] }]}
        />
      </Layer>
      <Layer at={browser} until={tools}>
        <Browser
          height={540}
          pages={[
            { image: shot("start"), url: PAGE, at: browser },
            { image: shot("blocked"), url: PAGE, at: at("w-browser", "get:") },
          ]}
        />
      </Layer>
      <Layer at={tools}>
        <Console at={tools + 8} />
        <Reveal
          at={at("w-console", "header")}
          style={{ marginTop: 40, fontFamily: font.sans, fontSize: 40, color: color.amber }}
        >
          One header is missing
        </Reveal>
      </Layer>
    </>
  );
};

export const Analogy = () => {
  const { at } = useCues();
  return (
    <Rows
      rows={[
        {
          at: at("a-keys", "courier"),
          left: "A courier with your keys",
          right: "Your browser",
          body: "The keys are the cookies",
          tone: "blue",
        },
        {
          at: at("a-stranger", "strange"),
          left: "“Bring me the balance”",
          right: "A strange web page",
          body: "It would work, with your key",
          tone: "red",
        },
        {
          at: at("a-rule", "bring"),
          left: "Answers only for the bank",
          right: "Same-origin policy",
          body: "The bank decides who else may read them",
          tone: "violet",
        },
        {
          at: at("a-rule", "envelope:"),
          left: "A note on the envelope",
          right: "CORS",
          body: "This partner may read it, too",
          tone: "green",
        },
      ]}
    />
  );
};

export const Flow = () => {
  const { at, end } = useCues();
  const [ask, answer, pre, real] = ["f-simple", "f-answer", "f-preflight", "f-real"].map((b) => at(b)) as [
    number,
    number,
    number,
    number,
  ];
  const options = at("f-preflight", "asks");
  const node = { y: 0, w: 380, h: 420 } as const;
  return (
    <>
      <Diagram
        width={STAGE.width}
        height={430}
        nodes={[
          { ...node, id: "page", x: 0, title: "Page", detail: "localhost:5173", tone: "blue", at: 6 },
          {
            ...node,
            id: "browser",
            x: 650,
            title: "Browser",
            detail: "checks the permission",
            tone: "violet",
            at: 12,
            active: [[at("f-answer", "looks"), at("f-answer", "throws")]],
          },
          { ...node, id: "api", x: 1300, title: "API", detail: "localhost:8000", tone: "green", at: 18 },
        ]}
        edges={[
          {
            from: "page",
            to: "browser",
            shift: -150,
            label: "GET",
            at: ask,
            tone: "blue",
            flow: [ask, answer],
          },
          {
            from: "browser",
            to: "api",
            shift: -150,
            label: "+ origin",
            at: at("f-simple", "adds"),
            tone: "blue",
            flow: [ask, answer],
          },
          {
            from: "api",
            to: "browser",
            exit: "left",
            enter: "right",
            shift: -80,
            label: "papers",
            at: answer,
            tone: "green",
            flow: [answer, pre],
          },
          {
            from: "browser",
            to: "page",
            exit: "left",
            enter: "right",
            shift: -80,
            label: "if allowed",
            at: at("f-answer", "page"),
            tone: "green",
            flow: [at("f-answer", "page"), pre],
          },
          {
            from: "browser",
            to: "api",
            shift: 20,
            label: "OPTIONS",
            at: options,
            tone: "amber",
            flow: [options, real],
          },
          {
            from: "api",
            to: "browser",
            exit: "left",
            enter: "right",
            shift: 85,
            label: "yes, POST is fine",
            at: at("f-preflight", "preflight."),
            tone: "amber",
            flow: [at("f-preflight", "preflight."), real],
          },
          {
            from: "browser",
            to: "api",
            shift: 155,
            label: "POST",
            at: at("f-real", "real"),
            tone: "blue",
            flow: [at("f-real", "real"), end("f-real")],
          },
        ]}
      />
      <Reveal
        at={at("f-answer", "not,")}
        until={pre}
        style={{ marginTop: 40, fontFamily: font.sans, fontSize: 40, color: color.red }}
      >
        No permission? The page gets an error
      </Reveal>
      <Reveal
        at={at("f-real", "two")}
        style={{ marginTop: 40, fontFamily: font.sans, fontSize: 40, color: color.amber }}
      >
        One click, two requests: preflight, then POST
      </Reveal>
    </>
  );
};

export const Compare = () => {
  const { at } = useCues();
  return (
    <>
      <Terminals
        panes={[{ title: "Terminal", plays: [{ session: "before", at: at("p-before", "curl,") - 10 }] }]}
      />
      <Reveal
        at={at("p-missing", "line")}
        style={{ marginTop: 40, fontFamily: font.mono, fontSize: 36, color: color.red }}
      >
        access-control-allow-origin: missing
      </Reveal>
    </>
  );
};

export const Lines = () => (
  <Walkthrough
    filename={MAIN}
    from={1}
    to={12}
    notes={[
      {
        beat: "l-import",
        lines: [2, 7, 8],
        title: "Ready-made",
        body: "A middleware, like the ones you wrote.",
        tone: "violet",
      },
      { beat: "l-origins", lines: [9], title: "One page", body: "And nothing else.", tone: "green" },
      { beat: "l-methods", lines: [10], title: "Read and add", body: "No DELETE.", tone: "blue" },
      {
        beat: "l-headers",
        lines: [11],
        title: "JSON",
        body: "The browser asks about this header.",
        tone: "amber",
      },
    ]}
  />
);

export const Terminal = () => {
  const { at } = useCues();
  const [evil, pre, page] = [at("t-evil"), at("t-preflight"), at("t-page")];
  return (
    <>
      <Layer at={4} until={evil}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "after", at: 8 }] }]} />
      </Layer>
      <Layer at={evil} until={pre}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "evil", at: evil + 6 }] }]} />
      </Layer>
      <Layer at={pre} until={page}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "preflight", at: pre + 6 }] }]} />
      </Layer>
      <Layer at={page}>
        <Browser
          height={540}
          pages={[
            { image: shot("start"), url: PAGE, at: page },
            { image: shot("works"), url: PAGE, at: at("t-page", "there") },
            { image: shot("added"), url: PAGE, at: at("t-page", "works") },
          ]}
        />
      </Layer>
    </>
  );
};

export const MistakeSlash = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="slash.py"
      from={7}
      to={12}
      layout="stack"
      focus={[{ lines: [9], at: at("m1-code", "slash."), tone: "red" }]}
      plays={[{ session: "slash", at: at("m1-error", "compares") }]}
      fix={{ at: at("m1-error", "Take"), label: "Better", code: 'allow_origins=["http://localhost:5173"]' }}
    />
  );
};

export const MistakeCrash = () => {
  const { at } = useCues();
  const look = at("m2-code", "look");
  return (
    <>
      <Layer at={4} until={look}>
        <Console at={at("m2-code", "message.") - 20} />
      </Layer>
      <Layer at={look}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "crash", at: look + 4 }] }]} />
        <Reveal
          at={at("m2-error", "read")}
          style={{ marginTop: 40, fontFamily: font.sans, fontSize: 40, color: color.green }}
        >
          First the server's log, then the settings
        </Reveal>
      </Layer>
    </>
  );
};

export const MistakeStar = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      mono
      rows={[
        {
          at: at("m3-star", "star,"),
          left: 'allow_origins=["*"]',
          right: "Every page in the world",
          tone: "amber",
        },
        {
          at: at("m3-star", "documents,"),
          left: "Customer documents",
          right: "Name the origins",
          tone: "green",
        },
        { at: at("m3-guard", "curl"), left: "curl, scripts", right: "Never ask about CORS", tone: "red" },
        { at: at("m3-guard", "login,"), left: "The real lock", right: "A login", tone: "blue" },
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
          at: at("e-second"),
          text: (
            <>
              Read the origins from an environment variable: <Mono>ASSISTANT_ORIGINS</Mono>
            </>
          ),
        },
        {
          at: at("e-third"),
          text: (
            <>
              Start the server with <Mono>https://papers.example.com</Mono>
            </>
          ),
        },
        {
          at: at("e-third", "check"),
          text: (
            <>
              Who gets the header? Check with <Mono>curl -i</Mono>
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
  const run = at("z-run");
  return (
    <>
      <Layer at={4} until={run}>
        <Demo
          filename="solution.py"
          from={6}
          to={13}
          layout="stack"
          focus={[
            { lines: [9], at: at("z-code", "Origins"), tone: "violet" },
            { lines: [13], at: at("z-code", "middleware"), tone: "green" },
          ]}
        />
        <Reveal
          at={at("z-code", "square")}
          style={{ marginTop: 36, fontFamily: font.mono, fontSize: 32, color: color.amber }}
        >
          {`ASSISTANT_ORIGINS='["https://papers.example.com"]'`}
        </Reveal>
      </Layer>
      <Layer at={run}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "solution", at: run + 4 },
                { session: "solution", step: 1, at: at("z-run", "Our") - 10 },
              ],
            },
          ]}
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
        { at: at("sum-1", "origin"), text: "Origin: protocol, host and port" },
        { at: at("sum-2"), text: "The browser hides the answer. CORS is the permission" },
        {
          at: at("sum-3"),
          text: (
            <>
              Preflight: the browser asks first, with <Mono>OPTIONS</Mono>
            </>
          ),
        },
        { at: at("sum-4"), text: "Name your origins. CORS is not a lock" },
      ]}
      nextAt={at("sum-next", "Next,")}
      next="Connecting React to FastAPI"
    />
  );
};
