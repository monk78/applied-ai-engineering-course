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
      <EpisodeTitle kicker="Phase 9, episode 2" title="Permissions-aware retrieval" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-hook", "raise?"),
              left: "“Who gets a raise?”",
              right: "“Lena gets 9 percent, and you get 2.”",
              tone: "red",
            },
            {
              at: at("i-how", "broken"),
              left: "Nobody has broken in",
              right: "It searched all the documents",
              tone: "amber",
            },
            {
              at: at("i-today", "database."),
              left: "Today",
              right: "The lock is in the database",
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
          at: at("c-acl", "access"),
          name: "Access control list",
          example: "paper → team",
          meaning: "Who may read which document",
          tone: "blue",
        },
        {
          at: at("c-rls", "Row-level"),
          name: "Row-level security",
          example: "decided for each row",
          meaning: "The database itself, no matter how you ask",
          tone: "green",
        },
        {
          at: at("c-tenant", "multi-tenancy"),
          name: "Multi-tenancy",
          example: "many companies, one program",
          meaning: "One never sees anything of the other",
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
          at: at("w-prompt", "request,"),
          left: "“Don't tell Jonas about money”",
          right: "A request, not a lock",
          tone: "red",
        },
        {
          at: at("w-rule", "never"),
          left: "What he may not see",
          right: "Never reaches the model",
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
          at: at("a-tell", "brings"),
          left: "Brings everything",
          right: "“Please don't look at the red ones”",
          tone: "red",
        },
        {
          at: at("a-throw", "throws"),
          left: "Throws the red ones away",
          right: "Often, you get nothing",
          tone: "amber",
        },
        {
          at: at("a-key", "keys"),
          left: "Has only the keys for your shelves",
          right: "Can't bring anything wrong",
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
          id: "q",
          x: 0,
          y: 40,
          w: 480,
          h: 130,
          tone: "blue",
          at: at("d-question", "question"),
          title: "Jonas's question",
          detail: "and who he is",
        },
        {
          id: "s",
          x: 600,
          y: 40,
          w: 480,
          h: 130,
          tone: "green",
          at: at("d-question", "searches,"),
          title: "The search",
          detail: "only his papers",
        },
        {
          id: "m",
          x: 1200,
          y: 40,
          w: 480,
          h: 130,
          tone: "violet",
          at: at("d-question", "writes."),
          title: "The model",
          detail: "knows only these three",
        },
        {
          id: "p",
          x: 1200,
          y: 390,
          w: 480,
          h: 130,
          tone: "red",
          at: at("d-three", "prompt,"),
          title: "Filter in the prompt",
          detail: "too late",
        },
        {
          id: "a",
          x: 600,
          y: 390,
          w: 480,
          h: 130,
          tone: "amber",
          at: at("d-three", "After"),
          title: "Filter after the search",
          detail: "safe, but bad",
        },
        {
          id: "w",
          x: 0,
          y: 390,
          w: 480,
          h: 130,
          tone: "blue",
          at: at("d-who", "sign-on."),
          title: "Sign-in",
          detail: "the ID token",
        },
      ]}
      edges={[
        { from: "q", to: "s", at: at("d-question", "searches,"), tone: "neutral" },
        { from: "s", to: "m", at: at("d-question", "writes."), tone: "neutral" },
        { from: "w", to: "q", at: at("d-who", "sign-on."), tone: "blue", exit: "top", enter: "bottom" },
      ]}
    />
  );
};

export const Code = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("k-nearest") - 8}>
        <Demo
          filename="setup.sql"
          from={1}
          to={6}
          focus={[
            { lines: [3], at: at("k-access", "table."), tone: "blue" },
            { lines: [5, 6], at: at("k-role", "user"), tone: "violet" },
          ]}
        />
      </Layer>
      <Layer at={at("k-nearest") - 8}>
        <Demo
          filename="main.py"
          from={17}
          to={19}
          focus={[{ lines: [18], at: at("k-nearest", "three"), tone: "amber" }]}
        />
      </Layer>
    </>
  );
};

export const Lines = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("l-inside") - 8}>
        <Demo
          filename="main.py"
          from={22}
          to={25}
          focus={[{ lines: [24, 25], at: at("l-after", "throw"), tone: "amber" }]}
        />
      </Layer>
      <Layer at={at("l-inside") - 8}>
        <Demo
          filename="main.py"
          from={28}
          to={33}
          focus={[
            { lines: [31], at: at("l-inside", "line"), tone: "green" },
            { lines: [32], at: at("l-inside", "sorting,"), tone: "blue" },
          ]}
        />
      </Layer>
    </>
  );
};

export const TerminalLeak = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={560}
      panes={[
        {
          title: "Terminal",
          plays: [
            { session: "leak", step: 0, at: at("t-leak") },
            { session: "after", step: 0, at: at("t-after") },
            { session: "inside", step: 0, at: at("t-inside") },
          ],
        },
      ]}
    />
  );
};

export const Policy = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("p-policy") - 8}>
        <Rows
          split={620}
          rows={[
            {
              at: at("p-forget", "ten"),
              left: "Ten queries, next month eleven",
              right: "One of them will forget the line",
              tone: "red",
            },
          ]}
        />
      </Layer>
      <Layer at={at("p-policy") - 8}>
        <Demo
          filename="policy.sql"
          from={1}
          to={8}
          focus={[
            { lines: [3, 4, 5, 6, 7, 8], at: at("p-policy", "policy"), tone: "green" },
            { lines: [6], at: at("p-setting", "setting"), tone: "amber" },
          ]}
        />
      </Layer>
    </>
  );
};

export const TerminalPolicy = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("t-both") - 8}>
        <Terminals
          height={420}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "policy", step: 0, at: at("t-policy") },
                { session: "policy", step: 1, at: at("t-policy", "query") },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={at("t-both") - 8}>
        <Terminals
          height={480}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "both", step: 0, at: at("t-both") },
                { session: "both", step: 1, at: at("t-both", "Maria") },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const MistakeOwner = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-owner", "owner"),
          left: "Connect as the owner",
          right: "The policy doesn't count",
          tone: "red",
        },
        {
          at: at("m-owner", "user,"),
          left: "The program's own user",
          right: "And test with that one",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeSet = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="main.py"
      from={36}
      to={39}
      focus={[
        { lines: [38], at: at("m-set", "setting"), tone: "red" },
        { lines: [38], at: at("m-set", "true"), tone: "green" },
      ]}
    />
  );
};

export const MistakeCopies = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-copies", "caches."),
          left: "A saved answer for Maria",
          right: "Jonas asks the same question",
          tone: "red",
        },
        {
          at: at("m-copies", "key"),
          left: "The key of the cache",
          right: "Question and teams",
          tone: "green",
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
        { at: at("e-task", "second"), text: "A second company, the same database" },
        { at: at("e-task", "management."), text: "It has a team “management”, too" },
        { at: at("e-task", "change,"), text: "What do you have to change?" },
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
          at: at("o-column", "column,"),
          left: "A column “tenant”",
          right: "In both tables, and in the policy",
          tone: "blue",
        },
        {
          at: at("o-token", "ID"),
          left: "From the ID token",
          right: "Never from the question or the address",
          tone: "violet",
        },
        {
          at: at("o-test", "test"),
          left: "A test that tries it",
          right: "The right answer: nothing",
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
        { at: at("s-one"), text: "What a person may not see never reaches the model" },
        { at: at("s-two"), text: "Filter inside the search" },
        { at: at("s-three"), text: "And let the database guard it" },
      ]}
      next="Connecting enterprise systems"
      nextAt={at("s-next", "systems")}
    />
  );
};
