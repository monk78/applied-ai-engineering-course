import { AbsoluteFill } from "remotion";
import {
  Cards,
  Demo,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
  Layer,
  Phrases,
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
      <EpisodeTitle kicker="Phase 10, episode 6" title="Launch and review" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-hook", "live"),
              left: "Episode 93, the last one",
              right: "Our assistant goes live",
              tone: "green",
            },
            {
              at: at("i-monday", "nine,"),
              left: "Monday at nine",
              right: "Everybody comes at the same time",
              tone: "amber",
            },
            {
              at: at("i-plan", "start"),
              left: "Today",
              right: "Start it, break it, repair it: version 1.0",
              tone: "blue",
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
          at: at("c-load", "test."),
          name: "Load test",
          example: "many people at once",
          meaning: "How long do they wait?",
          tone: "blue",
        },
        {
          at: at("c-calm", "normal"),
          name: "A normal day",
          example: "80 people",
          meaning: "Has to feel good",
          tone: "green",
        },
        {
          at: at("c-storm", "storm,"),
          name: "A storm",
          example: "600 people",
          meaning: "How does it break?",
          tone: "red",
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
          at: at("w-everything", "lift"),
          left: "A full lift",
          right: "Beeps, and stays where it is",
          tone: "green",
        },
        {
          at: at("w-software", "limit"),
          left: "Software without a limit",
          right: "Everybody gets in, nobody moves",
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
          at: at("a-full", "waiter"),
          left: "“Sorry, we're full”",
          right: "“Please come back in ten minutes”",
          tone: "green",
        },
        {
          at: at("a-bad", "everybody"),
          left: "Everybody comes in",
          right: "Nobody gets any food",
          tone: "red",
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
      height={560}
      nodes={[
        {
          id: "d",
          x: 220,
          y: 200,
          w: 360,
          h: 130,
          tone: "blue",
          at: at("d-setup", "database,"),
          title: "Database",
          detail: "starts first",
        },
        {
          id: "s",
          x: 220,
          y: 0,
          w: 360,
          h: 120,
          tone: "amber",
          at: at("d-setup", "migrations."),
          title: "Migrations",
          detail: "run once, and stop",
        },
        {
          id: "a",
          x: 660,
          y: 40,
          w: 360,
          h: 130,
          tone: "green",
          at: at("d-api", "API"),
          title: "API",
          detail: "our image",
        },
        {
          id: "w",
          x: 660,
          y: 380,
          w: 360,
          h: 130,
          tone: "green",
          at: at("d-api", "worker"),
          title: "Worker",
          detail: "the same image",
        },
        {
          id: "m",
          x: 1100,
          y: 220,
          w: 360,
          h: 130,
          tone: "violet",
          at: at("d-model", "model"),
          title: "Language model",
          detail: "on the same server",
        },
        {
          id: "n",
          x: 1100,
          y: 40,
          w: 360,
          h: 130,
          tone: "neutral",
          at: at("d-front", "Nginx"),
          title: "Nginx",
          detail: "HTTPS and login",
        },
      ]}
      edges={[
        { from: "s", to: "d", at: at("d-setup", "migrations."), tone: "amber", exit: "bottom", enter: "top" },
        { from: "a", to: "m", at: at("d-model", "model"), tone: "violet", exit: "bottom", enter: "left" },
        { from: "n", to: "a", at: at("d-front", "Nginx"), tone: "neutral", exit: "left", enter: "right" },
        { from: "w", to: "m", at: at("d-model", "model"), tone: "violet" },
        { from: "d", to: "w", at: at("d-api", "worker"), tone: "green", exit: "bottom", enter: "left" },
        { from: "d", to: "a", at: at("d-api", "API"), tone: "green" },
      ]}
    />
  );
};

export const LoadCode = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="load_test.py"
      from={12}
      to={24}
      focus={[
        { lines: [12], at: at("l-people", "Researcher,"), tone: "blue" },
        { lines: [22], at: at("l-task", "searches,"), tone: "violet" },
        { lines: [13], at: at("l-task", "reads"), tone: "green" },
        { lines: [23, 24], at: at("l-task", "write"), tone: "amber" },
      ]}
    />
  );
};

