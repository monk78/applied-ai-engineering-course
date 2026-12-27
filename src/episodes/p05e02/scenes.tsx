import { AbsoluteFill } from "remotion";
import {
  Cards,
  Demo,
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
      <EpisodeTitle kicker="Phase 5, episode 2" title="Vector search with pgvector" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-gone", "calculates"),
              left: "Every start",
              right: "Calculates all vectors again",
              tone: "red",
            },
            {
              at: at("i-loop", "every"),
              left: "Every question",
              right: "Compared with every paper",
              tone: "red",
            },
            {
              at: at("i-plan", "PostgreSQL."),
              left: "One solution",
              right: "PostgreSQL with pgvector",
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
          at: at("c-pgvector"),
          name: "pgvector",
          example: "embedding vector(768)",
          meaning: "A column type for vectors, and distances",
          tone: "blue",
        },
        {
          at: at("c-near", "nearest-neighbour"),
          name: "Nearest-neighbour search",
          example: "ORDER BY distance LIMIT 3",
          meaning: "The rows closest to a point",
          tone: "green",
        },
        {
          at: at("c-index", "HNSW"),
          name: "HNSW index",
          example: "Hierarchical Navigable Small World",
          meaning: "A net of shortcuts to the neighbours",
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
      split={520}
      rows={[
        { at: at("w-one", "Title,"), left: "One row", right: "Title, year, owner and vector", tone: "green" },
        {
          at: at("w-sql", "combine"),
          left: "One query",
          right: "Similar, from last year, and mine",
          tone: "green",
        },
        {
          at: at("w-later", "hundreds"),
          left: "Special databases",
          right: "For hundreds of millions of vectors",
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
      split={640}
      rows={[
        {
          at: at("a-every", "knock"),
          left: "Knock on every door",
          right: "Always exact, and very slow",
          tone: "red",
        },
        {
          at: at("a-road", "motorway"),
          left: "Motorway, road, neighbours",
          right: "HNSW: long ways first, then short ones",
          tone: "green",
        },
        {
          at: at("a-almost", "always."),
          left: "Nearly always the right house",
          right: "The price for the speed",
          tone: "amber",
        },
      ]}
    />
  );
};

export const Architecture = () => {
  const { at } = useCues();
  const start = at("r-points", "Every");
  const net = at("r-points", "connected");
  const hop = at("r-hop", "We");
  const spots = [
    [0.06, 0.2],
    [0.2, 0.42],
    [0.36, 0.6],
    [0.55, 0.66],
    [0.72, 0.78],
    [0.16, 0.78],
    [0.33, 0.24],
    [0.52, 0.36],
    [0.48, 0.9],
    [0.9, 0.55],
    [0.72, 0.42],
    [0.68, 0.12],
    [0.9, 0.22],
    [0.32, 0.9],
  ] as const;
  const path = [0, 1, 2, 3, 4];
  const roads = [
    [0, 1],
    [0, 6],
    [1, 2],
    [1, 5],
    [1, 6],
    [2, 3],
    [2, 7],
    [2, 13],
    [3, 4],
    [3, 7],
    [3, 8],
    [4, 9],
    [4, 8],
    [5, 13],
    [6, 7],
    [7, 10],
    [9, 10],
    [10, 11],
    [11, 12],
    [9, 12],
    [8, 13],
    [10, 3],
  ] as const;
  const hops = [hop, at("r-hop", "again."), at("r-hop", "again.", 2), at("r-stop", "arrived.")];
  return (
    <>
      <Plane
        width={1180}
        height={600}
        points={[
          ...spots.map(([x, y], i) => {
            return {
              x,
              y,
              label: i === 0 ? "start" : "",
              tone: "blue" as const,
              at: start + i * 3,
              side: "bottom" as const,
            };
          }),
          ...path.map((i, k) => ({
            x: spots[i]![0],
            y: spots[i]![1],
            label: "",
            tone: "green" as const,
            at: k === 0 ? at("r-question", "start") : hops[k - 1]! + 14,
          })),
          { x: 0.77, y: 0.87, label: "question", tone: "amber", at: at("r-question", "question.") },
        ]}
        links={[
          ...roads.map(([from, to], i) => ({ from, to, at: net + i * 2, tone: "neutral" as const })),
          ...path.slice(1).map((to, k) => ({ from: path[k]!, to, at: hops[k]!, tone: "green" as const })),
        ]}
      />
      <div style={{ position: "absolute", left: 1240, top: 60, width: 440 }}>
        <Phrases
          lines={[
            { at: at("r-hop"), text: "Who is closer?", tone: "blue" },
            { at: at("r-stop", "arrived."), text: "Nobody? Arrived", tone: "green" },
            { at: at("r-stop", "few"), text: "Only a few points", tone: "amber" },
          ]}
        />
      </div>
    </>
  );
};

export const CodeModel = () => {
  const { at } = useCues();
  const image = at("k-image");
  return (
    <>
      <Layer at={4} until={image}>
        <Demo
          filename="models.py"
          from={14}
          to={20}
          focus={[{ lines: [20], at: at("k-type", "embedding"), tone: "green" }]}
        />
      </Layer>
      <Layer at={image}>
        <Demo
          filename="compose.yaml"
          from={1}
          to={8}
          focus={[{ lines: [3], at: at("k-image", "another"), tone: "green" }]}
        />
      </Layer>
    </>
  );
};

export const LinesFill = () => {
  const { at } = useCues();
  const embed = at("l-embed");
  return (
    <>
      <Layer at={4} until={embed}>
        <Demo
          filename="fill.py"
          from={10}
          to={14}
          focus={[{ lines: [11], at: at("l-extension", "switch"), tone: "violet" }]}
        />
      </Layer>
      <Layer at={embed}>
        <Demo
          filename="fill.py"
          from={14}
          to={22}
          focus={[
            { lines: [16], at: embed + 6, tone: "blue" },
            { lines: [18, 19, 20, 21], at: at("l-save"), tone: "green" },
          ]}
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
      from={9}
      to={15}
      focus={[
        { lines: [9], at: at("m-query", "one"), tone: "blue" },
        { lines: [10], at: at("m-distance"), tone: "violet" },
        { lines: [13], at: at("m-order"), tone: "green" },
        { lines: [15], at: at("m-one"), tone: "amber" },
      ]}
    />
  );
};

export const Terminal = () => {
  const { at } = useCues();
  const [many, index] = [at("t-many"), at("t-index")];
  return (
    <>
      <Layer at={4} until={many}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "fill", at: 10 },
                { session: "search", at: at("t-fill", "search") - 20 },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={many} until={index}>
        <Terminals
          height={330}
          panes={[
            {
              title: "15,000 vectors, no index",
              plays: [{ session: "slow", at: at("t-many", "plan") - 60 }],
            },
          ]}
        />
      </Layer>
      <Layer at={index} until={at("t-fast")}>
        <Demo filename="index.sql" focus={[{ lines: [2], at: at("t-index", "vector"), tone: "green" }]} />
      </Layer>
      <Layer at={at("t-fast")}>
        <Terminals
          height={330}
          panes={[
            { title: "15,000 vectors, with the index", plays: [{ session: "fast", at: at("t-fast") - 30 }] },
          ]}
        />
        <div style={{ position: "absolute", left: 0, right: 0, top: 380 }}>
          <Phrases lines={[{ at: at("t-fast", "Compare"), text: "66 ms before, 3 ms now", tone: "green" }]} />
        </div>
      </Layer>
    </>
  );
};

export const MistakeOperator = () => {
  const { at } = useCues();
  const slow = at("x-slow");
  return (
    <>
      <Layer at={4} until={slow}>
        <Rows
          split={300}
          mono
          rows={[
            { at: at("x-two", "This"), left: "<=>", right: "cosine distance", tone: "green" },
            { at: at("x-two", "this", 2), left: "<->", right: "straight line", tone: "amber" },
          ]}
        />
      </Layer>
      <Layer at={slow}>
        <Terminals
          height={330}
          panes={[{ title: "The same question, with <->", plays: [{ session: "wrong", at: slow }] }]}
        />
        <div style={{ position: "absolute", left: 0, right: 0, top: 380 }}>
          <Phrases lines={[{ at: at("x-check"), text: "Slow? Look at the plan first", tone: "green" }]} />
        </div>
      </Layer>
    </>
  );
};

export const MistakeDimension = () => {
  const { at } = useCues();
  return (
    <>
      <Terminals
        height={260}
        panes={[{ title: "Terminal", plays: [{ session: "dimension", at: at("y-error", "Then") - 50 }] }]}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 320 }}>
        <Phrases
          lines={[
            { at: at("y-error", "good"), text: "Other length: an error. Good", tone: "green" },
            { at: at("y-same", "same"), text: "Same length: no error, wrong results", tone: "red" },
            { at: at("y-fix", "new", 2), text: "New model: new column, all vectors again", tone: "amber" },
          ]}
        />
      </div>
    </>
  );
};

