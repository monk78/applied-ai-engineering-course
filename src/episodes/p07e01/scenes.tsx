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
  Reveal,
  Rows,
  Terminals,
} from "../../components";
import { useCues } from "../../lib/scene";
import { STAGE } from "../../theme/tokens";

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 7, episode 1" title="Packaging with Docker" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            { at: at("i-works", "computer."), left: "My computer", right: "It works", tone: "green" },
            {
              at: at("i-other", "server"),
              left: "A server",
              right: "Another Python, other libraries",
              tone: "red",
            },
            { at: at("i-plan", "box."), left: "One box", right: "The same everywhere", tone: "blue" },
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
          at: at("c-image", "image"),
          name: "Image",
          example: "assistant:latest",
          meaning: "A finished box. A container is a running copy",
          tone: "blue",
        },
        {
          at: at("c-file", "Dockerfile."),
          name: "Dockerfile",
          example: "FROM, COPY, RUN",
          meaning: "The recipe for an image",
          tone: "violet",
        },
        {
          at: at("c-layer", "layer."),
          name: "Layer",
          example: "RUN uv sync",
          meaning: "One line, remembered by Docker",
          tone: "amber",
        },
        {
          at: at("c-compose", "Compose,"),
          name: "Compose",
          example: "compose.yaml",
          meaning: "Several containers together",
          tone: "green",
        },
      ]}
    />
  );
};
export const Why = () => {
  const { at } = useCues();
  return (
    <Rows
      split={700}
      rows={[
        {
          at: at("w-copy", "hand."),
          left: "Install by hand",
          right: "Works for one server, on one day",
          tone: "amber",
        },
        { at: at("w-second", "forget"), left: "The second server", right: "One forgotten step", tone: "red" },
        {
          at: at("w-same", "never"),
          left: "An image",
          right: "Tested = running in production",
          tone: "green",
        },
      ]}
    />
  );
};
export const Analogy = () => {
  const { at } = useCues();
  const layer = (top: number, text: string, color: string, when: number) => (
    <Reveal at={when}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top,
          width: 900,
          height: 110,
          borderRadius: 14,
          border: `2px solid ${color}`,
          background: `${color}22`,
          color: "#fff",
          fontSize: 38,
          display: "flex",
          alignItems: "center",
          paddingLeft: 40,
        }}
      >
        {text}
      </div>
    </Reveal>
  );
  return (
    <>
      {layer(390, "Python", "#6EA8FF", at("a-lasagne", "layers,"))}
      {layer(260, "Libraries", "#A78BFA", at("a-lasagne", "above"))}
      {layer(130, "Our code", "#5DD39E", at("a-top", "cheese"))}
      <div style={{ position: "absolute", left: 980, right: 0, top: 150 }}>
        <Phrases lines={[{ at: at("a-top", "easy."), text: "Changes every day", tone: "green" }]} />
      </div>
      <div style={{ position: "absolute", left: 980, right: 0, top: 410 }}>
        <Phrases lines={[{ at: at("a-rule", "rarely"), text: "Changes rarely", tone: "blue" }]} />
      </div>
    </>
  );
};
export const Architecture = () => {
  const { at, end } = useCues();
  return (
    <Diagram
      width={STAGE.width}
      height={530}
      nodes={[
        {
          id: "db",
          x: 0,
          y: 200,
          w: 340,
          h: 130,
          title: "db",
          detail: "PostgreSQL",
          tone: "green",
          at: at("r-db", "database,"),
        },
        {
          id: "api",
          x: 640,
          y: 0,
          w: 380,
          h: 130,
          title: "api",
          detail: "image: assistant",
          tone: "blue",
          at: at("r-api", "API."),
        },
        {
          id: "w",
          x: 640,
          y: 200,
          w: 380,
          h: 130,
          title: "worker",
          detail: "image: assistant",
          tone: "blue",
          at: at("r-api", "worker,"),
        },
        {
          id: "s",
          x: 640,
          y: 400,
          w: 380,
          h: 130,
          title: "setup",
          detail: "creates tables, stops",
          tone: "amber",
          at: at("r-setup", "helper."),
          active: [[at("r-setup", "creates"), end("r-setup")]],
        },
        {
          id: "m",
          x: 1340,
          y: 100,
          w: 340,
          h: 130,
          title: "Model",
          detail: "outside",
          tone: "violet",
          at: at("r-model", "outside."),
        },
      ]}
      edges={[
        { from: "api", to: "db", at: at("r-api", "API."), tone: "green", exit: "left", enter: "right" },
        { from: "w", to: "db", at: at("r-api", "worker,"), tone: "green", exit: "left", enter: "right" },
        { from: "s", to: "db", at: at("r-setup", "tables,"), tone: "amber", exit: "left", enter: "right" },
        { from: "api", to: "m", at: at("r-model", "reach"), tone: "violet", exit: "right", enter: "left" },
        { from: "w", to: "m", at: at("r-model", "reach"), tone: "violet", exit: "right", enter: "left" },
      ]}
    />
  );
};
export const CodeBig = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="big.Dockerfile"
      from={1}
      to={6}
      focus={[
        { lines: [1, 3, 5], at: at("b-first", "take"), tone: "blue" },
        { lines: [3, 5], at: at("b-two", "copies"), tone: "red" },
        { lines: [1], at: at("b-tools"), tone: "amber" },
      ]}
    />
  );
};
export const LinesSmall = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="Dockerfile"
      from={1}
      to={15}
      focus={[
        { lines: [1], at: at("l-slim", "slim"), tone: "blue" },
        { lines: [5, 6], at: at("l-deps"), tone: "violet" },
        { lines: [4], at: at("l-byte"), tone: "amber" },
        { lines: [8, 11], at: at("l-second"), tone: "blue" },
        { lines: [10, 14], at: at("l-user"), tone: "red" },
        { lines: [12], at: at("l-code"), tone: "green" },
      ]}
    />
  );
};
export const LinesCompose = () => {
  const { at } = useCues();
  const order = at("m-order");
  return (
    <>
      <Layer at={4} until={order}>
        <Demo
          filename="compose.yaml"
          from={1}
          to={10}
          focus={[
            { lines: [1, 2, 3], at: at("m-app"), tone: "blue" },
            { lines: [5], at: at("m-env"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={order}>
        <Demo
          filename="compose.yaml"
          from={31}
          to={40}
          focus={[
            { lines: [38, 39, 40], at: order + 4, tone: "amber" },
            { lines: [35, 36, 37], at: at("m-order", "health"), tone: "green" },
          ]}
        />
      </Layer>
    </>
  );
};
export const TerminalSize = () => {
  const { at } = useCues();
  const change = at("t-change");
  return (
    <>
      <Layer at={4} until={change}>
        <Terminals
          height={330}
          panes={[{ title: "Terminal", plays: [{ session: "size", at: at("t-size") }] }]}
        />
      </Layer>
      <Layer at={change}>
        <Terminals
          height={560}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "cache", step: 0, at: change + 4 },
                { session: "cache", step: 1, at: at("t-change", "big") },
                { session: "cache", step: 2, at: at("t-fast") },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};
export const TerminalUp = () => {
  const { at } = useCues();
  const paper = at("u-paper");
  return (
    <>
      <Layer at={4} until={paper}>
        <Terminals
          height={420}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "up", step: 0, at: at("u-up") },
                { session: "up", step: 1, at: at("u-status") - 50 },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={paper}>
        <Terminals
          height={540}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "use", step: 0, at: paper + 4 },
                { session: "use", step: 1, at: at("u-paper", "later,") - 30 },
                { session: "use", step: 2, at: at("u-ask") },
              ],
            },
          ]}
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
        { at: at("x-secret", "copied,"), left: "COPY . .", right: "Your .env is in the image", tone: "red" },
        {
          at: at("x-secret", "delete"),
          left: "Deleted later",
          right: "Still there, one layer below",
          tone: "red",
        },
        { at: at("x-ignore", "dockerignore"), left: ".dockerignore", right: "Never gets in", tone: "green" },
      ]}
    />
  );
};
export const MistakeData = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("y-data", "inside"),
          left: "Files in the container",
          right: "Gone with the next version",
          tone: "red",
        },
        { at: at("y-volume", "volume,"), left: "Volume, or database", right: "Stays", tone: "green" },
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
        { at: at("z-any", "without"), left: "FROM python", right: "Another version next year", tone: "red" },
        {
          at: at("z-fix", "Write"),
          left: "FROM python:3.14-slim",
          right: "You know what you get",
          tone: "green",
        },
        { at: at("z-fix", "lock"), left: "uv sync --locked", right: "The same libraries", tone: "green" },
      ]}
    />
  );
};
export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-task", "changes"), text: "Somebody changes the code: which layers are new?" },
        { at: at("e-task", "library."), text: "Somebody adds a library: which layers are new?" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};
export const Solution = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="Dockerfile"
      from={1}
      to={15}
      focus={[
        { lines: [12, 13, 14, 15], at: at("o-code", "last"), tone: "green" },
        { lines: [5, 6], at: at("o-lib", "list"), tone: "amber" },
        { lines: [5, 6, 11, 12, 13, 14, 15], at: at("o-why"), tone: "red" },
      ]}
    />
  );
};
export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("v-one"), text: "Every line is a layer, rare changes first" },
        { at: at("v-two"), text: "Build in one image, run in a small second one" },
        { at: at("v-two", "normal"), text: "A normal user, and no secrets" },
      ]}
      next="Cloud hosting"
      nextAt={at("v-next", "place")}
    />
  );
};
