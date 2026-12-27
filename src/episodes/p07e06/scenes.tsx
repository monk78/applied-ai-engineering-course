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
      <EpisodeTitle kicker="Phase 7, episode 6" title="Load balancing and zero-downtime releases" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-gap", "error."),
              left: "During the release",
              right: "Errors for some seconds",
              tone: "amber",
            },
            {
              at: at("i-one", "one"),
              left: "Only one API",
              right: "It crashes, and everything is gone",
              tone: "red",
            },
            {
              at: at("i-plan", "two"),
              left: "Today",
              right: "Two of them, and nobody notices a release",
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
          at: at("c-horizontal"),
          name: "Horizontal scaling",
          example: "api-1, api-2",
          meaning: "Several equal instances, side by side",
          tone: "blue",
        },
        {
          at: at("c-balancer", "balancer"),
          name: "Load balancer",
          example: "nginx: upstream",
          meaning: "Shares the requests between them",
          tone: "violet",
        },
        {
          at: at("c-rolling", "rolling"),
          name: "Rolling release",
          example: "api-1, then api-2",
          meaning: "One after the other",
          tone: "green",
        },
        {
          at: at("c-rollback", "rollback"),
          name: "Rollback",
          example: "v3 → v2",
          meaning: "The quick way back",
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
          at: at("w-state", "mustn't"),
          left: "An instance",
          right: "Remembers nothing itself",
          tone: "blue",
        },
        {
          at: at("w-ours", "database,"),
          left: "Our data",
          right: "In the database, and in a shared volume",
          tone: "green",
        },
        {
          at: at("w-server", "storage"),
          left: "On several servers",
          right: "A storage service for the files",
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
          at: at("a-queue", "shorter"),
          left: "Two checkouts",
          right: "You're sent to the shorter queue",
          tone: "blue",
        },
        {
          at: at("a-change", "finish"),
          left: "One cashier goes home",
          right: "Nobody new, but the last ones may pay",
          tone: "amber",
        },
        {
          at: at("a-new", "ready,"),
          left: "The next one is ready",
          right: "Only then, the other one may go",
          tone: "green",
        },
      ]}
    />
  );
};
export const Architecture = () => {
  const { at } = useCues();
  const one = at("r-first", "stop");
  const oneNew = at("r-health", "starts");
  const oneOk = at("r-health", "green.");
  const two = at("r-second", "same");
  const twoOk = at("r-second", "two.");
  const box = (
    id: string,
    y: number,
    state: { from: number; until?: number; title: string; tone: "blue" | "red" | "amber" | "green" }[],
  ) =>
    state.map((s, i) => (
      <Layer key={id + i} at={s.from} until={s.until}>
        <div style={{ position: "absolute", left: 1160, top: y, width: 520 }}>
          <Rows split={250} rowHeight={150} rows={[{ at: s.from, left: id, right: s.title, tone: s.tone }]} />
        </div>
      </Layer>
    ));
  return (
    <>
      <Diagram
        width={STAGE.width}
        height={500}
        nodes={[
          { id: "v", x: 0, y: 185, w: 280, h: 130, title: "Visitors", tone: "blue", at: 6 },
          {
            id: "n",
            x: 520,
            y: 185,
            w: 330,
            h: 130,
            title: "Nginx",
            detail: "load balancer",
            tone: "violet",
            at: at("r-two", "Nginx,"),
          },
          { id: "x", x: 1160, y: 40, w: 20, h: 150, title: "", tone: "blue", at: at("r-two", "two") },
          { id: "y", x: 1160, y: 310, w: 20, h: 150, title: "", tone: "blue", at: at("r-two", "two") },
        ]}
        edges={[
          { from: "v", to: "n", at: at("r-two", "Nginx,"), tone: "blue" },
          { from: "n", to: "x", at: at("r-two", "two"), tone: "blue", exit: "right", enter: "left" },
          { from: "n", to: "y", at: at("r-two", "two"), tone: "blue", exit: "right", enter: "left" },
        ]}
      />
      {box("api-1", 40, [
        { from: at("r-two", "two"), until: one, title: "v1", tone: "blue" },
        { from: one, until: oneNew, title: "stopped", tone: "red" },
        { from: oneNew, until: oneOk, title: "v2 starts", tone: "amber" },
        { from: oneOk, title: "v2, healthy", tone: "green" },
      ])}
      {box("api-2", 310, [
        { from: at("r-two", "two"), until: two, title: "v1", tone: "blue" },
        { from: two, until: twoOk, title: "v2 starts", tone: "amber" },
        { from: twoOk, title: "v2, healthy", tone: "green" },
      ])}
    </>
  );
};
export const CodeNginx = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="nginx.conf"
      from={1}
      to={8}
      focus={[
        { lines: [3, 4, 5, 6, 7, 8], at: at("b-upstream", "upstream."), tone: "blue" },
        { lines: [5], at: at("b-least"), tone: "violet" },
        { lines: [6, 7], at: at("b-fail"), tone: "amber" },
        { lines: [1, 6, 7], at: at("b-resolve"), tone: "green" },
      ]}
    />
  );
};
export const LinesRelease = () => {
  const { at } = useCues();
  const g = at("l-grace");
  return (
    <>
      <Layer at={4} until={g}>
        <Demo
          filename="release.sh"
          from={2}
          to={16}
          focus={[
            { lines: [2, 3, 4], at: at("l-old"), tone: "blue" },
            { lines: [5, 7, 8, 9], at: at("l-loop"), tone: "green" },
            { lines: [10, 11, 12, 13], at: at("l-back"), tone: "red" },
          ]}
        />
      </Layer>
      <Layer at={g}>
        <Demo
          filename="compose.yaml"
          from={12}
          to={20}
          focus={[{ lines: [14], at: at("l-grace", "two"), tone: "amber" }]}
        />
      </Layer>
    </>
  );
};
export const LinesLoad = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="load.py"
      from={11}
      to={21}
      focus={[
        { lines: [14, 16, 20], at: at("m-visitor", "Each"), tone: "blue" },
        { lines: [17], at: at("m-count", "count"), tone: "green" },
        { lines: [18, 19], at: at("m-count", "wrong,"), tone: "red" },
      ]}
    />
  );
};
export const TerminalGap = () => {
  const { at } = useCues();
  const gap = at("t-gap");
  const roll = at("t-rolling");
  return (
    <>
      <Layer at={4} until={gap}>
        <Terminals
          height={400}
          panes={[{ title: "Terminal", plays: [{ session: "both", at: at("t-both") }] }]}
        />
      </Layer>
      <Layer at={gap} until={roll}>
        <Terminals height={400} panes={[{ title: "Terminal", plays: [{ session: "gap", at: gap + 4 }] }]} />
      </Layer>
      <Layer at={roll}>
        <Terminals
          height={460}
          panes={[{ title: "Terminal", plays: [{ session: "release", at: roll + 4 }] }]}
        />
      </Layer>
    </>
  );
};
export const TerminalBroken = () => {
  const { at } = useCues();
  const back = at("u-rollback");
  return (
    <>
      <Layer at={4} until={back}>
        <Terminals
          height={420}
          panes={[{ title: "Terminal", plays: [{ session: "broken", at: at("u-broken", "What") }] }]}
        />
      </Layer>
      <Layer at={back}>
        <Terminals
          height={400}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "rollback", step: 0, at: at("u-rollback", "release") - 20 },
                { session: "rollback", step: 1, at: at("u-rollback", "registry,") },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};
