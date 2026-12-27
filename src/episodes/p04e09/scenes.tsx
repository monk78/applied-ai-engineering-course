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
      <EpisodeTitle kicker="Phase 4, episode 9" title="Local inference with Ollama" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-far", "address"),
              left: "Until now",
              right: "The model was just an address",
              tone: "neutral",
            },
            {
              at: at("i-need", "Can"),
              left: "Can your machine run it?",
              right: "Memory, speed, quality",
              tone: "amber",
            },
            {
              at: at("i-plan", "which"),
              left: "After this episode",
              right: "You know it before you download",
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
          at: at("c-inference"),
          name: "Local inference",
          example: "localhost",
          meaning: "The model runs on your own machine",
          tone: "blue",
        },
        {
          at: at("c-ollama"),
          name: "Ollama",
          example: "localhost:11434",
          meaning: "Downloads, loads and serves models",
          tone: "green",
        },
        {
          at: at("c-gpu", "GPU,"),
          name: "GPU",
          example: "thousands at once",
          meaning: "Fast at many simple calculations",
          tone: "violet",
        },
        {
          at: at("c-quant", "quantisation."),
          name: "Quantisation",
          example: "16 bits → 4 bits",
          meaning: "Smaller numbers, smaller file",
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
      split={520}
      rows={[
        {
          at: at("w-private", "Some"),
          left: "Privacy",
          right: "The text stays in the building",
          tone: "green",
        },
        {
          at: at("w-cost", "money."),
          left: "No price per token",
          right: "10,000 test questions, nothing extra",
          tone: "green",
        },
        { at: at("w-offline"), left: "Offline", right: "Works without the internet", tone: "green" },
        { at: at("w-offline", "memory,"), left: "The price", right: "Memory and time", tone: "red" },
      ]}
    />
  );
};

export const Analogy = () => {
  const { at } = useCues();
  return (
    <Rows
      rows={[
        {
          at: at("a-photo", "photo"),
          left: "A photo in fewer colours",
          right: "Much smaller, same picture",
          tone: "green",
        },
        {
          at: at("a-far", "far,"),
          left: "Far too few colours",
          right: "Stripes in the sky, details gone",
          tone: "red",
        },
        {
          at: at("a-model", "Four"),
          left: "Four bits per number",
          right: "Usually fine",
          body: "With two bits, you notice it",
          tone: "blue",
        },
      ]}
    />
  );
};

export const Architecture = () => {
  const { at, end } = useCues();
  const [disk, load, loop, gpu, half] = [
    at("r-disk", "file"),
    at("r-load"),
    at("r-loop"),
    at("r-gpu", "graphics"),
    at("r-half"),
  ];
  return (
    <>
      <Diagram
        width={STAGE.width}
        height={470}
        nodes={[
          {
            id: "disk",
            x: 0,
            y: 150,
            w: 360,
            h: 170,
            title: "Disk",
            detail: "qwen3, 2.5 GB",
            tone: "neutral",
            at: disk,
          },
          {
            id: "memory",
            x: 600,
            y: 0,
            w: 480,
            h: 170,
            title: "Normal memory",
            detail: "large, but slower",
            tone: "blue",
            at: load + 6,
            active: [[load + 20, end("r-loop")]],
          },
          {
            id: "gpu",
            x: 600,
            y: 290,
            w: 480,
            h: 170,
            title: "Memory of the GPU",
            detail: "very fast, but small",
            tone: "violet",
            at: gpu,
            active: [[gpu, half]],
          },
          {
            id: "token",
            x: 1320,
            y: 150,
            w: 360,
            h: 170,
            title: "Next token",
            detail: "one by one",
            tone: "green",
            at: loop + 6,
            active: [[loop + 10, end("r-loop")]],
          },
        ]}
        edges={[
          { from: "disk", to: "memory", at: load + 10, label: "once", flow: [load + 30, end("r-load")] },
          { from: "memory", to: "token", at: loop + 10, tone: "green", flow: [loop + 30, end("r-loop")] },
          {
            from: "disk",
            to: "gpu",
            at: gpu + 10,
            tone: "violet",
            flow: [gpu + 30, half],
          },
          {
            from: "gpu",
            to: "token",
            at: gpu + 20,
            tone: "violet",
            flow: [gpu + 40, end("r-half")],
          },
        ]}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 530 }}>
        <Layer at={at("r-loop", "two")} until={half}>
          <Phrases
            lines={[{ at: at("r-loop", "two"), text: "For every token: all 2.5 GB, again", tone: "green" }]}
          />
        </Layer>
        <Layer at={half}>
          <Phrases
            lines={[
              {
                at: at("r-half", "doesn't"),
                text: "Too big for the GPU? Then it's split, and slower",
                tone: "amber",
              },
            ]}
          />
        </Layer>
      </div>
    </>
  );
};

