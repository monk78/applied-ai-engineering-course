import { AbsoluteFill } from "remotion";
import {
  Cards,
  Demo,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
  Layer,
  Panel,
  Phrases,
  Recap,
  Mark,
  Rows,
  Terminals,
} from "../../components";
import { useCues } from "../../lib/scene";
import { color, font, STAGE } from "../../theme/tokens";

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 4, episode 8" title="Proprietary and open models" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            { at: at("i-ask", "opinions."), left: "Ask ten people", right: "Ten opinions", tone: "amber" },
            {
              at: at("i-choice", "quality,"),
              left: "It decides about",
              right: "Quality, cost, and where the data goes",
              tone: "violet",
            },
            {
              at: at("i-plan", "three"),
              left: "Today",
              right: "Three models, one test, our questions",
              tone: "blue",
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
          at: at("c-weights", "weights,"),
          name: "Weights",
          example: "0.0213, -0.4711, 1.0832 …",
          meaning: "Billions of numbers, set by the training",
          tone: "blue",
        },
        {
          at: at("c-closed", "proprietary"),
          name: "Proprietary",
          example: "requests only",
          meaning: "The file stays with the company",
          tone: "amber",
        },
        {
          at: at("c-open", "open-weight"),
          name: "Open weights",
          example: "a file to download",
          meaning: "Runs on your own machine",
          tone: "green",
        },
        {
          at: at("c-source", "open"),
          name: "Open source",
          example: "weights + code + data information",
          meaning: "You can study it, and change it",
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
      split={460}
      rows={[
        {
          at: at("w-closed", "big"),
          left: "Closed: you get",
          right: "Very big models, nothing to install",
          tone: "green",
        },
        {
          at: at("w-price", "leaves"),
          left: "Closed: you pay",
          right: "Per token, and the text leaves the house",
          tone: "red",
        },
        {
          at: at("w-open", "stays"),
          left: "Open: you get",
          right: "Your data stays, nobody can take it away",
          tone: "green",
        },
        {
          at: at("w-open", "machine,"),
          left: "Open: you pay",
          right: "The machine, and the work",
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
      rows={[
        {
          at: at("a-rest", "restaurant."),
          left: "A restaurant",
          right: "Closed model",
          body: "Excellent, but you pay for every meal",
          tone: "amber",
        },
        {
          at: at("a-kit", "finished"),
          left: "A meal in your freezer",
          right: "Open weights",
          body: "Eat whenever you want, but you need the freezer",
          tone: "green",
        },
        { at: at("a-recipe", "recipe,"), left: "And the recipe, too", right: "Open source", tone: "violet" },
      ]}
    />
  );
};

export const Architecture = () => {
  const { at, end } = useCues();
  const [cases, models, hosted, score] = [
    at("r-cases", "left,"),
    at("r-models"),
    at("r-hosted"),
    at("r-score"),
  ];
  return (
    <Diagram
      width={STAGE.width}
      height={640}
      nodes={[
        {
          id: "cases",
          x: 0,
          y: 200,
          w: 380,
          h: 170,
          title: "Our questions",
          detail: "each with a check",
          tone: "blue",
          at: cases,
        },
        { id: "small", x: 620, y: 0, w: 440, h: 120, title: "SmolLM2 1.7B", tone: "green", at: models + 10 },
        {
          id: "llama",
          x: 620,
          y: 150,
          w: 440,
          h: 120,
          title: "Llama 3.2 3B",
          tone: "green",
          at: models + 24,
        },
        { id: "qwen", x: 620, y: 300, w: 440, h: 120, title: "Qwen3 4B", tone: "green", at: models + 38 },
        {
          id: "hosted",
          x: 620,
          y: 450,
          w: 440,
          h: 140,
          title: "A hosted model",
          detail: "other address, key, name",
          tone: "amber",
          at: hosted,
        },
        {
          id: "score",
          x: 1300,
          y: 200,
          w: 380,
          h: 170,
          title: "Score",
          detail: "correct answers, seconds",
          tone: "violet",
          at: score,
        },
      ]}
      edges={[
        { from: "cases", to: "small", at: models + 14, flow: [models + 40, end("r-models")] },
        { from: "cases", to: "llama", at: models + 28, flow: [models + 54, end("r-models")] },
        { from: "cases", to: "qwen", at: models + 42, flow: [models + 68, end("r-models")] },
        { from: "cases", to: "hosted", at: hosted + 8, dashed: true, tone: "amber" },
        { from: "small", to: "score", at: score + 6, tone: "violet", flow: [score + 30, end("r-score")] },
        { from: "llama", to: "score", at: score + 10, tone: "violet", flow: [score + 34, end("r-score")] },
        { from: "qwen", to: "score", at: score + 14, tone: "violet", flow: [score + 38, end("r-score")] },
      ]}
    />
  );
};

export const CodeModels = () => {
  const { at } = useCues();
  return (
    <>
      <Terminals height={330} panes={[{ title: "Terminal", plays: [{ session: "models", at: 10 }] }]} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 380 }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("k-licence", "Apache"),
              left: "SmolLM2 and Qwen3",
              right: "Apache 2.0: almost anything",
              tone: "green",
            },
            {
              at: at("k-licence", "Llama"),
              left: "Llama 3.2",
              right: "Its own licence, with conditions",
              tone: "amber",
            },
          ]}
        />
      </div>
    </>
  );
};

