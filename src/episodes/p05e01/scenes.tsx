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
  Plane,
  Rows,
  Terminals,
} from "../../components";
import { useCues } from "../../lib/scene";
import { STAGE } from "../../theme/tokens";

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 5, episode 1" title="Meaning as numbers" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-search", "image"),
              left: "The user types",
              right: "image classification",
              tone: "blue",
            },
            {
              at: at("i-word", "recognise"),
              left: "The paper says",
              right: "recognise objects in photos",
              tone: "amber",
            },
            {
              at: at("i-word", "letters."),
              left: "The database",
              right: "Compares letters: nothing found",
              tone: "red",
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
          at: at("c-vector", "vector."),
          name: "Vector",
          example: "[3, 4]",
          meaning: "A list of numbers: a point, or an arrow",
          tone: "blue",
        },
        {
          at: at("c-embedding", "embedding."),
          name: "Embedding",
          example: '"The dog …" → [-0.03, 0.01, …]',
          meaning: "The meaning of a text, as a vector",
          tone: "violet",
        },
        {
          at: at("c-cosine", "cosine"),
          name: "Cosine similarity",
          example: "1 = same direction, 0 = unrelated",
          meaning: "The angle between two arrows",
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
      split={820}
      rows={[
        {
          at: at("w-same", "A"),
          left: "A dog on a sofa. A puppy on a couch.",
          right: "Other words, same meaning",
          tone: "green",
        },
        {
          at: at("w-other", "A"),
          left: "A bank for money. A bank at the river.",
          right: "Same word, other meaning",
          tone: "amber",
        },
        { at: at("w-so", "letters,"), left: "What we need", right: "Compare the meaning", tone: "blue" },
      ]}
    />
  );
};

export const Analogy = () => {
  const { at } = useCues();
  const query = at("a-query", "question");
  return (
    <>
      <Plane
        width={1100}
        height={600}
        points={[
          { x: 0.22, y: 0.7, label: "The dog on the sofa", tone: "blue", at: at("a-dog", "dog,") },
          { x: 0.27, y: 0.56, label: "A puppy on the couch", tone: "blue", at: at("a-dog", "puppy.") },
          { x: 0.68, y: 0.18, label: "The stock market fell", tone: "amber", at: at("a-stock", "stock") },
          { x: 0.16, y: 0.42, label: "pets that sleep?", tone: "green", at: query },
        ]}
        links={[
          { from: 3, to: 1, at: at("a-query", "who"), tone: "green" },
          { from: 3, to: 0, at: at("a-query", "who") + 10, tone: "green" },
        ]}
      />
      <div style={{ position: "absolute", left: 1160, top: 40, width: 520 }}>
        <Phrases
          lines={[
            { at: at("a-map", "similar"), text: "Similar = close", tone: "blue" },
            { at: at("a-query", "search?"), text: "Search = who's near?", tone: "green" },
            { at: at("a-dims", "seven"), text: "Really: 768 directions", tone: "violet" },
          ]}
        />
      </div>
    </>
  );
};

