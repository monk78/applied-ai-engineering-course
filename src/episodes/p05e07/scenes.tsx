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
      <EpisodeTitle kicker="Phase 5, episode 7" title="Evaluating RAG" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            { at: at("i-feel", "better."), left: "It feels better", right: "But is it?", tone: "amber" },
            {
              at: at("i-change", "change"),
              left: "Every change",
              right: "Can break something, silently",
              tone: "red",
            },
            {
              at: at("i-plan", "measure."),
              left: "Today",
              right: "Measure the search, then the answers",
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
          at: at("c-set", "evaluation"),
          name: "Evaluation set",
          example: "12 questions + evidence",
          meaning: "A test suite for quality",
          tone: "blue",
        },
        {
          at: at("c-recall"),
          name: "Recall",
          example: "9 of 10 → 90%",
          meaning: "How often is the right text found?",
          tone: "green",
        },
        {
          at: at("c-faith"),
          name: "Faithfulness",
          example: "claim → source?",
          meaning: "Is everything supported by the sources?",
          tone: "amber",
        },
        {
          at: at("c-judge", "LLM"),
          name: "LLM as judge",
          example: "YES or NO",
          meaning: "A language model checks the answers",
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
      split={700}
      rows={[
        { at: at("w-search", "recall"), left: "Recall is low", right: "Repair the search", tone: "blue" },
        {
          at: at("w-model", "faithfulness"),
          left: "Faithfulness is low",
          right: "Repair the prompt, or the model",
          tone: "violet",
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
          at: at("a-cook", "tastes"),
          left: "A dish tastes bad",
          right: "The cook, or the ingredients?",
          tone: "red",
        },
        { at: at("a-both", "First,"), left: "What comes in", right: "Recall", tone: "blue" },
        { at: at("a-both", "And"), left: "What comes out", right: "Faithfulness", tone: "violet" },
      ]}
    />
  );
};

export const Architecture = () => {
  const { at, end } = useCues();
  const [set, search, recall, answer, judge] = [
    at("r-set"),
    at("r-search"),
    at("r-recall"),
    at("r-answer"),
    at("r-judge"),
  ];
  return (
    <Diagram
      width={STAGE.width}
      height={560}
      nodes={[
        {
          id: "set",
          x: 0,
          y: 40,
          w: 320,
          h: 140,
          title: "Evaluation set",
          detail: "12 questions",
          tone: "neutral",
          at: set,
        },
        {
          id: "search",
          x: 460,
          y: 40,
          w: 320,
          h: 140,
          title: "Search",
          detail: "4 chunks",
          tone: "blue",
          at: search,
          active: [[search + 10, end("r-search")]],
        },
        {
          id: "model",
          x: 920,
          y: 40,
          w: 320,
          h: 140,
          title: "Language model",
          detail: "writes",
          tone: "violet",
          at: answer,
          active: [[answer + 10, end("r-answer")]],
        },
        { id: "answer", x: 1380, y: 40, w: 300, h: 140, title: "Answer", tone: "neutral", at: answer + 24 },
        {
          id: "recall",
          x: 460,
          y: 380,
          w: 320,
          h: 150,
          title: "Recall",
          detail: "right text found?",
          tone: "green",
          at: recall,
          active: [[recall + 10, end("r-recall")]],
        },
        {
          id: "judge",
          x: 1380,
          y: 380,
          w: 300,
          h: 150,
          title: "Judge",
          detail: "faithful?",
          tone: "amber",
          at: judge,
          active: [[judge + 10, end("r-judge")]],
        },
      ]}
      edges={[
        { from: "set", to: "search", at: search + 4, flow: [search + 24, end("r-search")] },
        {
          from: "search",
          to: "recall",
          at: recall + 4,
          tone: "green",
          exit: "bottom",
          enter: "top",
          flow: [recall + 24, end("r-recall")],
        },
        { from: "search", to: "model", at: answer + 4 },
        { from: "model", to: "answer", at: answer + 20 },
        {
          from: "answer",
          to: "judge",
          at: judge + 4,
          tone: "amber",
          exit: "bottom",
          enter: "top",
          flow: [judge + 24, end("r-judge")],
        },
      ]}
    />
  );
};

