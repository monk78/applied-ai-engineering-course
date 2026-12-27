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
      <EpisodeTitle kicker="Phase 5, episode 5" title="Your first RAG pipeline" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-parts", "papers."),
              left: "We have",
              right: "Clean papers, chunks, embeddings, a search",
              tone: "blue",
            },
            {
              at: at("i-ask", "question"),
              left: "You ask",
              right: "And get an answer with its sources",
              tone: "green",
            },
            { at: at("i-plan", "RAG,"), left: "The name", right: "RAG", tone: "violet" },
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
          at: at("c-rag", "RAG"),
          name: "RAG",
          example: "retrieval augmented generation",
          meaning: "First find, then write",
          tone: "violet",
        },
        {
          at: at("c-ground"),
          name: "Grounding",
          example: "source → answer",
          meaning: "The answer stands on a source, not on memory",
          tone: "green",
        },
        {
          at: at("c-cite", "citation"),
          name: "Citation",
          example: "… by default [1].",
          meaning: "Shows which source",
          tone: "blue",
        },
      ]}
    />
  );
};

export const Why = () => {
  const { at } = useCues();
  return (
    <>
      <Terminals
        height={260}
        panes={[{ title: "Terminal", plays: [{ session: "alone", at: at("w-alone", "Which") - 10 }] }]}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 310 }}>
        <Phrases
          lines={[
            {
              at: at("w-wrong", "wrong."),
              text: "The paper says: 95% confidence interval error bars, by default",
              tone: "red",
            },
            {
              at: at("w-reason", "memory."),
              text: "Memory: incomplete, a little old, and without your documents",
              tone: "amber",
            },
          ]}
        />
      </div>
    </>
  );
};

export const Analogy = () => {
  const { at } = useCues();
  return (
    <Rows
      split={640}
      rows={[
        {
          at: at("a-closed", "normal"),
          left: "A normal exam",
          right: "The model alone",
          body: "Remember, or guess",
          tone: "red",
        },
        {
          at: at("a-open", "open-book"),
          left: "An open-book exam",
          right: "RAG",
          body: "Find the page, then write",
          tone: "green",
        },
        {
          at: at("a-page", "page"),
          left: "The page number",
          right: "The citation",
          body: "So that others can check it",
          tone: "blue",
        },
      ]}
    />
  );
};

export const Architecture = () => {
  const { at, end } = useCues();
  const [embed, search, prompt, answer] = [at("r-embed"), at("r-search"), at("r-prompt"), at("r-answer")];
  return (
    <Diagram
      width={STAGE.width}
      height={590}
      nodes={[
        {
          id: "question",
          x: 0,
          y: 0,
          w: 380,
          h: 140,
          title: "Question",
          detail: "Which error bars …?",
          tone: "neutral",
          at: at("r-question"),
        },
        {
          id: "embed",
          x: 640,
          y: 0,
          w: 400,
          h: 140,
          title: "Embedding model",
          detail: "text → vector",
          tone: "blue",
          at: embed,
          active: [[embed + 10, end("r-embed")]],
        },
        {
          id: "db",
          x: 1300,
          y: 0,
          w: 380,
          h: 140,
          title: "PostgreSQL",
          detail: "nearest chunks",
          tone: "blue",
          at: search,
          active: [[search + 10, end("r-search")]],
        },
        {
          id: "prompt",
          x: 1300,
          y: 420,
          w: 380,
          h: 160,
          title: "Prompt",
          detail: "rules, 4 chunks, question",
          tone: "amber",
          at: prompt,
          active: [[prompt + 10, end("r-prompt")]],
        },
        {
          id: "llm",
          x: 640,
          y: 420,
          w: 400,
          h: 160,
          title: "Language model",
          detail: "writes",
          tone: "violet",
          at: answer,
          active: [[answer + 10, end("r-answer")]],
        },
        {
          id: "answer",
          x: 0,
          y: 420,
          w: 380,
          h: 160,
          title: "Answer",
          detail: "with its sources",
          tone: "green",
          at: at("r-answer", "writes") + 14,
        },
      ]}
      edges={[
        { from: "question", to: "embed", at: embed + 4, flow: [embed + 24, end("r-embed")] },
        { from: "embed", to: "db", at: search + 4, label: "vector", flow: [search + 24, end("r-search")] },
        {
          from: "db",
          to: "prompt",
          at: prompt + 4,
          tone: "amber",

          exit: "bottom",
          enter: "top",
          flow: [prompt + 24, end("r-prompt")],
        },
        {
          from: "prompt",
          to: "llm",
          at: answer + 4,
          tone: "violet",
          exit: "left",
          enter: "right",
          flow: [answer + 24, end("r-answer")],
        },
        {
          from: "llm",
          to: "answer",
          at: at("r-answer", "writes") + 10,
          tone: "green",
          exit: "left",
          enter: "right",
        },
      ]}
    />
  );
};