export const Architecture = () => {
  const { at, end } = useCues();
  const [docs, store, query, compare] = [
    at("r-docs", "every"),
    at("r-store", "vector"),
    at("r-query"),
    at("r-compare"),
  ];
  return (
    <>
      <Diagram
        width={STAGE.width}
        height={520}
        nodes={[
          {
            id: "papers",
            x: 0,
            y: 20,
            w: 340,
            h: 150,
            title: "Papers",
            detail: "title + summary",
            tone: "blue",
            at: docs,
          },
          {
            id: "model",
            x: 480,
            y: 180,
            w: 340,
            h: 160,
            title: "Embedding model",
            detail: "nomic-embed-text",
            tone: "violet",
            at: docs + 12,
            active: [
              [docs + 20, end("r-docs")],
              [query + 30, end("r-query")],
            ],
          },
          {
            id: "question",
            x: 0,
            y: 350,
            w: 340,
            h: 150,
            title: "Question",
            detail: "image classification",
            tone: "green",
            at: query,
          },
          {
            id: "vectors",
            x: 960,
            y: 20,
            w: 300,
            h: 150,
            title: "8 vectors",
            detail: "kept",
            tone: "blue",
            at: store,
          },
          {
            id: "one",
            x: 960,
            y: 350,
            w: 300,
            h: 150,
            title: "1 vector",
            tone: "green",
            at: at("r-query", "same"),
          },
          {
            id: "compare",
            x: 1390,
            y: 180,
            w: 290,
            h: 160,
            title: "Compare",
            detail: "best three",
            tone: "amber",
            at: compare,
            active: [[compare, end("r-compare")]],
          },
        ]}
        edges={[
          { from: "papers", to: "model", at: docs + 14, shift: 0, flow: [docs + 34, end("r-docs")] },
          { from: "model", to: "vectors", at: store + 4, flow: [store + 24, end("r-store")] },
          {
            from: "question",
            to: "model",
            at: query + 10,
            tone: "green",
            flow: [query + 30, end("r-query")],
          },
          {
            from: "model",
            to: "one",
            at: at("r-query", "same") + 6,
            tone: "green",
            flow: [at("r-query", "same") + 26, end("r-query")],
          },
          {
            from: "vectors",
            to: "compare",
            at: compare + 6,
            tone: "amber",
            flow: [compare + 26, end("r-compare")],
          },
          {
            from: "one",
            to: "compare",
            at: compare + 10,
            tone: "amber",
            flow: [compare + 30, end("r-compare")],
          },
        ]}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 560 }}>
        <Phrases
          lines={[
            { at: at("r-no", "numbers,"), text: "No language model here, only numbers", tone: "neutral" },
          ]}
        />
      </div>
    </>
  );
};

