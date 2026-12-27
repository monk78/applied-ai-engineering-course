import { AbsoluteFill } from "remotion";
import {
  Browser,
  Cards,
  Demo,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
  Layer,
  Recap,
  Rows,
  Terminals,
} from "../../components";
import { useCues } from "../../lib/scene";
import { STAGE } from "../../theme/tokens";

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 7, episode 7" title="Observability" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-hook", "slow."),
              left: "A user writes",
              right: "It was so slow this morning",
              tone: "amber",
            },
            {
              at: at("i-blind", "slow:"),
              left: "We don't know",
              right: "Search, database, or model?",
              tone: "red",
            },
            {
              at: at("i-today", "follow"),
              left: "Today",
              right: "Follow one question to its cause",
              tone: "green",
            },
          ]}
        />
      </div>
    </AbsoluteFill>
  );
};

export const Idea = () => {
  const { at } = useCues();
  return (
    <Cards
      cards={[
        {
          at: at("c-obs", "signals."),
          name: "Observability",
          example: "signals",
          meaning: "See from the outside what happens inside",
          tone: "blue",
        },
        {
          at: at("c-log", "diary."),
          name: "Log",
          example: '"answered", 24.7 s',
          meaning: "A diary: one entry for every event",
          tone: "green",
        },
        {
          at: at("c-metric", "number"),
          name: "Metric",
          example: "first_word_seconds",
          meaning: "A number that you watch over time",
          tone: "amber",
        },
        {
          at: at("c-trace", "way"),
          name: "Trace",
          example: "search → write answer",
          meaning: "The way of one single request",
          tone: "violet",
        },
      ]}
    />
  );
};

export const Why = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("w-print", "thousands"),
          left: "print()",
          right: "Thousands of lines, all mixed",
          tone: "red",
        },
        {
          at: at("w-struct", "JSON,"),
          left: "A structured log",
          right: "A name for every value",
          tone: "blue",
        },
        {
          at: at("w-id", "trace."),
          left: "A trace ID",
          right: "From the diary to the exact way",
          tone: "green",
        },
      ]}
    />
  );
};

export const Analogy = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("a-metric", "one"),
          left: "The board in the office",
          right: "One of ten is late: a metric",
          tone: "amber",
        },
        {
          at: at("a-log", "seven,"),
          left: "The driver's notes",
          right: "Parcel seven, four o'clock: a log",
          tone: "green",
        },
        {
          at: at("a-trace", "tracking"),
          left: "The tracking",
          right: "Every station of parcel seven: a trace",
          tone: "violet",
        },
      ]}
    />
  );
};

export const Architecture = () => {
  const { at } = useCues();
  return (
    <Diagram
      width={STAGE.width}
      height={520}
      nodes={[
        {
          id: "app",
          x: 0,
          y: 190,
          w: 420,
          h: 140,
          tone: "blue",
          at: at("d-app"),
          title: "Assistant",
          detail: "search, write answer",
        },
        {
          id: "otel",
          x: 600,
          y: 0,
          w: 420,
          h: 140,
          tone: "violet",
          at: at("d-otel"),
          title: "OpenTelemetry",
          detail: "measures the steps",
        },
        {
          id: "jaeger",
          x: 1240,
          y: 0,
          w: 440,
          h: 140,
          tone: "violet",
          at: at("d-jaeger", "Jaeger,"),
          title: "Jaeger",
          detail: "traces, in the browser",
        },
        {
          id: "logs",
          x: 1240,
          y: 190,
          w: 440,
          h: 140,
          tone: "green",
          at: at("d-rest", "output,"),
          title: "Docker",
          detail: "logs",
        },
        {
          id: "prom",
          x: 1240,
          y: 380,
          w: 440,
          h: 140,
          tone: "amber",
          at: at("d-rest", "Prometheus"),
          title: "Prometheus",
          detail: "metrics and alarms",
        },
      ]}
      edges={[
        { from: "app", to: "otel", at: at("d-otel"), tone: "violet" },
        { from: "otel", to: "jaeger", at: at("d-jaeger", "Jaeger,"), tone: "violet" },
        { from: "app", to: "logs", at: at("d-rest", "output,"), tone: "green" },
        { from: "app", to: "prom", at: at("d-rest", "Prometheus"), tone: "amber" },
      ]}
    />
  );
};

