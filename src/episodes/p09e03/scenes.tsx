import { AbsoluteFill } from "remotion";
import {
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
      <EpisodeTitle kicker="Phase 9, episode 3" title="Connecting enterprise systems" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-hook", "twelve"),
              left: "12,000 papers",
              right: "In another system, changing every day",
              tone: "amber",
            },
            { at: at("i-wrong", "once,"), left: "Copy them once", right: "Wrong next week", tone: "red" },
            {
              at: at("i-today", "bridge"),
              left: "Today",
              right: "A bridge that notices what has changed",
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
          at: at("c-connector", "connector"),
          name: "Connector",
          example: "their API → our form",
          meaning: "Knows one foreign system",
          tone: "blue",
        },
        {
          at: at("c-sync", "Incremental"),
          name: "Incremental sync",
          example: "what's new since 4?",
          meaning: "Only what has changed",
          tone: "green",
        },
        {
          at: at("c-hook", "webhook"),
          name: "Webhook",
          example: "POST /webhook",
          meaning: "The other system calls us",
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
          at: at("w-all", "hour?"),
          left: "12,000 papers, every hour",
          right: "Slow, expensive, annoying",
          tone: "red",
        },
        {
          at: at("w-deleted", "deleted"),
          left: "A deleted paper",
          right: "Lives on in our assistant",
          tone: "amber",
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
          at: at("a-page", "page"),
          left: "A friend's diary",
          right: "Remember the page, continue from there",
          tone: "blue",
        },
        { at: at("a-call", "calls:"), left: "A call: something new!", right: "Look at once", tone: "violet" },
        {
          at: at("a-call", "evening."),
          left: "And every evening",
          right: "Because a call can get lost",
          tone: "green",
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
      height={540}
      nodes={[
        {
          id: "s",
          x: 0,
          y: 40,
          w: 480,
          h: 130,
          tone: "blue",
          at: at("d-change", "store,"),
          title: "Document store",
          detail: "something changes",
        },
        {
          id: "w",
          x: 1200,
          y: 40,
          w: 480,
          h: 130,
          tone: "violet",
          at: at("d-call", "webhook."),
          title: "Our webhook",
          detail: "“something is new”",
        },
        {
          id: "y",
          x: 600,
          y: 215,
          w: 480,
          h: 130,
          tone: "green",
          at: at("d-ask", "sync"),
          title: "Our sync",
          detail: "what's new since 4?",
        },
        {
          id: "d",
          x: 600,
          y: 410,
          w: 480,
          h: 130,
          tone: "amber",
          at: at("d-save", "saves"),
          title: "Our database",
          detail: "the changes and the bookmark",
        },
        {
          id: "n",
          x: 1200,
          y: 410,
          w: 480,
          h: 130,
          tone: "neutral",
          at: at("d-night", "night,"),
          title: "Every night",
          detail: "the same sync, without a call",
        },
      ]}
      edges={[
        { from: "s", to: "w", at: at("d-call", "calls"), tone: "violet" },
        { from: "w", to: "y", at: at("d-ask", "sync"), tone: "green", exit: "bottom", enter: "right" },
        { from: "y", to: "s", at: at("d-ask", "asks:"), tone: "blue", exit: "left", enter: "bottom" },
        { from: "y", to: "d", at: at("d-save", "saves"), tone: "amber", exit: "bottom", enter: "top" },
      ]}
    />
  );
};

export const Code = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="sync.py"
      from={24}
      to={38}
      focus={[
        { lines: [26], at: at("k-cursor", "cursor."), tone: "violet" },
        { lines: [28], at: at("k-page", "ask"), tone: "blue" },
        { lines: [30, 31], at: at("k-page", "empty."), tone: "blue" },
        { lines: [32, 33, 34, 35, 36, 37], at: at("k-with", "with"), tone: "green" },
      ]}
    />
  );
};

export const Lines = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="sync.py"
      from={13}
      to={21}
      focus={[
        { lines: [14, 15, 16], at: at("l-delete", "deleted,"), tone: "red" },
        { lines: [18], at: at("l-upsert", "save"), tone: "blue" },
        { lines: [19], at: at("l-upsert", "replace"), tone: "green" },
        { lines: [20], at: at("l-teams", "teams"), tone: "amber" },
      ]}
    />
  );
};

export const TerminalSync = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("t-second") - 8}>
        <Terminals
          height={520}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "first", step: 0, at: at("t-first") },
                { session: "first", step: 1, at: at("t-first", "second") },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={at("t-second") - 8}>
        <Terminals
          height={440}
          panes={[{ title: "Terminal", plays: [{ session: "second", step: 0, at: at("t-second", "sync") }] }]}
        />
      </Layer>
    </>
  );
};

export const Webhook = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="main.py"
      from={13}
      to={27}
      focus={[
        { lines: [13], at: at("h-open", "webhook."), tone: "blue" },
        { lines: [21], at: at("h-sign", "compute"), tone: "violet" },
        { lines: [22, 23], at: at("h-sign", "different,"), tone: "red" },
        { lines: [24, 25], at: at("h-old", "time"), tone: "amber" },
        { lines: [27], at: at("h-later", "afterwards."), tone: "green" },
      ]}
    />
  );
};

export const TerminalHook = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("t-fake") - 8}>
        <Terminals
          height={480}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "push", step: 0, at: at("t-push") },
                { session: "heard", step: 0, at: at("t-push", "server.") },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={at("t-fake") - 8}>
        <Terminals
          height={440}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "fake", step: 0, at: at("t-fake") },
                { session: "fake", step: 1, at: at("t-fake", "forged") },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const MistakeTrust = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-only", "ten"),
          left: "The server is off for ten minutes",
          right: "These calls are missing, forever",
          tone: "red",
        },
        {
          at: at("m-only", "nightly"),
          left: "The call: faster",
          right: "The nightly sync: right",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeContent = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-content", "order,"),
          left: "Two calls, in the wrong order",
          right: "The old text replaces the new one",
          tone: "red",
        },
        { at: at("m-content", "bell,"), left: "Only a bell", right: "Ask for the truth", tone: "green" },
      ]}
    />
  );
};

export const MistakeRights = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-rights", "texts,"),
          left: "Only the texts are copied",
          right: "Everybody may read them",
          tone: "red",
        },
        { at: at("m-rights", "who"), left: "The teams, too", right: "With every change", tone: "green" },
      ]}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-task", "thousand"), text: "New permissions for 1,000 papers" },
        { at: at("e-task", "word"), text: "Not one word in the texts is new" },
        { at: at("e-task", "pay"), text: "How do you avoid 1,000 new vectors?" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("o-hash", "fingerprint"),
          left: "Save a fingerprint of each text",
          right: "The same text, the same fingerprint",
          tone: "blue",
        },
        {
          at: at("o-compare", "same"),
          left: "The same fingerprint?",
          right: "Only the teams are new",
          tone: "amber",
        },
        {
          at: at("o-save", "thousand"),
          left: "1,000 small updates",
          right: "No call to the model",
          tone: "green",
        },
      ]}
    />
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("s-one"), text: "A bookmark: only fetch what's behind it" },
        { at: at("s-two"), text: "Deletions and permissions are changes, too" },
        { at: at("s-three"), text: "The call is fast, the regular sync is right" },
      ]}
      next="Model Context Protocol"
      nextAt={at("s-next", "standard")}
    />
  );
};