export const MistakeEarly = () => {
  const { at } = useCues();
  return (
    <Rows
      split={600}
      rows={[
        {
          at: at("z-early", "few"),
          left: "A few thousand rows",
          right: "Read everything: fast, and exact",
          tone: "green",
        },
        {
          at: at("z-later"),
          left: "The price of the index",
          right: "Memory, slower saving, a missed neighbour",
          tone: "red",
        },
        { at: at("z-later", "measure,"), left: "So", right: "Measure, then add it", tone: "blue" },
      ]}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-do"), text: "Load LoRA, and find its three nearest neighbours" },
        { at: at("e-hint"), text: "Its vector is already in the row" },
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
          to={14}
          focus={[
            { lines: [7], at: at("s-code", "load"), tone: "blue" },
            { lines: [10], at: at("s-code", "exclude"), tone: "amber" },
            { lines: [11], at: at("s-code", "sort"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={out}>
        <Terminals
          height={300}
          panes={[{ title: "Terminal", plays: [{ session: "solution", at: out - 40 }] }]}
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
        { at: at("u-one"), text: "With pgvector, a vector is just another column" },
        { at: at("u-two"), text: "Sort by the distance, take the first rows" },
        { at: at("u-three"), text: "HNSW is fast, and finds almost everything" },
      ]}
      next="reading documents"
      nextAt={at("u-next", "Next,")}
    />
  );
};
