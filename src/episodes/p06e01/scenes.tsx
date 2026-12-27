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
      <EpisodeTitle kicker="Phase 6, episode 1" title="What an agent is" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            { at: at("i-clear", "chatbot"), left: "“Every chatbot”", right: "Too much", tone: "neutral" },
            {
              at: at("i-clear", "robot"),
              left: "“A robot that does my job”",
              right: "Too vague",
              tone: "neutral",
            },
            {
              at: at("i-plan", "What"),
              left: "Today",
              right: "What it is, and when you need one",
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
          at: at("c-flow", "workflow,"),
          name: "Workflow",
          example: "search → write",
          meaning: "Your code decides what happens next",
          tone: "blue",
        },
        {
          at: at("c-agent", "agent,"),
          name: "Agent",
          example: "search? again? done?",
          meaning: "The model decides what happens next",
          tone: "violet",
        },
        {
          at: at("c-loop", "chooses"),
          name: "Agent loop",
          example: "choose → do → look → …",
          meaning: "Repeated until the model is done",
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
          at: at("w-who", "You,"),
          left: "You decide",
          right: "Workflow",
          body: "When you write the code",
          tone: "blue",
        },
        {
          at: at("w-who", "model,"),
          left: "The model decides",
          right: "Agent",
          body: "While it's running",
          tone: "violet",
        },
        {
          at: at("w-price", "strength."),
          left: "Things you didn't plan",
          right: "The strength, and the danger",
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
      split={560}
      rows={[
        {
          at: at("a-train", "train."),
          left: "The train",
          right: "Workflow",
          body: "Fast, cheap, always the same way",
          tone: "blue",
        },
        {
          at: at("a-taxi", "taxi."),
          left: "The taxi",
          right: "Agent",
          body: "Flexible, costs more, strange routes",
          tone: "violet",
        },
        {
          at: at("a-walk", "walk."),
          left: "On foot",
          right: "Neither",
          body: "Just across the street",
          tone: "green",
        },
      ]}
    />
  );
};

export const Architecture = () => {
  const { at, end } = useCues();
  const [agent, loop, exit] = [at("r-agent"), at("r-loop"), at("r-exit")];
  const line = at("r-flow", "Question,");
  return (
    <Diagram
      width={STAGE.width}
      height={570}
      nodes={[
        { id: "q", x: 0, y: 0, w: 300, h: 130, title: "Question", tone: "blue", at: line },
        { id: "s", x: 460, y: 0, w: 300, h: 130, title: "Search", tone: "blue", at: at("r-flow", "search,") },
        { id: "w", x: 920, y: 0, w: 300, h: 130, title: "Write", tone: "blue", at: at("r-flow", "write,") },
        {
          id: "a",
          x: 1380,
          y: 0,
          w: 300,
          h: 130,
          title: "Answer",
          tone: "blue",
          at: at("r-flow", "answer."),
        },
        { id: "q2", x: 0, y: 390, w: 300, h: 150, title: "Question", tone: "violet", at: agent },
        {
          id: "m",
          x: 560,
          y: 390,
          w: 380,
          h: 150,
          title: "Model",
          detail: "what's next?",
          tone: "violet",
          at: at("r-agent", "model"),
          active: [[loop, end("r-loop")]],
        },
        {
          id: "t",
          x: 610,
          y: 200,
          w: 280,
          h: 110,
          title: "Tool",
          detail: "search",
          tone: "amber",
          at: at("r-agent", "tool,"),
        },
        { id: "a2", x: 1380, y: 390, w: 300, h: 150, title: "Answer", tone: "violet", at: exit },
      ]}
      edges={[
        { from: "q", to: "s", at: at("r-flow", "search,") },
        { from: "s", to: "w", at: at("r-flow", "write,") },
        { from: "w", to: "a", at: at("r-flow", "answer."), flow: [at("r-flow", "straight"), end("r-flow")] },
        { from: "q2", to: "m", at: at("r-agent", "model"), tone: "violet" },
        {
          from: "m",
          to: "t",
          at: at("r-agent", "tool,"),
          tone: "amber",
          exit: "top",
          enter: "bottom",
          shift: -60,
          flow: [at("r-agent", "tool,") + 20, end("r-loop")],
        },
        {
          from: "t",
          to: "m",
          at: at("r-agent", "result"),
          tone: "amber",
          exit: "bottom",
          enter: "top",
          shift: 60,
          flow: [at("r-agent", "result") + 20, end("r-loop")],
        },
        {
          from: "m",
          to: "a2",
          at: exit + 6,
          tone: "violet",
          label: "done",
          flow: [exit + 26, end("r-exit")],
        },
      ]}
    />
  );
};

export const CodeFlow = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="workflow.py"
      from={6}
      to={18}
      focus={[
        { lines: [8], at: at("k-flow", "search"), tone: "blue" },
        { lines: [13, 14], at: at("k-flow", "give"), tone: "violet" },
        { lines: [8, 9], at: at("k-one"), tone: "green" },
      ]}
    />
  );
};

