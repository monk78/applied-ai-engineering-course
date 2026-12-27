import { AbsoluteFill } from "remotion";
import {
  Cards,
  Demo,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
  Layer,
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
      <EpisodeTitle kicker="Phase 6, episode 3" title="LangGraph fundamentals" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-last", "loop"),
              left: "Our loop by hand",
              right: "44 lines, and clear",
              tone: "green",
            },
            {
              at: at("i-grow", "plan,"),
              left: "Plan, ask, run in parallel",
              right: "A mess, in one loop",
              tone: "red",
            },
            { at: at("i-plan", "LangGraph."), left: "Today", right: "LangGraph", tone: "violet" },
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
          at: at("c-graph", "graph"),
          name: "Graph",
          example: "boxes and arrows",
          meaning: "A drawing that LangGraph can run",
          tone: "blue",
        },
        {
          at: at("c-node", "node"),
          name: "Node",
          example: "def model(state)",
          meaning: "A function that does one step",
          tone: "violet",
        },
        {
          at: at("c-edge", "edge"),
          name: "Edge",
          example: "model → tools",
          meaning: "What comes next",
          tone: "amber",
        },
        {
          at: at("c-state", "state"),
          name: "State",
          example: "{messages: […]}",
          meaning: "The data that travels along",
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
      split={620}
      rows={[
        { at: at("w-if", "if,"), left: "if and while", right: "Works, too", tone: "neutral" },
        { at: at("w-see", "see"), left: "A graph", right: "You can see the way", tone: "blue" },
        {
          at: at("w-free", "between"),
          left: "Between the steps",
          right: "Save, wait, run in parallel",
          tone: "green",
        },
      ]}
    />
  );
};
export const Analogy = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("a-folder", "folder."),
          left: "The folder",
          right: "State",
          body: "It goes from desk to desk",
          tone: "green",
        },
        {
          at: at("a-desk", "desk"),
          left: "The desks",
          right: "Nodes",
          body: "Each one adds a page",
          tone: "violet",
        },
        {
          at: at("a-list", "list"),
          left: "The list on the wall",
          right: "Edges",
          body: "After this desk, that one",
          tone: "amber",
        },
      ]}
    />
  );
};
export const Architecture = () => {
  const { at, end } = useCues();
  const back = at("r-back", "back");
  const stop = at("r-end", "end.");
  return (
    <Diagram
      width={STAGE.width}
      height={480}
      nodes={[
        { id: "s", x: 0, y: 0, w: 280, h: 130, title: "START", tone: "blue", at: at("r-start", "start.") },
        {
          id: "m",
          x: 620,
          y: 0,
          w: 400,
          h: 130,
          title: "model",
          detail: "asks the language model",
          tone: "violet",
          at: at("r-start", "model."),
          active: [[at("r-choice"), end("r-choice")]],
        },
        {
          id: "t",
          x: 620,
          y: 320,
          w: 400,
          h: 130,
          title: "tools",
          detail: "searches, reads",
          tone: "amber",
          at: at("r-choice", "tools."),
        },
        { id: "e", x: 1360, y: 0, w: 320, h: 130, title: "END", tone: "green", at: stop },
      ]}
      edges={[
        { from: "s", to: "m", at: at("r-start", "model."), tone: "blue" },
        {
          from: "m",
          to: "t",
          at: at("r-choice", "tools."),
          tone: "amber",
          dashed: true,
          exit: "bottom",
          enter: "top",
          shift: -80,
        },
        {
          from: "t",
          to: "m",
          at: back,
          tone: "violet",
          exit: "top",
          enter: "bottom",
          shift: 80,
          flow: [back + 20, end("r-back")],
        },
        { from: "m", to: "e", at: stop, tone: "green", dashed: true, label: "no tool" },
      ]}
    />
  );
};
export const CodeSmall = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="small.py"
      from={7}
      to={18}
      focus={[
        { lines: [7, 8, 9], at: at("k-state", "state"), tone: "green" },
        { lines: [12, 13], at: at("k-node"), tone: "violet" },
        { lines: [16, 17], at: at("k-second"), tone: "blue" },
      ]}
    />
  );
};
export const LinesBuild = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="small.py"
      from={20}
      to={29}
      focus={[
        { lines: [20, 21, 22], at: at("l-build", "create"), tone: "violet" },
        { lines: [23, 24, 25], at: at("l-edges"), tone: "amber" },
        { lines: [26], at: at("l-compile"), tone: "green" },
      ]}
    />
  );
};
export const LinesReducer = () => {
  const { at } = useCues();
  return (
    <>
      <Demo
        filename="small.py"
        from={7}
        to={9}
        focus={[
          { lines: [8], at: at("d-word", "word,"), tone: "amber" },
          { lines: [9], at: at("d-add"), tone: "green" },
        ]}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 300 }}>
        <Rows
          split={760}
          rowHeight={130}
          rows={[
            { at: at("d-word", "replaces"), left: "“hey”, then “HEY”", right: "“HEY”", tone: "amber" },
            { at: at("d-how", "lists"), left: "[a] + [b]", right: "[a, b]", tone: "green" },
          ]}
        />
      </div>
    </>
  );
};
export const TerminalSmall = () => {
  const { at } = useCues();
  return (
    <Terminals height={260} panes={[{ title: "Terminal", plays: [{ session: "small", at: at("t-run") }] }]} />
  );
};
export const LinesAgent = () => {
  const { at } = useCues();
  const tools = at("m-tools");
  return (
    <>
      <Layer at={4} until={tools}>
        <Demo
          filename="agent.py"
          from={15}
          to={23}
          focus={[
            { lines: [15, 16], at: at("m-state", "state"), tone: "green" },
            { lines: [19, 20, 21, 22, 23], at: at("m-model"), tone: "violet" },
          ]}
        />
      </Layer>
      <Layer at={tools}>
        <Demo
          filename="agent.py"
          from={26}
          to={32}
          focus={[
            { lines: [30], at: at("m-tools", "runs"), tone: "amber" },
            { lines: [31, 32], at: at("m-tools", "results"), tone: "green" },
          ]}
        />
      </Layer>
    </>
  );
};

