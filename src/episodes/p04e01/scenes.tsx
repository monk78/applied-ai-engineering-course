import { AbsoluteFill } from "remotion";
import {
  Cards,
  Chain,
  Demo,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
  Layer,
  Mono,
  Phrases,
  Recap,
  Bars,
  TokenStrip,
  Reveal,
  Rows,
  Terminals,
} from "../../components";
import { useCues } from "../../lib/scene";
import { color, font, STAGE } from "../../theme/tokens";

const FRANCE = [
  { label: " Paris", percent: 66.9 },
  { label: " located", percent: 4.3 },
  { label: " ______", percent: 3.4 },
  { label: " in", percent: 3 },
  { label: " not", percent: 1.7 },
];

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 4, episode 1" title="What a language model does" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-hook", "store"),
              left: "Our assistant today",
              right: "Stores papers, can't read them",
              tone: "blue",
            },
            {
              at: at("i-honest", "language"),
              left: "Soon",
              right: "A language model reads them",
              tone: "violet",
            },
            {
              at: at("i-plan", "predicts"),
              left: "What it does",
              right: "Predict the next piece of text",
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
  const context = at("c-context");
  return (
    <>
      <Layer at={4} until={context}>
        <Cards
          cards={[
            {
              at: at("c-llm", "LLM,"),
              name: "LLM",
              example: "large language model",
              meaning: "Predicts how a text goes on",
              tone: "blue",
            },
            {
              at: at("c-token", "tokens."),
              name: "Token",
              example: "Token|ization",
              meaning: "A piece of text, a word or less",
              tone: "violet",
            },
            {
              at: at("c-weights", "weights."),
              name: "Weights",
              example: "4 billion numbers",
              meaning: "Decide what it predicts",
              tone: "amber",
            },
          ]}
        />
      </Layer>
      <Layer at={context}>
        <Cards
          cards={[
            {
              at: context + 4,
              name: "Context window",
              example: "question + answer",
              meaning: "The most tokens it sees at once",
              tone: "green",
            },
            {
              at: at("c-sampling", "sampling"),
              name: "Sampling",
              example: "' Paris'  66.9%",
              meaning: "Picks one of the predictions",
              tone: "blue",
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const Training = () => {
  const { at } = useCues();
  return (
    <Rows
      split={560}
      rows={[
        {
          at: at("t-train", "training."),
          left: "Training",
          right: "Guess the next token, correct the weights",
          body: "Again and again, on enormous amounts of text",
          tone: "blue",
        },
        {
          at: at("t-chat", "examples"),
          left: "More training",
          right: "Questions with good answers",
          body: "So it answers, and doesn't just ramble on",
          tone: "violet",
        },
        {
          at: at("t-infer", "inference."),
          left: "Inference",
          right: "The weights are frozen",
          body: "It reads our text, but doesn't learn from it",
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
      split={460}
      rows={[
        { at: at("w-cost", "money."), left: "Money", right: "You pay for each token", tone: "amber" },
        { at: at("w-limit", "limits."), left: "Limits", right: "Too many tokens don't fit", tone: "blue" },
        { at: at("w-trust", "trust."), left: "Trust", right: "Likely isn't the same as true", tone: "red" },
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
          at: at("a-key", "suggests"),
          left: "The keyboard suggests a word",
          right: "The model predicts a token",
          tone: "blue",
        },
        {
          at: at("a-tap"),
          left: "You keep tapping",
          right: "The text grows, piece by piece",
          tone: "violet",
        },
        {
          at: at("a-big", "few"),
          left: "It looks at a few words",
          right: "It looks at thousands of tokens",
          tone: "green",
        },
      ]}
    />
  );
};

export const Architecture = () => {
  const { at } = useCues();
  const [model, probs, pick, loop] = [at("r-model"), at("r-probs"), at("r-pick"), at("r-loop")];
  const node = { w: 380, h: 170 } as const;
  return (
    <div style={{ position: "relative" }}>
      <Diagram
        width={STAGE.width}
        height={640}
        nodes={[
          {
            ...node,
            id: "text",
            x: 0,
            y: 20,
            title: "Text",
            detail: "The capital of France is",
            icon: "file",
            tone: "blue",
            at: at("r-text", "sentence."),
          },
          {
            ...node,
            id: "tokenizer",
            x: 0,
            y: 380,
            title: "Tokenizer",
            detail: "pieces to numbers",
            tone: "violet",
            at: at("r-text", "tokenizer"),
          },
          {
            ...node,
            id: "model",
            x: 560,
            y: 380,
            title: "Model",
            detail: "4 billion weights",
            icon: "chip",
            tone: "amber",
            at: model,
            active: [[model + 14, probs]],
          },
          {
            ...node,
            id: "pick",
            x: 560,
            y: 20,
            title: "Sampling",
            detail: "picks ' Paris'",
            tone: "green",
            at: pick,
          },
        ]}
        edges={[
          {
            from: "text",
            to: "tokenizer",
            exit: "bottom",
            enter: "top",
            at: at("r-text", "tokenizer") + 8,
            flow: [at("r-text", "tokenizer") + 12, model],
          },
          { from: "tokenizer", to: "model", at: model + 8, label: "numbers", flow: [model + 10, probs] },
          {
            from: "model",
            to: "pick",
            exit: "top",
            enter: "bottom",
            at: pick + 6,
            tone: "green",
            flow: [pick + 8, loop],
          },
          {
            from: "pick",
            to: "text",
            exit: "left",
            enter: "right",
            at: at("r-pick", "added"),
            label: "add",
            tone: "green",
            flow: [at("r-pick", "added") + 6, loop + 260],
          },
        ]}
      />
      <div style={{ position: "absolute", left: 1040, top: 120 }}>
        <Bars at={probs} width={640} title="What comes next?" bars={FRANCE} chosen={{ index: 0, at: pick }} />
      </div>
    </div>
  );
};

export const CodeTokens = () => {
  const { at } = useCues();
  const out = at("k-out");
  return (
    <>
      <Layer at={4} until={out}>
        <Demo
          filename="tokens.py"
          from={5}
          focus={[
            { lines: [5], at: at("k-load", "loads"), tone: "blue" },
            { lines: [7], at: at("k-encode"), tone: "violet" },
            { lines: [8], at: at("k-encode", "Decode"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={out}>
        <Terminals
          height={300}
          panes={[{ title: "Terminal", plays: [{ session: "tokens", at: out - 30 }] }]}
        />
        <div style={{ position: "absolute", left: 0, top: 350 }}>
          <TokenStrip
            at={out + 30}
            idsAt={at("k-ids")}
            size={44}
            tokens={[
              { text: "Token", id: 3323 },
              { text: "ization", id: 2022 },
              { text: " is", id: 374 },
              { text: " unbelie", id: 38937 },
              { text: "vably", id: 88134 },
              { text: " useful", id: 5390 },
              { text: ".", id: 13 },
            ]}
          />
          <Reveal
            at={at("k-out", "space")}
            style={{ marginTop: 50, fontFamily: font.sans, fontSize: 36, color: color.textSoft }}
          >
            <Mono>·</Mono> is the space in front of a word
          </Reveal>
        </div>
      </Layer>
    </>
  );
};

export const CodePaper = () => {
  const { at } = useCues();
  const [count, out] = [at("p-count"), at("p-out")];
  return (
    <>
      <Layer at={4} until={count}>
        <Rows
          split={560}
          rows={[
            {
              at: at("p-paper", "real"),
              left: "paper.txt",
              right: "Fast, Consistent Tokenization of Natural Language Text",
              body: "Mullen, Benoit, Keyes, Selivanov, Arnold (2018)",
              tone: "blue",
            },
            {
              at: at("p-paper", "open"),
              left: "Open journal",
              right: "Journal of Open Source Software",
              body: "Licence CC BY 4.0, doi.org/10.21105/joss.00655",
              tone: "violet",
            },
          ]}
        />
      </Layer>
      <Layer at={count} until={out}>
        <Demo
          filename="count_paper.py"
          from={5}
          focus={[
            { lines: [8, 9], at: count + 10, tone: "blue" },
            { lines: [5], at: at("p-count", "Line"), tone: "violet" },
          ]}
        />
      </Layer>
      <Layer at={out}>
        <Terminals
          height={400}
          panes={[{ title: "Terminal", plays: [{ session: "paper", at: out - 40 }] }]}
        />
        <div style={{ position: "absolute", left: 0, right: 0, top: 440 }}>
          <Phrases
            lines={[
              { at: at("p-out", "roughly"), text: "1 token ≈ ¾ of an English word", tone: "blue" },
              { at: at("p-fit", "more"), text: "More tokens: more waiting, more cost", tone: "amber" },
            ]}
          />
        </div>
      </Layer>
    </>
  );
};

export const Setup = () => {
  const { at, end } = useCues();
  return (
    <Chain
      end={end("s-local")}
      steps={[
        {
          at: at("s-ollama", "Ollama."),
          title: "Install Ollama",
          detail: "ollama.com/download",
          tone: "blue",
        },
        {
          at: at("s-pull", "pull"),
          title: "Pull the model",
          detail: "ollama pull qwen3:4b-instruct",
          tone: "violet",
        },
        {
          at: at("s-local"),
          title: "It waits for requests",
          detail: "http://localhost:11434",
          tone: "green",
        },
      ]}
    />
  );
};

export const LinesNext = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="model.py"
      from={8}
      focus={[
        { lines: [8, 9], at: at("n-ask"), tone: "blue" },
        { lines: [13], at: at("n-raw"), tone: "violet" },
        { lines: [17], at: at("n-raw", "num"), tone: "violet" },
        { lines: [15, 16], at: at("n-top"), tone: "amber" },
        { lines: [21], at: at("n-dict"), tone: "green" },
      ]}
    />
  );
};

export const LinesWrite = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="write.py"
      focus={[
        { lines: [8], at: at("l-loop", "Line"), tone: "blue" },
        { lines: [9], at: at("l-max"), tone: "green" },
        { lines: [7], at: at("l-max", "Then"), tone: "violet" },
      ]}
    />
  );
};

export const Terminal = () => {
  const { at } = useCues();
  const [book, write] = [at("m-book"), at("m-write")];
  return (
    <>
      <Layer at={4} until={book}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "predict-france", at: 10 }] }]} />
      </Layer>
      <Layer at={book} until={write}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "predict-book", at: book + 2 }] }]} />
      </Layer>
      <Layer at={write}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "write", at: write + 2 }] }]} />
      </Layer>
    </>
  );
};