export const Doctor = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("l-remember", "restarted.")}>
        <Demo
          filename="load_test.py"
          from={27}
          to={33}
          focus={[
            { lines: [28], at: at("l-doctor", "exactly"), tone: "blue" },
            { lines: [29], at: at("l-doctor", "second,"), tone: "violet" },
            { lines: [33], at: at("l-doctor", "ask"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={at("l-remember", "restarted.")}>
        <Phrases lines={[{ at: at("l-remember", "restarted."), text: "No answer? Restart!", tone: "red" }]} />
      </Layer>
    </>
  );
};

export const Deploy = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("t-upload") - 8}>
        <Terminals
          height={330}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "deploy", step: 0, at: at("t-up") },
                { session: "deploy", step: 1, at: at("t-up", "starts") },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={at("t-upload") - 8} until={at("t-ask") - 8}>
        <Terminals
          height={330}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "upload", step: 1, at: at("t-upload") - 8 },
                { session: "upload", step: 2, at: at("t-upload", "And") },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={at("t-ask") - 8}>
        <Terminals
          height={600}
          panes={[{ title: "Terminal", plays: [{ session: "first", step: 0, at: at("t-ask") - 8 }] }]}
        />
      </Layer>
    </>
  );
};

export const Calm = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={260}
      panes={[{ title: "Terminal", plays: [{ session: "calm", step: 0, at: at("q-calm", "eighty") }] }]}
    />
  );
};

export const Storm = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("s-why")}>
        <Terminals
          height={260}
          panes={[{ title: "Terminal", plays: [{ session: "storm", step: 0, at: at("s-storm", "Six") }] }]}
        />
      </Layer>
      <Layer at={at("s-why")}>
        <Phrases
          lines={[
            { at: at("s-why", "ten"), text: "The database: 10 milliseconds", tone: "green" },
            { at: at("s-why", "eighteen"), text: "The model: 18 questions per second", tone: "red" },
            { at: at("s-why", "block"), text: "All the others block the door", tone: "amber" },
          ]}
        />
      </Layer>
    </>
  );
};

export const Fix = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("f-run") - 8}>
        <Demo
          filename="assistant/main.py"
          from={93}
          to={105}
          focus={[
            { lines: [93], at: at("f-places", "twenty"), tone: "blue" },
            { lines: [97, 98], at: at("f-places", "once:"), tone: "red" },
            { lines: [99, 100, 101, 102], at: at("f-return", "gives"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={at("f-run") - 8}>
        <Terminals
          height={330}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "fixed", step: 0, at: at("f-run") - 8 },
                { session: "fixed", step: 1, at: at("f-run", "storm") },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const Release = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("v-open") - 8}>
        <Demo
          filename="docs/review.md"
          from={3}
          to={9}
          focus={[
            { lines: [5, 6, 7, 8, 9], at: at("v-review", "Five"), tone: "blue" },
            { lines: [6, 7], at: at("v-review", "test,"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={at("v-open") - 8} until={at("v-tag") - 8}>
        <Demo
          filename="docs/review.md"
          from={11}
          to={15}
          focus={[{ lines: [13], at: at("v-open", "isn't"), tone: "amber" }]}
        />
      </Layer>
      <Layer at={at("v-tag") - 8}>
        <Terminals
          height={330}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "release", step: 0, at: at("v-tag") - 8 },
                { session: "release", step: 1, at: at("v-tag", "And") },
                { session: "release", step: 2, at: at("v-tag", "Git,") },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const MistakeEnd = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-end", "end."),
          left: "“We've launched, we're done”",
          right: "On Monday, the real questions come",
          tone: "red",
        },
        {
          at: at("m-end", "numbers"),
          left: "The first week",
          right: "Numbers every day, and talk to people",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeFar = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        { at: at("m-far", "attack."), left: "A load test at noon", right: "That's an attack", tone: "red" },
        { at: at("m-far", "copy,"), left: "A copy, or at night", right: "And tell everybody", tone: "green" },
      ]}
    />
  );
};

export const MistakeMore = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-more", "breaks"),
          left: "A bigger server",
          right: "Breaks at 40 instead of 18",
          tone: "red",
        },
        { at: at("m-more", "First"), left: "First the limit", right: "Then the server", tone: "green" },
      ]}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-task", "real"), text: "Find a real problem, near you" },
        { at: at("e-first", "Talk"), text: "Talk to people, and measure how long it takes today" },
        { at: at("e-first", "five"), text: "Five requirements on one page" },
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
          at: at("o-solution", "uses"),
          left: "Somebody uses it",
          right: "Without being asked",
          tone: "green",
        },
        {
          at: at("o-solution", "number"),
          left: "You can say what's better",
          right: "With a number",
          tone: "blue",
        },
        {
          at: at("o-solution", "can't"),
          left: "You know what it can't do",
          right: "And you say so",
          tone: "amber",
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
        {
          at: at("z-now", "built"),
          text: "You've built an assistant that plans, asks, shows its sources and keeps secrets",
        },
        { at: at("z-more", "change."), text: "The tools will change" },
        { at: at("z-more", "understand"), text: "Understand, measure, start small, be honest" },
      ]}
      next="Build something!"
      nextAt={at("z-bye", "now,")}
    />
  );
};