export const MistakeHealth = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("x-model", "asks"),
          left: "Health asks the model",
          right: "The model is slow, all are unhealthy",
          tone: "red",
        },
        {
          at: at("x-self", "only"),
          left: "Health asks itself",
          right: "Only what a restart could repair",
          tone: "green",
        },
      ]}
    />
  );
};
export const MistakeMemory = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("y-memory", "variable."),
          left: "conversations = {}",
          right: "Instance two doesn't know you",
          tone: "red",
        },
        {
          at: at("y-db", "database."),
          left: "In the database",
          right: "Every instance knows you",
          tone: "green",
        },
      ]}
    />
  );
};
export const MistakeBack = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        { at: at("z-back", "can't."), left: "Old code, new tables", right: "No way back", tone: "red" },
        {
          at: at("z-both", "both"),
          left: "Every migration",
          right: "Works with the old and the new version",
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
        { at: at("e-task", "three"), text: "Can we simply start three workers?" },
        { at: at("e-think"), text: "Two workers look for a job at the same moment" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};
export const Solution = () => {
  const { at } = useCues();
  const s = at("o-scale");
  return (
    <>
      <Layer at={4} until={s}>
        <Demo
          filename="assistant/worker.py"
          from={16}
          to={25}
          focus={[{ lines: [23], at: at("o-yes", "lock."), tone: "green" }]}
        />
      </Layer>
      <Layer at={s}>
        <Terminals
          height={400}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "workers", step: 0, at: s + 4 },
                { session: "workers", step: 1, at: at("o-scale", "moment") },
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
        { at: at("v-one"), text: "Equal instances that remember nothing themselves" },
        { at: at("v-two"), text: "One after the other, and wait for the health check" },
        { at: at("v-two", "way"), text: "Always know your way back" },
      ]}
      next="Observability"
      nextAt={at("v-next", "visible.")}
    />
  );
};