export const LinesAgent = () => {
  const { at } = useCues();
  const loop = at("l-loop");
  return (
    <>
      <Layer at={4} until={loop}>
        <Demo
          filename="agent.py"
          from={6}
          to={11}
          focus={[{ lines: [6, 7], at: at("l-rules", "search"), tone: "blue" }]}
        />
      </Layer>
      <Layer at={loop}>
        <Demo
          filename="agent.py"
          from={13}
          to={27}
          focus={[
            { lines: [13, 14, 15, 16], at: loop + 4, tone: "blue" },
            { lines: [19, 20, 21], at: at("l-done"), tone: "green" },
            { lines: [23, 24, 25, 26, 27], at: at("l-tool"), tone: "amber" },
            { lines: [13], at: at("l-five"), tone: "red" },
          ]}
        />
      </Layer>
    </>
  );
};

export const Terminal = () => {
  const { at } = useCues();
  const agent = at("t-agent");
  return (
    <>
      <Layer at={4} until={agent}>
        <Terminals
          height={330}
          panes={[{ title: "Terminal", plays: [{ session: "workflow", at: at("t-flow") - 40 }] }]}
        />
      </Layer>
      <Layer at={agent}>
        <Terminals
          height={400}
          panes={[{ title: "Terminal", plays: [{ session: "agent", at: agent - 20 }] }]}
        />
        <div style={{ position: "absolute", left: 0, right: 0, top: 445 }}>
          <Phrases lines={[{ at: at("t-cost", "Two"), text: "2 model calls instead of 1", tone: "amber" }]} />
        </div>
      </Layer>
    </>
  );
};

export const TerminalSimple = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={260}
      panes={[{ title: "Terminal", plays: [{ session: "simple", at: at("s-two", "What") }] }]}
    />
  );
};

export const Decide = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rowHeight={135}
      rows={[
        { at: at("d-none", "Sorting"), left: "Sort papers by year", right: "Normal code", tone: "green" },
        { at: at("d-one", "summarise"), left: "Summarise one paper", right: "One model call", tone: "blue" },
        { at: at("d-flow", "workflow."), left: "Answer from the papers", right: "Workflow", tone: "amber" },
        { at: at("d-agent", "agent."), left: "Compare, research", right: "Agent", tone: "violet" },
      ]}
    />
  );
};

export const MistakeAll = () => {
  const { at } = useCues();
  return (
    <Rows
      split={600}
      rows={[
        {
          at: at("x-all", "slower,"),
          left: "An agent for everything",
          right: "Slower, more expensive, hard to test",
          tone: "red",
        },
        { at: at("x-first", "simplest"), left: "Start simple", right: "Add freedom later", tone: "green" },
      ]}
    />
  );
};

export const MistakeMemory = () => {
  const { at } = useCues();
  return (
    <Rows
      split={760}
      rows={[
        {
          at: at("y-lazy", "search"),
          left: "“Search when you need facts”",
          right: "It didn't search at all",
          tone: "red",
        },
        { at: at("y-rule"), left: "“Always search the papers first”", right: "It searches", tone: "green" },
        { at: at("y-rule", "check"), left: "And", right: "Check that it does", tone: "blue" },
      ]}
    />
  );
};

export const MistakePower = () => {
  const { at } = useCues();
  return (
    <Rows
      split={600}
      rows={[
        {
          at: at("z-power", "delete"),
          left: "delete_file, send_email",
          right: "One day, at the wrong moment",
          tone: "red",
        },
        { at: at("z-small", "only"), left: "search_papers", right: "Only what it needs", tone: "green" },
      ]}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-one", "translate"), text: "Translate a summary into French" },
        { at: at("e-one", "count"), text: "Count the papers from this year" },
        { at: at("e-three", "when"), text: "New paper: read, summarise, send an email" },
        { at: at("e-three", "find"), text: "Why do two papers have different results?" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  return (
    <Rows
      split={760}
      rowHeight={135}
      rows={[
        { at: at("o-one", "one"), left: "Translate a summary", right: "One model call", tone: "blue" },
        { at: at("o-one", "normal"), left: "Count papers", right: "Normal code", tone: "green" },
        { at: at("o-three", "workflow."), left: "Read, summarise, send", right: "Workflow", tone: "amber" },
        {
          at: at("o-four", "agent."),
          left: "Why are the results different?",
          right: "Agent",
          tone: "violet",
        },
      ]}
    />
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("u-one"), text: "Workflow: your code decides. Agent: the model decides" },
        { at: at("u-two"), text: "More flexible, but slower, more expensive, harder to test" },
        { at: at("u-three"), text: "Take the simplest thing that does the job" },
      ]}
      next="an agent loop by hand"
      nextAt={at("u-next", "hand.")}
    />
  );
};
