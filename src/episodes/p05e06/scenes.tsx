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
      <EpisodeTitle kicker="Phase 5, episode 6" title="Hybrid search and reranking" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-missed", "missed"),
              left: "Last time",
              right: "The answer was there, but not found",
              tone: "red",
            },
            { at: at("i-plan", "two"), left: "Step 1", right: "Search in two ways", tone: "blue" },
            {
              at: at("i-plan", "again,"),
              left: "Step 2",
              right: "Read the best results again",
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
          at: at("c-full"),
          name: "Full-text search",
          example: "effect sizes",
          meaning: "A search for words",
          tone: "amber",
        },
        {
          at: at("c-hybrid"),
          name: "Hybrid search",
          example: "words + meaning",
          meaning: "Both searches together",
          tone: "violet",
        },
        {
          at: at("c-fusion", "Rank"),
          name: "Rank fusion",
          example: "2 lists → 1 list",
          meaning: "Looks at the places in both lists",
          tone: "blue",
        },
        {
          at: at("c-rerank", "reranking"),
          name: "Reranking",
          example: "8 → the best 3",
          meaning: "A careful model reads them again",
          tone: "green",
        },
      ]}
    />
  );
};

export const Why = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={470}
      panes={[
        {
          title: "Terminal",
          plays: [
            { session: "meaning", at: at("w-question", "Which") },
            { session: "words", at: at("w-words") - 20 },
          ],
        },
      ]}
    />
  );
};

export const WhyOther = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={470}
      panes={[
        {
          title: "Terminal",
          plays: [
            { session: "wordsfail", at: at("o-ask", "which") },
            { session: "meaninggood", at: at("o-meaning") - 20 },
          ],
        },
      ]}
    />
  );
};

export const Analogy = () => {
  const { at } = useCues();
  return (
    <Rows
      split={700}
      rows={[
        { at: at("a-first", "One"), left: "Knows every word", right: "Full-text search", tone: "amber" },
        {
          at: at("a-second", "topics,"),
          left: "Understands the topics",
          right: "Vector search",
          tone: "blue",
        },
        { at: at("a-expert", "expert"), left: "Reads eight books", right: "The reranker", tone: "green" },
      ]}
    />
  );
};

export const Architecture = () => {
  const { at, end } = useCues();
  const [both, fuse, rerank, three] = [at("r-both", "question"), at("r-fuse"), at("r-rerank"), at("r-three")];
  return (
    <Diagram
      width={STAGE.width}
      height={560}
      nodes={[
        { id: "q", x: 0, y: 190, w: 230, h: 140, title: "Question", tone: "neutral", at: both - 10 },
        {
          id: "meaning",
          x: 350,
          y: 0,
          w: 300,
          h: 140,
          title: "Meaning",
          detail: "its 10 best",
          tone: "blue",
          at: both + 10,
          active: [[both + 20, end("r-lists")]],
        },
        {
          id: "words",
          x: 350,
          y: 380,
          w: 300,
          h: 140,
          title: "Words",
          detail: "its 10 best",
          tone: "amber",
          at: both + 20,
          active: [[both + 30, end("r-lists")]],
        },
        {
          id: "fusion",
          x: 770,
          y: 190,
          w: 260,
          h: 140,
          title: "Fusion",
          detail: "the best 8",
          tone: "violet",
          at: fuse,
          active: [[fuse + 10, end("r-fuse")]],
        },
        {
          id: "rerank",
          x: 1130,
          y: 190,
          w: 270,
          h: 140,
          title: "Reranker",
          detail: "reads all 8",
          tone: "green",
          at: rerank,
          active: [[rerank + 10, end("r-rerank")]],
        },
        {
          id: "prompt",
          x: 1480,
          y: 190,
          w: 200,
          h: 140,
          title: "Prompt",
          detail: "3 chunks",
          tone: "neutral",
          at: three,
        },
      ]}
      edges={[
        { from: "q", to: "meaning", at: both + 8, flow: [both + 28, end("r-both")] },
        { from: "q", to: "words", at: both + 18, tone: "amber", flow: [both + 38, end("r-both")] },
        { from: "meaning", to: "fusion", at: fuse + 2 },
        {
          from: "words",
          to: "fusion",
          at: fuse + 6,
          tone: "amber",
          flow: [fuse + 26, end("r-fuse")],
        },
        { from: "fusion", to: "rerank", at: rerank + 4, tone: "green", flow: [rerank + 24, end("r-rerank")] },
        { from: "rerank", to: "prompt", at: three + 4, tone: "green" },
      ]}
    />
  );
};

