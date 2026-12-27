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
      <EpisodeTitle kicker="Phase 6, episode 4" title="Routing and loops" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={760}
          rowHeight={118}
          rows={[
            {
              at: at("i-ask", "trick"),
              left: "“Trick a picture recogniser”",
              right: "The user",
              tone: "blue",
            },
            {
              at: at("i-fail", "adversarial"),
              left: "“Adversarial attack”",
              right: "The paper",
              tone: "violet",
            },
            {
              at: at("i-plan", "better"),
              left: "Today",
              right: "A better question, a second search",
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
          at: at("c-route", "Routing"),
          name: "Routing",
          example: "def route(state)",
          meaning: "A function chooses the next node",
          tone: "blue",
        },
        {
          at: at("c-grade", "Grading"),
          name: "Grading",
          example: "Useful? yes / no",
          meaning: "Check a result before you use it",
          tone: "violet",
        },
        {
          at: at("c-limit", "recursion"),
          name: "Recursion limit",
          example: "recursion_limit: 10",
          meaning: "The emergency brake",
          tone: "red",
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
        { at: at("w-always", "pipeline"), left: "A pipeline", right: "Always goes on", tone: "neutral" },
        {
          at: at("w-bad", "bad,"),
          left: "A bad search",
          right: "A bad answer, or an invented one",
          tone: "red",
        },
        { at: at("w-human", "other"), left: "You", right: "Try other words", tone: "green" },
      ]}
    />
  );
};
export const Analogy = () => {
  const { at } = useCues();
  return (
    <Rows
      split={820}
      rows={[
        { at: at("a-ask", "shake"), left: "Looks at the shelf", right: "Grade", tone: "violet" },
        {
          at: at("a-word", "experts"),
          left: "“Experts call this something else”",
          right: "Rewrite",
          tone: "amber",
        },
        { at: at("a-stop", "third"), left: "“We don't have it”", right: "Give up, honestly", tone: "green" },
      ]}
    />
  );
};
export const Architecture = () => {
  const { at, end } = useCues();
  const good = at("r-good", "answer.");
  const bad = at("r-bad", "rewrite");
  const back = at("r-bad", "back");
  const give = at("r-give", "give");
  return (
    <Diagram
      width={STAGE.width}
      height={500}
      nodes={[
        { id: "s", x: 0, y: 0, w: 380, h: 140, title: "search", tone: "blue", at: at("r-line", "Search,") },
        {
          id: "g",
          x: 640,
          y: 0,
          w: 380,
          h: 140,
          title: "grade",
          detail: "useful?",
          tone: "violet",
          at: at("r-line", "grades"),
          active: [[at("r-line", "grades"), end("r-line")]],
        },
        {
          id: "a",
          x: 1300,
          y: 0,
          w: 380,
          h: 140,
          title: "answer",
          tone: "green",
          at: at("r-line", "answer."),
        },
        {
          id: "r",
          x: 640,
          y: 330,
          w: 380,
          h: 140,
          title: "rewrite",
          detail: "a better query",
          tone: "amber",
          at: bad,
        },
        {
          id: "u",
          x: 1300,
          y: 330,
          w: 380,
          h: 140,
          title: "give_up",
          detail: "after 3 searches",
          tone: "red",
          at: give,
        },
      ]}
      edges={[
        { from: "s", to: "g", at: at("r-line", "grades"), tone: "blue" },
        { from: "g", to: "a", at: good, tone: "green", label: "yes", flow: [good + 20, end("r-good")] },
        { from: "g", to: "r", at: bad, tone: "amber", exit: "bottom", enter: "top" },
        {
          from: "r",
          to: "s",
          at: back,
          tone: "amber",
          exit: "left",
          enter: "bottom",
          flow: [back + 20, end("r-bad")],
        },
        { from: "g", to: "u", at: give, tone: "red", exit: "right", enter: "left", shift: 40 },
      ]}
    />
  );
};
export const CodeState = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="nodes.py"
      from={7}
      to={13}
      focus={[
        { lines: [8, 9], at: at("k-state", "question,"), tone: "blue" },
        { lines: [8], at: at("k-two"), tone: "green" },
        { lines: [9], at: at("k-two", "query"), tone: "amber" },
        { lines: [10], at: at("k-tries"), tone: "red" },
      ]}
    />
  );
};
export const LinesNodes = () => {
  const { at } = useCues();
  const rewrite = at("l-rewrite");
  return (
    <>
      <Layer at={4} until={rewrite}>
        <Demo
          filename="nodes.py"
          from={24}
          to={35}
          focus={[
            { lines: [25], at: at("l-search"), tone: "blue" },
            { lines: [27], at: at("l-search", "returns"), tone: "blue" },
            { lines: [31, 32, 33, 34], at: at("l-grade"), tone: "violet" },
            { lines: [35], at: at("l-grade", "Yes"), tone: "violet" },
          ]}
        />
      </Layer>
      <Layer at={rewrite}>
        <Demo
          filename="nodes.py"
          from={38}
          to={42}
          focus={[
            { lines: [39, 40, 41], at: rewrite + 4, tone: "amber" },
            { lines: [42], at: at("l-query"), tone: "green" },
          ]}
        />
      </Layer>
    </>
  );
};
export const LinesRoute = () => {
  const { at } = useCues();
  const edges = at("m-edges");
  return (
    <>
      <Layer at={4} until={edges}>
        <Demo
          filename="graph.py"
          from={8}
          to={16}
          focus={[
            { lines: [11], at: at("m-route", "function,"), tone: "blue" },
            { lines: [12, 13], at: at("m-first"), tone: "green" },
            { lines: [14, 15], at: at("m-first", "Not"), tone: "amber" },
            { lines: [16], at: at("m-first", "Otherwise,"), tone: "red" },
            { lines: [11], at: at("m-literal"), tone: "violet" },
          ]}
        />
      </Layer>
      <Layer at={edges}>
        <Demo
          filename="graph.py"
          from={19}
          to={28}
          focus={[
            { lines: [24], at: at("m-edges", "grade"), tone: "violet" },
            { lines: [25], at: at("m-edges", "rewrite,"), tone: "amber" },
          ]}
        />
      </Layer>
    </>
  );
};
export const TerminalTrick = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={500}
      panes={[{ title: "Terminal", plays: [{ session: "trick", at: at("t-first") }] }]}
    />
  );
};
export const TerminalPeru = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={470}
      panes={[{ title: "Terminal", plays: [{ session: "peru", at: at("p-ask", "What") }] }]}
    />
  );
};
export const TerminalLimit = () => {
  const { at } = useCues();
  return (
    <>
      <Demo
        filename="endless.py"
        from={10}
        to={18}
        focus={[
          { lines: [13], at: at("b-forget", "goes"), tone: "red" },
          { lines: [16], at: at("b-error", "ten"), tone: "amber" },
        ]}
        height={390}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 415 }}>
        <Terminals
          height={170}
          panes={[{ title: "Terminal", plays: [{ session: "endless", at: at("b-forget", "always") }] }]}
        />
      </div>
    </>
  );
};
export const MistakeLimit = () => {
  const { at } = useCues();
  return (
    <Rows
      split={700}
      rows={[
        {
          at: at("x-brake", "normal"),
          left: "The recursion limit",
          right: "An error, everything is lost",
          tone: "red",
        },
        { at: at("x-count"), left: "Count in the state", right: "A good last sentence", tone: "green" },
      ]}
    />
  );
};
export const MistakeQuestion = () => {
  const { at } = useCues();
  return (
    <Rows
      split={700}
      rows={[
        {
          at: at("y-same", "overwrite"),
          left: "Question = new query",
          right: "Answers what nobody asked",
          tone: "red",
        },
        { at: at("y-keep", "Search"), left: "Search", right: "With the query", tone: "amber" },
        { at: at("y-keep", "grade"), left: "Grade and answer", right: "With the question", tone: "green" },
      ]}
    />
  );
};
export const MistakePrice = () => {
  const { at } = useCues();
  return (
    <Rows
      split={700}
      rows={[
        { at: at("z-calls", "round"), left: "Every round", right: "Two more model calls", tone: "amber" },
        {
          at: at("z-measure", "most"),
          left: "Most questions need two",
          right: "Repair your search",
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
        { at: at("e-task", "database"), text: "The database is down for a moment" },
        { at: at("e-find", "retry"), text: "Give the search node a retry policy" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};
export const Solution = () => {
  const { at } = useCues();
  return (
    <>
      <Demo
        filename="retry.py"
        from={1}
        to={9}
        focus={[{ lines: [7], at: at("o-policy", "argument,"), tone: "green" }]}
        height={370}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 400 }}>
        <Phrases
          lines={[
            { at: at("o-other", "same"), text: "Broken? The same again", tone: "blue" },
            { at: at("o-other", "loop"), text: "A bad result? Something else", tone: "amber" },
          ]}
        />
      </div>
    </>
  );
};
export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("u-one"), text: "Check a result before you use it" },
        { at: at("u-one", "change"), text: "If it's bad, change something, and try again" },
        { at: at("u-two"), text: "Your code decides, counts, and gives up honestly" },
      ]}
      next="Persistence and memory"
      nextAt={at("u-next", "Next")}
    />
  );
};