export const CodeSet = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="questions.json"
      from={1}
      to={7}
      focus={[
        { lines: [2], at: at("k-file", "question,"), tone: "blue" },
        { lines: [3, 7], at: at("k-real", "own"), tone: "green" },
      ]}
    />
  );
};

export const LinesRecall = () => {
  const { at } = useCues();
  const share = at("l-share");
  return (
    <>
      <Layer at={4} until={share}>
        <Demo
          filename="recall.py"
          from={12}
          to={18}
          focus={[
            { lines: [14, 15], at: at("l-ask"), tone: "blue" },
            { lines: [16, 17], at: at("l-any", "evidence"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={share}>
        <Demo
          filename="recall.py"
          from={21}
          to={26}
          focus={[
            { lines: [23], at: share + 4, tone: "violet" },
            { lines: [21], at: at("l-param", "parameter."), tone: "amber" },
          ]}
        />
      </Layer>
    </>
  );
};

export const TerminalRecall = () => {
  const { at } = useCues();
  return (
    <>
      <Terminals
        height={500}
        panes={[{ title: "Terminal", plays: [{ session: "recall", at: at("t-numbers") - 30 }] }]}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 530 }}>
        <Phrases
          lines={[
            { at: at("t-surprise", "measure."), text: "You only learn this when you measure", tone: "green" },
          ]}
        />
      </div>
    </>
  );
};

export const LinesJudge = () => {
  const { at } = useCues();
  const test = at("m-try");
  return (
    <>
      <Layer at={4} until={test}>
        <Demo
          filename="judge.py"
          from={3}
          to={10}
          focus={[
            { lines: [4], at: at("m-rules", "Is"), tone: "blue" },
            { lines: [5], at: at("m-reason", "reason,"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={test}>
        <Terminals
          height={380}
          panes={[{ title: "Terminal", plays: [{ session: "judge", at: test - 20 }] }]}
        />
      </Layer>
    </>
  );
};

export const TerminalJudge = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={400}
      panes={[{ title: "Terminal", plays: [{ session: "evaluate", at: at("n-run") - 10 }] }]}
    />
  );
};

export const MistakeJudge = () => {
  const { at } = useCues();
  return (
    <>
      <Terminals
        height={380}
        panes={[{ title: "Terminal", plays: [{ session: "why", at: at("x-says") }] }]}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 420 }}>
        <Phrases
          lines={[
            { at: at("x-wrong", "judge"), text: "The judge is wrong, not the answer", tone: "red" },
            { at: at("x-check", "check"), text: "Check some decisions by hand", tone: "green" },
          ]}
        />
      </div>
    </>
  );
};

export const MistakeFew = () => {
  const { at } = useCues();
  return (
    <Rows
      split={600}
      rows={[
        { at: at("y-few", "One"), left: "1 of 12 questions", right: "8%", tone: "amber" },
        {
          at: at("y-grow", "complains"),
          left: "A user complains",
          right: "One more question for the list",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeOnce = () => {
  const { at } = useCues();
  return (
    <Rows
      split={600}
      rows={[
        {
          at: at("z-once", "presentation,"),
          left: "Measured once",
          right: "Old after the next change",
          tone: "red",
        },
        {
          at: at("z-every", "after"),
          left: "After every change",
          right: "Just like your tests",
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
        { at: at("e-do", "function"), text: "Write a function: search with hybrid, then rerank" },
        { at: at("e-do", "give"), text: "Give it to report(), and read the recall" },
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
          focus={[
            { lines: [7, 8], at: at("s-code", "function"), tone: "blue" },
            { lines: [11], at: at("s-code", "pass"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={out}>
        <Terminals
          height={260}
          panes={[{ title: "Terminal", plays: [{ session: "solution", at: out - 40 }] }]}
        />
        <div style={{ position: "absolute", left: 0, right: 0, top: 310 }}>
          <Phrases
            lines={[
              { at: at("s-out", "worse!"), text: "hybrid 92% → reranked 83%", tone: "red" },
              { at: at("s-why", "Without"), text: "It looked perfect, until we measured", tone: "amber" },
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
        { at: at("u-one"), text: "An evaluation set is a test suite for quality" },
        { at: at("u-two"), text: "Recall: the search. Faithfulness: the answer" },
        { at: at("u-three"), text: "Check the judge, and measure after every change" },
      ]}
      next="an ingestion pipeline"
      nextAt={at("u-next", "background,")}
    />
  );
};