export const CodeIngest = () => {
  const { at } = useCues();
  const [ingest, out] = [at("k-ingest"), at("k-out")];
  return (
    <>
      <Layer at={4} until={ingest}>
        <Demo
          filename="models.py"
          from={14}
          to={22}
          focus={[{ lines: [18, 19, 20], at: at("k-table", "paper,"), tone: "blue" }]}
        />
      </Layer>
      <Layer at={ingest} until={out}>
        <Demo
          filename="ingest.py"
          from={28}
          to={35}
          focus={[
            { lines: [28, 29], at: ingest + 4, tone: "blue" },
            { lines: [30], at: at("k-ingest", "embed"), tone: "violet" },
            { lines: [33, 35], at: at("k-ingest", "save"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={out}>
        <Terminals
          height={380}
          panes={[{ title: "Terminal", plays: [{ session: "ingest", at: out - 50 }] }]}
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
      to={12}
      focus={[
        { lines: [9], at: at("l-query", "embed"), tone: "blue" },
        { lines: [10], at: at("l-near", "four"), tone: "green" },
      ]}
    />
  );
};

export const LinesRules = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="rag.py"
      from={9}
      to={12}
      focus={[
        { lines: [10], at: at("m-only", "Use"), tone: "green" },
        { lines: [10], at: at("m-cite"), tone: "blue" },
        { lines: [11], at: at("m-exit"), tone: "amber" },
      ]}
    />
  );
};

export const LinesAnswer = () => {
  const { at } = useCues();
  const send = at("n-send");
  return (
    <>
      <Layer at={4} until={send}>
        <Demo
          filename="rag.py"
          from={15}
          to={20}
          focus={[
            { lines: [16], at: 10, tone: "neutral" },
            { lines: [17, 18, 19, 20], at: at("n-number", "number"), tone: "blue" },
          ]}
        />
      </Layer>
      <Layer at={send}>
        <Demo
          filename="rag.py"
          from={21}
          to={29}
          focus={[
            { lines: [25, 26], at: send + 4, tone: "violet" },
            { lines: [29], at: at("n-both", "return"), tone: "green" },
          ]}
        />
      </Layer>
    </>
  );
};

export const Terminal = () => {
  const { at } = useCues();
  const [api, json] = [at("t-api"), at("t-json")];
  return (
    <>
      <Layer at={4} until={api}>
        <Terminals
          height={380}
          panes={[{ title: "Terminal", plays: [{ session: "ask", at: at("t-ask") - 10 }] }]}
        />
      </Layer>
      <Layer at={api} until={json}>
        <Demo filename="main.py" from={25} to={32} focus={[{ lines: [27], at: api + 16, tone: "green" }]} />
      </Layer>
      <Layer at={json}>
        <Terminals height={380} panes={[{ title: "Terminal", plays: [{ session: "api", at: json - 30 }] }]} />
      </Layer>
    </>
  );
};

export const MistakeExit = () => {
  const { at } = useCues();
  return (
    <>
      <Terminals
        height={400}
        panes={[
          {
            title: "Terminal",
            plays: [
              { session: "unknown", at: at("x-ask", "what") },
              { session: "noexit", at: at("x-without") - 10 },
            ],
          },
        ]}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 445 }}>
        <Phrases
          lines={[{ at: at("x-without", "memory,"), text: "From memory, not from the papers", tone: "red" }]}
        />
      </div>
    </>
  );
};

export const MistakeCite = () => {
  const { at } = useCues();
  return (
    <Rows
      split={600}
      rows={[
        { at: at("y-number", "wrong"), left: "[3]", right: "Can be the wrong source", tone: "amber" },
        {
          at: at("y-number", "doesn't"),
          left: "[7]",
          right: "Doesn't exist, we sent only four",
          tone: "red",
        },
        { at: at("y-check"), left: "So", right: "Check the number, and link the source", tone: "green" },
      ]}
    />
  );
};

export const MistakeBlame = () => {
  const { at } = useCues();
  return (
    <>
      <Terminals
        height={350}
        panes={[{ title: "Terminal", plays: [{ session: "lost", at: at("z-lost", "ask") }] }]}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 395 }}>
        <Phrases
          lines={[
            { at: at("z-look", "All"), text: "4 sources, and all from the wrong paper", tone: "red" },
            { at: at("z-look", "search"), text: "The search was wrong, not the model", tone: "green" },
          ]}
        />
      </div>
    </>
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-do"), text: "Find the numbers in the answer, like [1]" },
        { at: at("e-do", "print"), text: "Print only those sources" },
        { at: at("e-do", "warning."), text: "Print a warning for a number that doesn't exist" },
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
            { lines: [7], at: at("s-code", "finds"), tone: "blue" },
            { lines: [11, 12], at: at("s-print"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={out}>
        <Terminals
          height={300}
          panes={[{ title: "Terminal", plays: [{ session: "solution", at: out - 50 }] }]}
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
        { at: at("u-one"), text: "RAG: first find, then write" },
        { at: at("u-two"), text: "Rules: only the sources, cite them, and a way out" },
        { at: at("u-three"), text: "Bad answer? Look at the sources first" },
      ]}
      next="hybrid search and reranking"
      nextAt={at("u-next", "two")}
    />
  );
};
