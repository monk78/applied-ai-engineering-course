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
      <EpisodeTitle kicker="Phase 7, episode 5" title="CI/CD" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-friday", "forget"),
              left: "Friday, by hand",
              right: "Only one line, so no tests",
              tone: "amber",
            },
            {
              at: at("i-monday", "broken."),
              left: "Monday",
              right: "Broken, and which version is it?",
              tone: "red",
            },
            { at: at("i-plan", "machine"), left: "Today", right: "A machine takes over", tone: "green" },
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
          at: at("c-git", "Git."),
          name: "Git, commit",
          example: "git commit -m 'First version'",
          meaning: "One saved step, with its own number",
          tone: "amber",
        },
        {
          at: at("c-ci", "CI"),
          name: "CI",
          example: "push → test",
          meaning: "Every change is checked",
          tone: "blue",
        },
        {
          at: at("c-cd", "CD"),
          name: "CD",
          example: "green → server",
          meaning: "Checked changes are released",
          tone: "green",
        },
        {
          at: at("c-registry", "registry"),
          name: "Container registry",
          example: "docker push, docker pull",
          meaning: "A warehouse for images",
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
          at: at("w-forget", "machine"),
          left: "Every step, every time",
          right: "A machine never forgets",
          tone: "blue",
        },
        {
          at: at("w-small", "small"),
          left: "Small changes",
          right: "Only a few lines to search",
          tone: "green",
        },
        { at: at("w-who", "know"), left: "What's running?", right: "This commit", tone: "violet" },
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
          at: at("a-line", "station,"),
          left: "From station to station",
          right: "Test, build, release",
          tone: "blue",
        },
        { at: at("a-stop", "stops."), left: "One check fails", right: "The line stops", tone: "red" },
        {
          at: at("a-label", "number."),
          left: "Every part has a number",
          right: "The commit",
          tone: "violet",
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
          id: "g",
          x: 0,
          y: 60,
          w: 330,
          h: 130,
          title: "Git server",
          detail: "git push",
          tone: "amber",
          at: at("r-push", "Git"),
        },
        {
          id: "t",
          x: 520,
          y: 60,
          w: 330,
          h: 130,
          title: "Job 1: test",
          detail: "red: it ends here",
          tone: "blue",
          at: at("r-test", "job,"),
          active: [[at("r-test", "tests."), end("r-test")]],
        },
        {
          id: "b",
          x: 1040,
          y: 60,
          w: 400,
          h: 130,
          title: "Job 2: release",
          detail: "assistant:<commit>",
          tone: "green",
          at: at("r-build", "job"),
          active: [[at("r-build", "job"), end("r-build")]],
        },
        {
          id: "r",
          x: 1040,
          y: 350,
          w: 400,
          h: 130,
          title: "Registry",
          detail: "all images",
          tone: "violet",
          at: at("r-registry", "registry."),
        },
        {
          id: "s",
          x: 520,
          y: 350,
          w: 330,
          h: 130,
          title: "Our server",
          detail: "gets the image",
          tone: "green",
          at: at("r-server", "server:"),
        },
      ]}
      edges={[
        { from: "g", to: "t", at: at("r-test"), tone: "amber" },
        { from: "t", to: "b", at: at("r-build", "green,"), tone: "green", label: "green" },
        { from: "b", to: "r", at: at("r-registry", "puts"), tone: "violet", exit: "bottom", enter: "top" },
        { from: "r", to: "s", at: at("r-server", "version."), tone: "violet", exit: "left", enter: "right" },
      ]}
    />
  );
};
export const CodeWorkflow = () => {
  const { at } = useCues();
  return (
    <Demo
      filename=".github/workflows/release.yaml"
      from={1}
      to={16}
      focus={[
        { lines: [2, 3, 4], at: at("b-on"), tone: "blue" },
        { lines: [7], at: at("b-image"), tone: "violet" },
        { lines: [13, 14, 15, 16], at: at("b-steps", "four"), tone: "green" },
      ]}
    />
  );
};
export const LinesRelease = () => {
  const { at } = useCues();
  return (
    <Demo
      filename=".github/workflows/release.yaml"
      from={18}
      to={27}
      focus={[
        { lines: [19], at: at("l-needs"), tone: "amber" },
        { lines: [23], at: at("l-login"), tone: "red" },
        { lines: [24, 25], at: at("l-build"), tone: "violet" },
        { lines: [26, 27], at: at("l-ssh"), tone: "green" },
      ]}
    />
  );
};
export const LinesServer = () => {
  const { at } = useCues();
  const m = at("m-migrate");
  const w = at("m-migrate", "waits") - 20;
  return (
    <>
      <Layer at={4} until={m}>
        <Demo
          filename="release.sh"
          from={1}
          to={6}
          focus={[
            { lines: [3, 4], at: at("m-remember", "writes"), tone: "amber" },
            { lines: [5], at: at("m-remember", "gets"), tone: "violet" },
            { lines: [6], at: at("m-remember", "starts"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={m} until={w}>
        <Demo
          filename="compose.yaml"
          from={37}
          to={43}
          focus={[{ lines: [40], at: at("m-migrate", "container"), tone: "amber" }]}
        />
      </Layer>
      <Layer at={w}>
        <Demo
          filename="compose.yaml"
          from={45}
          to={52}
          focus={[{ lines: [50, 51, 52], at: w + 6, tone: "green" }]}
        />
      </Layer>
    </>
  );
};
export const TerminalFirst = () => {
  const { at } = useCues();
  const place = at("t-place", "GitHub,");
  const label = at("t-label");
  return (
    <>
      <Layer at={4} until={place}>
        <Terminals
          height={480}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "init", at: at("t-git") - 6 },
                { session: "commit", step: 0, at: at("t-git", "make") - 10 },
                { session: "commit", step: 1, at: at("t-git", "save") - 10 },
                { session: "commit", step: 2, at: at("t-git", "push") - 10 },
                { session: "commit", step: 3, at: at("t-place", "Git") - 10 },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={place} until={label}>
        <Browser
          height={540}
          pages={[
            { image: "images/p07e05/green.png", url: "http://git.example.com:3000/anna/assistant", at: 0 },
          ]}
        />
      </Layer>
      <Layer at={label}>
        <Terminals
          height={520}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "release", step: 0, at: label + 4 },
                { session: "release", step: 1, at: at("t-label", "version") - 20 },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};
export const TerminalRed = () => {
  const { at } = useCues();
  const red = at("u-red");
  const still = at("u-still");
  return (
    <>
      <Layer at={4} until={red}>
        <Terminals
          height={400}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "mistake", step: 0, at: at("u-mistake") + 4 },
                { session: "mistake", step: 1, at: at("u-mistake", "throw") - 10 },
                { session: "mistake", step: 2, at: at("u-mistake", "chunks,") },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={red} until={still}>
        <Browser
          height={540}
          pages={[
            { image: "images/p07e05/red.png", url: "http://git.example.com:3000/anna/assistant", at: 0 },
          ]}
        />
      </Layer>
      <Layer at={still}>
        <Terminals
          height={330}
          panes={[{ title: "Terminal", plays: [{ session: "still", at: still + 4 }] }]}
        />
      </Layer>
    </>
  );
};
export const TerminalMigration = () => {
  const { at } = useCues();
  const push = at("v-push");
  const log = at("v-log");
  return (
    <>
      <Layer at={4} until={push}>
        <Terminals
          height={540}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "repair", at: at("v-revert") },
                { session: "feature", step: 0, at: at("v-revert", "opposite.") - 20 },
                { session: "feature", step: 1, at: at("v-revert", "something") - 20 },
                { session: "feature", step: 2, at: at("v-revert", "column") },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={push} until={log}>
        <Browser
          height={540}
          pages={[
            { image: "images/p07e05/all.png", url: "http://git.example.com:3000/anna/assistant", at: 0 },
          ]}
        />
      </Layer>
      <Layer at={log}>
        <Terminals
          height={540}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "migrated", step: 0, at: log + 4 },
                { session: "migrated", step: 2, at: at("v-log", "From") },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};
export const MistakeColumn = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("x-remove", "removes"),
          left: "Remove a column",
          right: "The old version still needs it",
          tone: "red",
        },
        { at: at("x-steps", "First,"), left: "Release 1", right: "The code stops using it", tone: "green" },
        { at: at("x-steps", "later,"), left: "Release 2", right: "The column goes", tone: "green" },
      ]}
    />
  );
};
export const MistakeLatest = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        { at: at("y-latest", "label"), left: "assistant:latest", right: "Which one is that?", tone: "red" },
        { at: at("y-number", "number"), left: "assistant:<commit>", right: "Always unique", tone: "green" },
      ]}
    />
  );
};
export const MistakeSlow = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        { at: at("z-slow", "forty"), left: "40 minutes", right: "People find ways around it", tone: "red" },
        { at: at("z-fast", "under"), left: "Under 10 minutes", right: "Fast checks first", tone: "green" },
        { at: at("z-fast", "real"), left: "With a real model", right: "At night", tone: "blue" },
      ]}
    />
  );
};
export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-task", "test"), text: "Test every branch, but release only main" },
        { at: at("e-hint", "hint:"), text: "Hint: the event pull_request" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};
export const Solution = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="solution.yaml"
      from={1}
      to={13}
      focus={[
        { lines: [5], at: at("o-on"), tone: "blue" },
        { lines: [13], at: at("o-if"), tone: "green" },
      ]}
    />
  );
};
export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("q-one"), text: "Every change is checked, red stops everything" },
        { at: at("q-two"), text: "An image carries the number of its commit" },
        { at: at("q-two", "migrations"), text: "Migrations run before the new version" },
      ]}
      next="Load balancing and zero-downtime releases"
      nextAt={at("q-next", "Next")}
    />
  );
};