export const Temperature = () => {
  const { at } = useCues();
  const cold = at("d-cold");
  return (
    <>
      <Layer at={4} until={cold}>
        <Demo
          filename="sample.py"
          from={7}
          focus={[
            { lines: [9], at: at("d-always", "roll"), tone: "blue" },
            { lines: [8], at: at("d-temp", "Line"), tone: "violet" },
          ]}
        />
      </Layer>
      <Layer at={cold}>
        <Terminals
          panes={[
            { title: "Temperature 0.2", plays: [{ session: "sample-cold", at: cold - 20 }] },
            {
              title: "Temperature 1.0",
              at: at("d-warm") - 40,
              plays: [{ session: "sample-warm", at: at("d-warm") - 30 }],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const MistakeTruth = () => {
  const { at } = useCues();
  const why = at("x-why");
  return (
    <>
      <Layer at={4} until={why}>
        <Demo
          filename="ask.py"
          from={4}
          focus={[{ lines: [4, 5], at: at("x-ask", "wrote"), tone: "blue" }]}
          plays={[
            { session: "invented", at: at("x-ask", "authors,") },
            { session: "invented", step: 1, at: at("x-wrong", "again,") - 30 },
          ]}
          layout="stack"
        />
      </Layer>
      <Layer at={why}>
        <Rows
          split={520}
          rows={[
            { at: why + 4, left: "Hallucination", right: "A likely answer that isn't true", tone: "red" },
            { at: at("x-why", "continued"), left: "To the model", right: "A job well done", tone: "amber" },
            { at: at("x-fix"), left: "What helps", right: "Put the facts into the context", tone: "green" },
          ]}
        />
      </Layer>
    </>
  );
};

export const MistakeLetters = () => {
  const { at } = useCues();
  return (
    <>
      <Terminals
        height={430}
        panes={[{ title: "Terminal", plays: [{ session: "letters", at: at("y-library", "think") }] }]}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 460 }}>
        <Phrases
          lines={[
            { at: at("y-letters", "count"), text: "Counting letters, long sums: often wrong", tone: "red" },
            { at: at("y-letters", "Leave"), text: "Let normal code do that", tone: "green" },
          ]}
        />
      </div>
    </>
  );
};

export const MistakeMemory = () => {
  const { at } = useCues();
  return (
    <Rows
      split={560}
      rows={[
        {
          at: at("z-memory", "today,"),
          left: "You tell it something",
          right: "It's only in this context",
          tone: "blue",
        },
        { at: at("z-memory", "frozen."), left: "Tomorrow", right: "The same frozen weights", tone: "red" },
        { at: at("z-send"), left: "So", right: "Send what it should know, every time", tone: "green" },
      ]}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-task", "Take"), text: "One short sentence, in three languages" },
        { at: at("e-count"), text: "Count the characters and the tokens of each" },
        { at: at("e-count", "Guess"), text: "Guess first: does every language cost the same?" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  const run = at("e-solution", "six") - 50;
  return (
    <>
      <Layer at={4} until={run}>
        <Demo filename="solution.py" from={5} focus={[{ lines: [6, 7, 8], at: 20, tone: "blue" }]} />
      </Layer>
      <Layer at={run}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "solution", at: run }] }]} />
      </Layer>
    </>
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("u-one"), text: "A model predicts the next token, one after another" },
        { at: at("u-two"), text: "Tokens are what you pay for, and what fills the context" },
        { at: at("u-three"), text: "Temperature decides how it picks. Likely isn't the same as true" },
      ]}
      next="your first model call"
      nextAt={at("u-next")}
    />
  );
};