export const CodeWords = () => {
  const { at } = useCues();
  const query = at("k-query");
  return (
    <>
      <Layer at={4} until={query}>
        <Terminals
          height={230}
          panes={[{ title: "Terminal", plays: [{ session: "tsvector", at: at("k-vector", "First,") - 20 }] }]}
        />
        <div style={{ position: "absolute", left: 0, right: 0, top: 280 }}>
          <Phrases
            lines={[
              { at: at("k-vector", "comput."), text: "computing → comput", tone: "blue" },
              { at: at("k-vector", "size."), text: "sizes → size", tone: "blue" },
              { at: at("k-vector", "left"), text: "for → left out", tone: "neutral" },
            ]}
          />
        </div>
      </Layer>
      <Layer at={query}>
        <Demo
          filename="search.py"
          from={15}
          to={25}
          focus={[
            { lines: [17], at: query + 4, tone: "blue" },
            { lines: [21], at: at("k-rank"), tone: "amber" },
          ]}
        />
      </Layer>
    </>
  );
};

export const LinesFusion = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="hybrid.py"
      from={5}
      to={13}
      focus={[
        { lines: [8], at: at("l-problem", "two"), tone: "blue" },
        { lines: [9], at: at("l-place", "place."), tone: "violet" },
        { lines: [11], at: at("l-formula"), tone: "amber" },
        { lines: [12, 13], at: at("l-both", "moves"), tone: "green" },
        { lines: [11], at: at("l-name", "sixty"), tone: "amber" },
      ]}
    />
  );
};

export const LinesRerank = () => {
  const { at } = useCues();
  const numbers = at("m-numbers");
  return (
    <>
      <Layer at={4} until={numbers}>
        <Demo
          filename="rerank.py"
          from={9}
          to={11}
          focus={[{ lines: [9], at: at("m-prompt", "which"), tone: "blue" }]}
        />
      </Layer>
      <Layer at={numbers}>
        <Demo
          filename="rerank.py"
          from={13}
          to={25}
          focus={[
            { lines: [18], at: numbers + 4, tone: "amber" },
            { lines: [24, 25], at: at("m-numbers", "short,"), tone: "green" },
          ]}
        />
      </Layer>
    </>
  );
};

export const Terminal = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={560}
      panes={[
        {
          title: "Terminal",
          plays: [
            { session: "hybrid", at: at("t-hybrid", "Our") - 20 },
            { session: "rerank", at: at("t-rerank") - 40 },
          ],
        },
      ]}
    />
  );
};

export const MistakeNames = () => {
  const { at } = useCues();
  return (
    <Rows
      split={600}
      rows={[
        { at: at("x-names", "names,"), left: "scikit-learn", right: "A name", tone: "amber" },
        { at: at("x-names", "error"), left: "ERR_4711", right: "An error code", tone: "amber" },
        { at: at("x-words"), left: "So", right: "Keep the search for words", tone: "green" },
      ]}
    />
  );
};

export const MistakeMany = () => {
  const { at } = useCues();
  return (
    <Rows
      split={600}
      rows={[
        { at: at("y-all", "hundred"), left: "100 chunks", right: "Slow and expensive", tone: "red" },
        {
          at: at("y-few", "careful"),
          left: "First fast, then careful",
          right: "10 + 10 → 8 → 3",
          tone: "green",
        },
        {
          at: at("y-few", "only"),
          left: "The reranker",
          right: "Can't find what wasn't found",
          tone: "amber",
        },
      ]}
    />
  );
};

export const MistakeFeel = () => {
  const { at } = useCues();
  return (
    <Rows
      split={600}
      rows={[
        { at: at("z-one", "three", 2), left: "3 good examples", right: "No proof", tone: "red" },
        { at: at("z-one", "worse."), left: "Other questions", right: "Maybe worse now", tone: "amber" },
        { at: at("z-measure", "measure"), left: "So", right: "Measure, with many questions", tone: "green" },
      ]}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  const task = at("e-do");
  return (
    <>
      <Layer at={4} until={task}>
        <Terminals
          height={360}
          panes={[{ title: "Terminal", plays: [{ session: "before", at: at("e-task", "Which") - 20 }] }]}
        />
      </Layer>
      <Layer at={task}>
        <ExerciseTasks
          tasks={[
            { at: task + 4, text: "Use the hybrid search in rag.py, then rerank" },
            { at: at("e-do", "one"), text: "Change one line, and the imports" },
          ]}
          pauseAt={at("e-pause")}
        />
      </Layer>
    </>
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
          from={18}
          to={23}
          focus={[{ lines: [19], at: at("s-code", "line."), tone: "green" }]}
        />
      </Layer>
      <Layer at={out}>
        <Terminals
          height={320}
          panes={[{ title: "Terminal", plays: [{ session: "after", at: out - 20 }] }]}
        />
        <div style={{ position: "absolute", left: 0, right: 0, top: 370 }}>
          <Phrases lines={[{ at: at("s-out", "Only"), text: "Only the search is better", tone: "green" }]} />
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
        { at: at("u-one"), text: "Vectors find meaning, words find names" },
        { at: at("u-two"), text: "Rank fusion looks at places, not at scores" },
        { at: at("u-three"), text: "A reranker reads the best few again" },
      ]}
      next="evaluating RAG"
      nextAt={at("u-next", "measure")}
    />
  );
};