export const LinesCases = () => {
  const { at } = useCues();
  const checks = at("l-contains");
  const list = at("l-contains", "first");
  return (
    <>
      <Layer at={4} until={checks}>
        <Demo
          filename="cases.py"
          from={20}
          to={28}
          focus={[{ lines: [21], at: at("l-case", "question,"), tone: "blue" }]}
        />
      </Layer>
      <Layer at={checks} until={list}>
        <Demo
          filename="cases.py"
          from={5}
          to={17}
          focus={[{ lines: [5, 6], at: checks + 8, tone: "green" }]}
        />
      </Layer>
      <Layer at={list}>
        <Demo
          filename="cases.py"
          from={20}
          to={28}
          focus={[
            { lines: [21], at: list, tone: "green" },
            { lines: [24, 25], at: at("l-unknown"), tone: "violet" },
            { lines: [26, 27], at: at("l-format"), tone: "amber" },
          ]}
        />
      </Layer>
    </>
  );
};

export const LinesCompare = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="compare.py"
      from={18}
      to={29}
      focus={[
        { lines: [19], at: at("m-load", "hello."), tone: "amber" },
        { lines: [22, 23, 24], at: at("m-ask"), tone: "blue" },
        { lines: [27], at: at("m-wrong"), tone: "red" },
      ]}
    />
  );
};

export const Terminal = () => {
  const { at } = useCues();
  const [big, read, honest] = [at("t-big"), at("t-read"), at("t-honest")];
  return (
    <>
      <Layer at={4} until={big}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "small", at: 10 }] }]} />
      </Layer>
      <Layer at={big} until={read}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "big", at: big }] }]} />
      </Layer>
      <Layer at={read} until={honest}>
        <Panel>
          <div
            style={{
              padding: "36px 44px",
              fontFamily: font.sans,
              color: color.text,
              fontSize: 38,
              lineHeight: 1.6,
            }}
          >
            More broadly, the output of the tokenization functions follows the guidelines set by the
            text-interchange format defined at an rOpenSci Text Workshop in{" "}
            <Mark at={at("t-read", "2017.")}>2017</Mark>.
          </div>
        </Panel>
      </Layer>
      <Layer at={honest}>
        <Rows
          split={560}
          rowHeight={150}
          rows={[
            {
              at: at("t-honest", "invents"),
              left: "SmolLM2 1.7B",
              right: "4 of 7, and invents answers",
              tone: "red",
            },
            {
              at: at("t-honest", "bigger"),
              left: "Llama 3.2 3B",
              right: "6 of 7, 1.8 s, own licence",
              tone: "amber",
            },
            {
              at: at("t-honest", "bigger") + 10,
              left: "Qwen3 4B",
              right: "6 of 7, 2.4 s, Apache 2.0",
              tone: "green",
            },
          ]}
        />
        <div style={{ position: "absolute", left: 0, right: 0, top: 550 }}>
          <Phrases
            lines={[{ at: at("t-pick", "stay"), text: "I stay with Qwen, and I can say why", tone: "green" }]}
          />
        </div>
      </Layer>
    </>
  );
};

export const MistakeBoard = () => {
  const { at } = useCues();
  return (
    <Rows
      split={600}
      rows={[
        {
          at: at("x-board", "top"),
          left: "First on a public list",
          right: "On other tasks, not on yours",
          tone: "red",
        },
        { at: at("x-own", "candidates."), left: "Public lists", right: "To find candidates", tone: "amber" },
        { at: at("x-own", "own"), left: "Your own questions", right: "To decide", tone: "green" },
      ]}
    />
  );
};

export const MistakeLicence = () => {
  const { at } = useCues();
  return (
    <Rows
      split={700}
      rows={[
        {
          at: at("y-open", "free"),
          left: "Free to download",
          right: "Not: free to do anything",
          tone: "red",
        },
        {
          at: at("y-llama", "words,"),
          left: "Llama: show the words",
          right: "Built with Llama",
          tone: "amber",
        },
        {
          at: at("y-llama", "seven"),
          left: "Llama: over 700 million users",
          right: "A special licence from Meta",
          tone: "amber",
        },
        { at: at("y-check"), left: "Before you build a product", right: "Read the licence", tone: "green" },
      ]}
    />
  );
};

export const MistakeFew = () => {
  const { at } = useCues();
  return (
    <Rows
      split={600}
      rows={[
        { at: at("z-few", "Seven"), left: "7 questions", right: "A start, not proof", tone: "amber" },
        { at: at("z-more", "fifty"), left: "50 to 100 real questions", right: "A decision", tone: "green" },
      ]}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-task", "One"), text: "One question that the text doesn't answer" },
        { at: at("e-format"), text: "One with a strict format, such as only yes or no" },
        { at: at("e-run"), text: "Test the models, and read the wrong answers" },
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
          filename="solution.py"
          from={6}
          to={12}
          focus={[
            { lines: [7], at: at("s-code", "What"), tone: "violet" },
            { lines: [8], at: at("s-code", "is"), tone: "amber" },
          ]}
        />
      </Layer>
      <Layer at={out}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "mine", at: out - 20 }] }]} />
      </Layer>
    </>
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("u-one"), text: "Closed models are rented, open weights are yours to run" },
        { at: at("u-two"), text: "Choose with your own questions" },
        { at: at("u-three"), text: "Always read the licence" },
      ]}
      next="local inference with Ollama"
      nextAt={at("u-next", "Ollama.")}
    />
  );
};