export const LinesRoute = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="agent.py"
      from={35}
      to={45}
      focus={[
        { lines: [35, 36], at: at("e-route", "function"), tone: "blue" },
        { lines: [43], at: at("e-cond"), tone: "violet" },
        { lines: [44], at: at("e-loop"), tone: "amber" },
      ]}
    />
  );
};
export const TerminalAgent = () => {
  const { at } = useCues();
  const ask = at("g-ask");
  return (
    <>
      <Layer at={4} until={ask}>
        <Terminals height={330} panes={[{ title: "Terminal", plays: [{ session: "draw", at: 10 }] }]} />
      </Layer>
      <Layer at={ask}>
        <Terminals height={560} panes={[{ title: "Terminal", plays: [{ session: "agent", at: ask + 6 }] }]} />
      </Layer>
    </>
  );
};
export const MistakeReducer = () => {
  const { at } = useCues();
  return (
    <>
      <Demo
        filename="forgot.py"
        from={6}
        to={11}
        focus={[{ lines: [7], at: at("x-run", "notes"), tone: "red" }]}
        height={330}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 360 }}>
        <Terminals
          height={170}
          panes={[{ title: "Terminal", plays: [{ session: "forgot", at: at("x-run", "notes") }] }]}
        />
      </div>
    </>
  );
};
export const MistakeChange = () => {
  const { at } = useCues();
  return (
    <Rows
      split={860}
      rows={[
        {
          at: at("y-append", "append."),
          left: 'state["notes"].append(…)',
          right: "Works by accident",
          tone: "red",
        },
        {
          at: at("y-return", "return"),
          left: 'return {"notes": […]}',
          right: "The library knows",
          tone: "green",
        },
      ]}
    />
  );
};
export const MistakeEvery = () => {
  const { at } = useCues();
  return (
    <Rows
      split={760}
      rows={[
        {
          at: at("z-three", "Three"),
          left: "Always the same three steps",
          right: "Three function calls",
          tone: "blue",
        },
        { at: at("z-when", "loops,"), left: "Loops, branches, breaks", right: "A graph", tone: "green" },
      ]}
    />
  );
};
export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("u-task", "word"), text: "Double the word only if it's shorter than 5 letters" },
        { at: at("u-hint", "function"), text: "Hint: a function that decides" },
        { at: at("u-hint", "conditional"), text: "And a conditional edge after shout" },
      ]}
      pauseAt={at("u-pause")}
    />
  );
};
export const Solution = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="short.py"
      from={8}
      to={18}
      focus={[
        { lines: [8, 9], at: at("o-route"), tone: "blue" },
        { lines: [16], at: at("o-edge", "conditional"), tone: "violet" },
      ]}
    />
  );
};
export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("v-one"), text: "Nodes work, edges connect, the state travels" },
        { at: at("v-two"), text: "A reducer joins old and new" },
        { at: at("v-three"), text: "A conditional edge chooses the way" },
      ]}
      next="Routing and loops"
      nextAt={at("v-next", "choices.")}
    />
  );
};