export const CodeCosine = () => {
  const { at } = useCues();
  const out = at("k-out");
  const [same, almost, right] = [at("k-out", "twice"), at("k-out", "Almost"), at("k-out", "right")];
  return (
    <>
      <Layer at={4} until={out}>
        <Demo
          filename="cosine.py"
          focus={[
            { lines: [5], at: at("k-formula", "multiply"), tone: "blue" },
            { lines: [6, 7, 8], at: at("k-length", "divide"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={out}>
        <Terminals
          height={280}
          panes={[{ title: "Terminal", plays: [{ session: "directions", at: out - 30 }] }]}
        />
        <div style={{ position: "absolute", left: 20, top: 310 }}>
          <Plane
            width={1100}
            height={340}
            grid={6}
            origin={{ x: 0.4, y: 0.05 }}
            points={[
              { x: 0.504, y: 0.497, label: "[3, 4]", tone: "blue", side: "left", at: out + 6, arrow: true },
              { x: 0.607, y: 0.944, label: "[6, 8] → 1.0", tone: "green", at: same, arrow: true },
              { x: 0.538, y: 0.385, label: "[4, 3] → 0.96", tone: "amber", at: almost, arrow: true },
              {
                x: 0.262,
                y: 0.385,
                label: "[-4, 3] → 0.0",
                tone: "red",
                at: right,
                arrow: true,
                side: "top",
              },
            ]}
          />
        </div>
      </Layer>
    </>
  );
};

export const LinesEmbed = () => {
  const { at } = useCues();
  const out = at("l-out");
  return (
    <>
      <Layer at={4} until={out}>
        <Demo
          filename="embed.py"
          focus={[
            { lines: [3, 4], at: at("l-model", "library"), tone: "blue" },
            { lines: [8, 9], at: at("l-prefix"), tone: "amber" },
            { lines: [10], at: at("l-call"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={out}>
        <Terminals
          height={320}
          panes={[{ title: "Terminal", plays: [{ session: "first", at: out - 30 }] }]}
        />
      </Layer>
    </>
  );
};

export const LinesSearch = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="search.py"
      from={8}
      to={17}
      focus={[
        { lines: [9], at: at("m-vectors", "vector"), tone: "blue" },
        { lines: [10], at: at("m-query"), tone: "green" },
        { lines: [12, 13, 14, 15], at: at("m-score"), tone: "amber" },
        { lines: [16, 17], at: at("m-score", "sort"), tone: "violet" },
      ]}
    />
  );
};

export const Terminal = () => {
  const { at } = useCues();
  const search = at("t-keyword");
  return (
    <>
      <Layer at={4} until={search}>
        <Terminals height={320} panes={[{ title: "Terminal", plays: [{ session: "sentences", at: 14 }] }]} />
      </Layer>
      <Layer at={search}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "keyword", at: search },
                { session: "search", step: 0, at: at("t-search") - 20 },
                { session: "search", step: 1, at: at("t-lora") - 20 },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const MistakeAlways = () => {
  const { at } = useCues();
  return (
    <>
      <Terminals height={330} panes={[{ title: "Terminal", plays: [{ session: "cat", at: 20 }] }]} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 380 }}>
        <Phrases
          lines={[
            {
              at: at("x-why", "always"),
              text: "It always finds the nearest, even if it's far away",
              tone: "red",
            },
            {
              at: at("x-percent", "order,"),
              text: "Look at the order. Test which limit works",
              tone: "green",
            },
          ]}
        />
      </div>
    </>
  );
};

export const MistakeJargon = () => {
  const { at } = useCues();
  return (
    <>
      <Terminals height={330} panes={[{ title: "Terminal", plays: [{ session: "jargon", at: 20 }] }]} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 380 }}>
        <Phrases
          lines={[
            { at: at("y-over", "Dropout"), text: "Dropout is missing", tone: "red" },
            {
              at: at("y-why", "single"),
              text: "Weak: single technical words, names, numbers",
              tone: "amber",
            },
            { at: at("y-both", "both."), text: "Good systems use both kinds of search", tone: "green" },
          ]}
        />
      </div>
    </>
  );
};

export const MistakeMix = () => {
  const { at } = useCues();
  return (
    <Rows
      split={600}
      rows={[
        { at: at("z-mix", "store"), left: "Papers: model A", right: "Question: model B", tone: "red" },
        {
          at: at("z-map", "another"),
          left: "A place on another map",
          right: "Looks fine, means nothing",
          tone: "red",
        },
        {
          at: at("z-fix", "save"),
          left: "Save the model's name",
          right: "New model? Calculate everything again",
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
        { at: at("e-do"), text: "Find the paper that's most similar to LoRA" },
        { at: at("e-hint", "already"), text: "You already have all the vectors" },
        { at: at("e-hint", "But"), text: "Don't compare LoRA with itself" },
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
          from={7}
          to={17}
          focus={[
            { lines: [11, 12, 13], at: at("s-code", "compare"), tone: "blue" },
            { lines: [14], at: at("s-code", "skip"), tone: "amber" },
          ]}
        />
      </Layer>
      <Layer at={out}>
        <Terminals
          height={280}
          panes={[{ title: "Terminal", plays: [{ session: "solution", at: out - 30 }] }]}
        />
        <div style={{ position: "absolute", left: 0, right: 0, top: 340 }}>
          <Phrases
            lines={[
              {
                at: at("s-out", "eight"),
                text: "Among eight papers, there may be no better neighbour",
                tone: "amber",
              },
            ]}
          />
        </div>
      </Layer>
    </>
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("u-one"), text: "An embedding is a text as a list of numbers" },
        { at: at("u-two"), text: "Similar meaning, similar direction: cosine similarity" },
        { at: at("u-three"), text: "The search always finds a neighbour, good or bad" },
      ]}
      next="vector search with pgvector"
      nextAt={at("u-next", "Next,")}
    />
  );
};