export const Code = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("k-id") - 10}>
        <Demo
          filename="assistant/telemetry.py"
          from={19}
          to={33}
          focus={[
            { lines: [20, 21, 22], at: at("k-provider"), tone: "blue" },
            { lines: [23, 24, 25, 26], at: at("k-auto", "two"), tone: "violet" },
            { lines: [24], at: at("k-health"), tone: "amber" },
            { lines: [27, 28, 29, 30, 31, 32], at: at("k-structlog"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={at("k-id") - 10}>
        <Demo
          filename="assistant/telemetry.py"
          from={13}
          to={16}
          focus={[
            { lines: [14], at: at("k-id", "always"), tone: "violet" },
            { lines: [15], at: at("k-id", "ask"), tone: "green" },
          ]}
        />
      </Layer>
    </>
  );
};

export const LinesAnswer = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("l-write") - 8}>
        <Demo
          filename="assistant/answer.py"
          from={24}
          to={29}
          focus={[{ lines: [25, 26], at: at("l-search", "span"), tone: "blue" }]}
        />
      </Layer>
      <Layer at={at("l-write") - 8} until={at("l-hist", "metric") - 10}>
        <Demo
          filename="assistant/answer.py"
          from={31}
          to={41}
          focus={[
            { lines: [32], at: at("l-write"), tone: "violet" },
            { lines: [37], at: at("l-write", "mark"), tone: "violet" },
            { lines: [36], at: at("l-hist"), tone: "amber" },
          ]}
        />
      </Layer>
      <Layer at={at("l-hist", "metric") - 10} until={at("l-log") - 10}>
        <Demo
          filename="assistant/answer.py"
          from={12}
          to={15}
          focus={[{ lines: [13, 14, 15], at: at("l-hist", "metric"), tone: "amber" }]}
        />
      </Layer>
      <Layer at={at("l-log") - 10}>
        <Demo
          filename="assistant/answer.py"
          from={46}
          to={52}
          focus={[{ lines: [46, 47, 48, 49, 50, 51, 52], at: at("l-log", "entry"), tone: "green" }]}
        />
      </Layer>
    </>
  );
};

export const TerminalLog = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("t-jq") - 6}>
        <Terminals
          height={420}
          panes={[{ title: "Terminal", plays: [{ session: "ask", step: 0, at: 4 }] }]}
        />
      </Layer>
      <Layer at={at("t-jq") - 6} until={at("t-slow") - 6}>
        <Terminals
          height={640}
          panes={[{ title: "Terminal", plays: [{ session: "log", step: 0, at: at("t-jq") }] }]}
        />
      </Layer>
      <Layer at={at("t-slow") - 6}>
        <Terminals
          height={420}
          panes={[{ title: "Terminal", plays: [{ session: "log", step: 1, at: at("t-slow") }] }]}
        />
      </Layer>
    </>
  );
};

export const TerminalTrace = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("t-jaeger", "open")}>
        <Terminals
          height={520}
          panes={[{ title: "Terminal", plays: [{ session: "metrics", step: 0, at: at("t-metric") }] }]}
        />
      </Layer>
      <Layer at={at("t-jaeger", "open")}>
        <Browser
          height={600}
          pages={[{ image: "images/p07e07/trace.png", url: "http://localhost:16686/trace", at: 0 }]}
        />
      </Layer>
    </>
  );
};

export const MistakeSecret = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-all", "everything."),
          left: "Log everything",
          right: "Private data, for many readers",
          tone: "red",
        },
        {
          at: at("m-some", "ID,"),
          left: "An ID, a duration, tokens",
          right: "Almost always enough",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeAlarm = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-many", "everything."),
          left: "An alarm for everything",
          right: "Nobody looks anymore",
          tone: "red",
        },
        {
          at: at("m-few", "feel:"),
          left: "What a user would feel",
          right: "Too slow, or an error",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeAverage = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-avg", "hide"),
          left: "The average",
          right: "Hides the one that takes a minute",
          tone: "red",
        },
        { at: at("m-hist", "shows"), left: "A histogram", right: "Shows it", tone: "green" },
      ]}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-task", "What"), text: "What takes most of the time in our search?" },
        { at: at("e-task", "make"), text: "Make a span where you suspect the time" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("o-see") - 6}>
        <Demo
          filename="search_solution.py"
          from={11}
          to={16}
          focus={[{ lines: [12, 13], at: at("o-span", "span:"), tone: "green" }]}
        />
      </Layer>
      <Layer at={at("o-see") - 6}>
        <Browser
          height={600}
          pages={[{ image: "images/p07e07/solution.png", url: "http://localhost:16686/trace", at: 0 }]}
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
        { at: at("s-three"), text: "Metric: something is wrong. Log: which question. Trace: where." },
        { at: at("s-id"), text: "The trace ID connects them" },
        { at: at("s-gap"), text: "If time is missing, make one more span" },
      ]}
      next="Cost and latency"
      nextAt={at("s-next", "faster")}
    />
  );
};
