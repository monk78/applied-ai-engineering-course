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
      <EpisodeTitle kicker="Phase 7, episode 4" title="Secrets management" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            { at: at("i-file", "password."), left: ".env", right: "On how many computers?", tone: "amber" },
            {
              at: at("i-who", "change"),
              left: "Change it?",
              right: "Nobody knows what would break",
              tone: "red",
            },
            {
              at: at("i-plan", "place."),
              left: "Today",
              right: "One safe place, and a change while running",
              tone: "green",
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
          at: at("c-secret", "secret"),
          name: "Secret",
          example: "password, API key, certificate",
          meaning: "Everything that opens a door",
          tone: "red",
        },
        {
          at: at("c-manager", "manager"),
          name: "Secrets manager",
          example: "OpenBao, Vault, AWS Secrets Manager",
          meaning: "A safe that writes down who asked",
          tone: "blue",
        },
        {
          at: at("c-least", "Least"),
          name: "Least privilege",
          example: "read, and only this path",
          meaning: "Only what you really need",
          tone: "green",
        },
        {
          at: at("c-rotation", "rotation"),
          name: "Rotation",
          example: "old password → new password",
          meaning: "An old copy is worth nothing",
          tone: "amber",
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
          at: at("w-copy", "copied."),
          left: "A file",
          right: "Gets copied, and you never notice",
          tone: "red",
        },
        {
          at: at("w-env", "Environment"),
          left: "Environment variables",
          right: "Better, but some tools send them along",
          tone: "amber",
        },
        {
          at: at("w-change", "ten"),
          left: "Ten programs",
          right: "Ten places to change, so nobody does it",
          tone: "red",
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
          at: at("a-cabinet", "cabinet,"),
          left: "The key cabinet",
          right: "The secrets manager",
          tone: "blue",
        },
        {
          at: at("a-card", "card."),
          left: "The card of the cleaner",
          right: "Some rooms, not the safe",
          tone: "green",
        },
        {
          at: at("a-lost", "block"),
          left: "A lost card",
          right: "Block it, and make a new one",
          tone: "amber",
        },
      ]}
    />
  );
};
export const Architecture = () => {
  const { at, end } = useCues();
  return (
    <Diagram
      width={STAGE.width}
      height={500}
      nodes={[
        {
          id: "s",
          x: 640,
          y: 0,
          w: 400,
          h: 130,
          title: "Store",
          detail: "OpenBao",
          tone: "blue",
          at: at("r-store", "store."),
          active: [[at("r-store", "store."), end("r-store")]],
        },
        {
          id: "a",
          x: 0,
          y: 190,
          w: 340,
          h: 130,
          title: "api",
          detail: "may read",
          tone: "green",
          at: at("r-api"),
        },
        {
          id: "r",
          x: 1340,
          y: 190,
          w: 340,
          h: 130,
          title: "rotate",
          detail: "may read and write",
          tone: "amber",
          at: at("r-rotator", "program"),
        },
        {
          id: "d",
          x: 640,
          y: 370,
          w: 400,
          h: 130,
          title: "Database",
          tone: "violet",
          at: at("r-db", "database."),
        },
      ]}
      edges={[
        { from: "a", to: "s", at: at("r-api", "asks"), tone: "green", exit: "top", enter: "left" },
        { from: "a", to: "d", at: at("r-db", "database."), tone: "violet", exit: "bottom", enter: "left" },
        { from: "r", to: "s", at: at("r-rotator", "both"), tone: "amber", exit: "top", enter: "right" },
        { from: "r", to: "d", at: at("r-rotator", "both"), tone: "amber", exit: "bottom", enter: "right" },
      ]}
    />
  );
};
export const CodePolicy = () => {
  const { at } = useCues();
  const rot = at("b-rotator");
  const token = at("b-token");
  return (
    <>
      <Layer at={4} until={token}>
        <Demo
          filename="api.hcl"
          from={1}
          to={3}
          height={240}
          focus={[
            { lines: [1], at: at("b-path", "one"), tone: "green" },
            { lines: [2], at: at("b-path", "all."), tone: "blue" },
          ]}
        />
      </Layer>
      <Layer at={rot} until={token}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 270 }}>
          <Demo
            filename="rotator.hcl"
            from={1}
            to={3}
            height={240}
            focus={[{ lines: [2], at: at("b-rotator", "write"), tone: "amber" }]}
          />
        </div>
      </Layer>
      <Layer at={token}>
        <Demo
          filename="compose.yaml"
          from={1}
          to={12}
          focus={[{ lines: [10, 11, 12], at: at("b-token", "Docker,"), tone: "violet" }]}
        />
      </Layer>
    </>
  );
};
export const LinesRead = () => {
  const { at } = useCues();
  const ev = at("l-event");
  const key = at("l-key");
  return (
    <>
      <Layer at={4} until={ev}>
        <Demo
          filename="assistant/secret_store.py"
          from={5}
          to={14}
          focus={[
            { lines: [5, 6, 7, 8], at: at("l-client", "ordinary"), tone: "blue" },
            { lines: [7], at: at("l-client", "token"), tone: "amber" },
            { lines: [11, 12, 13, 14], at: at("l-read"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={ev} until={key}>
        <Demo
          filename="assistant/models.py"
          from={10}
          to={15}
          focus={[
            { lines: [13, 14], at: at("l-event", "opens"), tone: "violet" },
            { lines: [15], at: at("l-fresh"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={key}>
        <Demo
          filename="assistant/llm.py"
          from={8}
          to={11}
          height={330}
          focus={[{ lines: [10], at: key + 6, tone: "green" }]}
        />
      </Layer>
    </>
  );
};
export const LinesRotate = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="assistant/rotate.py"
      from={8}
      to={16}
      focus={[
        { lines: [8], at: at("m-new", "long,"), tone: "blue" },
        { lines: [10], at: at("m-alter"), tone: "amber" },
        { lines: [11, 12, 13, 14], at: at("m-alter", "close"), tone: "red" },
        { lines: [15], at: at("m-write"), tone: "green" },
      ]}
    />
  );
};
export const TerminalPolicy = () => {
  const { at } = useCues();
  const peek = at("t-peek");
  return (
    <>
      <Layer at={4} until={peek}>
        <Terminals
          height={330}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "policy", step: 0, at: at("t-policy", "save") },
                { session: "policy", step: 1, at: at("t-policy", "token") },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={peek}>
        <Terminals
          height={430}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "peek", step: 0, at: peek + 4 },
                { session: "peek", step: 1, at: at("t-forbidden") },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};
export const TerminalRotate = () => {
  const { at } = useCues();
  const old = at("u-old");
  return (
    <>
      <Layer at={4} until={old}>
        <Terminals
          height={430}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "rotate", step: 0, at: at("u-rotate") },
                { session: "rotate", step: 1, at: at("u-works") },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={old}>
        <Terminals
          height={400}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "rotate", step: 2, at: old + 4 },
                { session: "peek2", at: at("u-long") },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};
export const MistakeLog = () => {
  const { at } = useCues();
  return (
    <Rows
      split={760}
      rows={[
        {
          at: at("x-log", "print"),
          left: "print(settings)",
          right: "The password is in the log",
          tone: "red",
        },
        {
          at: at("x-type", "SecretStr."),
          left: "password: SecretStr",
          right: "Only shows stars",
          tone: "green",
        },
      ]}
    />
  );
};
export const MistakeOne = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("y-one", "share"),
          left: "One key for everything",
          right: "Stolen once, everything is open",
          tone: "red",
        },
        {
          at: at("y-each", "each"),
          left: "One key per program",
          right: "And you see who it was",
          tone: "green",
        },
        {
          at: at("y-each", "tests"),
          left: "Tests and production",
          right: "Never the same key",
          tone: "green",
        },
      ]}
    />
  );
};
export const MistakeDelete = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("z-delete", "delete"),
          left: "Delete the page",
          right: "Somebody may have copied it",
          tone: "red",
        },
        {
          at: at("z-rotate", "changed."),
          left: "Change the key",
          right: "Always, and at once",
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
        { at: at("e-gap", "gap."), text: "The gap: the database knows it, the store doesn't" },
        { at: at("e-task"), text: "Change the password without this gap" },
        { at: at("e-pause", "hint:"), text: "Hint: a database can have more than one user" },
      ]}
      pauseAt={at("e-pause", "Pause")}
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
          at: at("o-two", "two"),
          left: "The application uses blue",
          right: "Green gets a new password",
          tone: "blue",
        },
        {
          at: at("o-switch", "store."),
          left: "The store says green",
          right: "New connections use green",
          tone: "green",
        },
        { at: at("o-next"), left: "Next time", right: "The other way around", tone: "violet" },
      ]}
    />
  );
};
export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("v-one"), text: "One safe place, asked when needed" },
        { at: at("v-two"), text: "Everybody gets only what they need" },
        { at: at("v-two", "password"), text: "Easy to change means changed often" },
      ]}
      next="CI/CD"
      nextAt={at("v-next", "machine")}
    />
  );
};