export const CodeSetup = () => {
  const { at } = useCues();
  const list = at("k-list");
  return (
    <>
      <Layer at={4} until={list}>
        <Demo
          filename="setup.sh"
          title="Once, in your terminal"
          focus={[
            { lines: [1], at: at("k-pull", "install"), tone: "amber" },
            { lines: [2, 3], at: at("k-pull", "pull"), tone: "blue" },
            { lines: [4, 5], at: at("k-pull", "run"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={list}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "list", at: list },
                { session: "run", at: at("k-run") },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const LinesMemory = () => {
  const { at } = useCues();
  const ours = at("l-ours");
  return (
    <>
      <Layer at={4} until={ours}>
        <Demo filename="memory.py" focus={[{ lines: [2], at: at("l-rule", "parameters,"), tone: "green" }]} />
      </Layer>
      <Layer at={ours}>
        <Terminals
          height={360}
          panes={[{ title: "Terminal", plays: [{ session: "memory", at: ours - 30 }] }]}
        />
        <div style={{ position: "absolute", left: 0, right: 0, top: 410 }}>
          <Phrases
            lines={[
              { at: at("l-big", "seventy"), text: "70B with 4 bits: 35 GB", tone: "red" },
              { at: at("l-more", "plan"), text: "Plan for one or two gigabytes more", tone: "amber" },
            ]}
          />
        </div>
      </Layer>
    </>
  );
};

export const LinesRounding = () => {
  const { at } = useCues();
  const out = at("m-out");
  return (
    <>
      <Layer at={4} until={out}>
        <Demo
          filename="rounding.py"
          focus={[
            { lines: [2], at: at("m-steps", "sixteen"), tone: "blue" },
            { lines: [5], at: at("m-steps", "round"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={out}>
        <Terminals
          height={330}
          panes={[{ title: "Terminal", plays: [{ session: "rounding", at: out - 40 }] }]}
        />
        <div style={{ position: "absolute", left: 0, right: 0, top: 390 }}>
          <Phrases
            lines={[
              { at: at("m-out", "0.33"), text: "0.33 → 0.31: close", tone: "green" },
              { at: at("m-zero", "zero."), text: "0.02 → 0: a small detail is lost", tone: "red" },
            ]}
          />
        </div>
      </Layer>
    </>
  );
};

export const Terminal = () => {
  const { at } = useCues();
  const speed = at("t-speed");
  return (
    <Terminals
      panes={[
        {
          title: "Terminal",
          plays: [
            { session: "files", at: at("t-files", "three") - 30 },
            { session: "speed", at: speed - 30 },
          ],
        },
      ]}
    />
  );
};

export const MistakeContext = () => {
  const { at } = useCues();
  const [file, create] = [at("x-file"), at("x-create")];
  return (
    <>
      <Layer at={4} until={file}>
        <Terminals height={330} panes={[{ title: "Terminal", plays: [{ session: "long", at: 20 }] }]} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 380 }}>
          <Phrases
            lines={[
              { at: at("x-long", "five"), text: "Request: 5,286 tokens. Window: 4,096", tone: "red" },
              { at: at("x-why", "bigger"), text: "A bigger window needs more memory", tone: "amber" },
            ]}
          />
        </div>
      </Layer>
      <Layer at={file} until={create}>
        <Demo
          filename="Modelfile"
          focus={[
            { lines: [1], at: at("x-file", "take"), tone: "blue" },
            { lines: [2], at: at("x-file", "window"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={create}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "create", step: 0, at: create - 30 },
                { session: "create", step: 1, at: at("x-create", "And") - 50 },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const MistakeOpen = () => {
  const { at } = useCues();
  return (
    <Rows
      split={600}
      rows={[
        { at: at("y-open", "fine,"), left: "localhost", right: "Only you can reach it", tone: "green" },
        {
          at: at("y-net", "whole"),
          left: "Open to the network",
          right: "Everybody can use it, and delete models",
          tone: "red",
        },
        {
          at: at("y-fix", "own"),
          left: "Your own API in front",
          right: "With login and limits",
          tone: "blue",
        },
      ]}
    />
  );
};

export const MistakeFirst = () => {
  const { at } = useCues();
  return (
    <Rows
      split={600}
      rows={[
        {
          at: at("z-first", "loading."),
          left: "The first answer",
          right: "Loading + answering",
          tone: "red",
        },
        {
          at: at("z-warm", "measure."),
          left: "The second answer",
          right: "Only answering. Measure this",
          tone: "green",
        },
        {
          at: at("z-warm", "five"),
          left: "After 5 minutes without questions",
          right: "Loading again",
          tone: "amber",
        },
      ]}
    />
  );
};

export const SummaryFeature = () => {
  const { at } = useCues();
  return (
    <Terminals
      panes={[
        {
          title: "Terminal",
          plays: [
            { session: "summary", step: 0, at: at("f-env", "settings") - 20 },
            { session: "summary", step: 1, at: at("f-run") - 20 },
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
        { at: at("e-task", "Write"), text: "Write a Modelfile that starts from qwen3:4b-instruct" },
        { at: at("e-system"), text: "Give it fixed rules with SYSTEM" },
        { at: at("e-run"), text: "Create it, and ask: What is a database index?" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  const out = at("s-out");
  return (
    <>
      <Layer at={4} until={out}>
        <Demo
          filename="Tutor"
          focus={[
            { lines: [1], at: at("s-file", "model,"), tone: "blue" },
            { lines: [2], at: at("s-file", "temperature,"), tone: "amber" },
            { lines: [3, 4, 5, 6], at: at("s-file", "rules,"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={out}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "tutor", step: 1, at: out - 40 }] }]} />
      </Layer>
    </>
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("u-one"), text: "Billions of parameters × bits / 8 = gigabytes" },
        { at: at("u-two"), text: "Quantisation: smaller, and a little less exact" },
        { at: at("u-three"), text: "The window is a setting, and it costs memory" },
      ]}
      next="one interface for every model"
      nextAt={at("u-next", "next")}
    />
  );
};
