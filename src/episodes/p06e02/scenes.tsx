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
      <EpisodeTitle kicker="Phase 6, episode 2" title="An agent loop by hand" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            { at: at("i-wrong", "exist?"), left: "A wrong name", right: "And then?", tone: "amber" },
            { at: at("i-wrong", "down?"), left: "The database is down", right: "And then?", tone: "amber" },
            { at: at("i-wrong", "stops?"), left: "It never stops", right: "And then?", tone: "red" },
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
          at: at("c-stop", "stopping"),
          name: "Stopping condition",
          example: "done, or a limit",
          meaning: "A reason to leave the loop",
          tone: "blue",
        },
        {
          at: at("c-budget", "budget"),
          name: "Budget",
          example: "6 steps, 20,000 tokens",
          meaning: "What one question may cost",
          tone: "amber",
        },
        {
          at: at("c-error", "tool"),
          name: "Tool error",
          example: "ERROR: No section Need",
          meaning: "Given back to the model, as text",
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
        {
          at: at("w-small", "wrong"),
          left: "A wrong name",
          right: "A good error message",
          body: "The model can repair it",
          tone: "green",
        },
        {
          at: at("w-big", "down,"),
          left: "The database is down",
          right: "A way out",
          body: "The model can't repair it",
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
      split={760}
      rows={[
        { at: at("a-bad", "didn't"), left: "“It didn't work”", right: "Doesn't help anyone", tone: "red" },
        {
          at: at("a-good", "there's"),
          left: "“Not this one, but these”",
          right: "Goes again, finds it",
          tone: "green",
        },
        { at: at("a-time", "five,"), left: "“Back by five”", right: "The limit", tone: "amber" },
      ]}
    />
  );
};
export const Architecture = () => {
  const { at, end } = useCues();
  const back = at("r-back", "goes");
  return (
    <Diagram
      width={STAGE.width}
      height={560}
      nodes={[
        {
          id: "m",
          x: 0,
          y: 200,
          w: 340,
          h: 150,
          title: "Model",
          detail: "what's next?",
          tone: "violet",
          at: at("r-model", "model"),
        },
        {
          id: "t",
          x: 640,
          y: 200,
          w: 340,
          h: 150,
          title: "Run the tool",
          detail: "result or error",
          tone: "amber",
          at: at("r-model", "tool,"),
        },
        { id: "e1", x: 1280, y: 0, w: 400, h: 110, title: "Done", tone: "green", at: at("r-done", "done.") },
        {
          id: "e2",
          x: 1280,
          y: 145,
          w: 400,
          h: 110,
          title: "Too many steps",
          tone: "red",
          at: at("r-more", "steps."),
        },
        {
          id: "e3",
          x: 1280,
          y: 290,
          w: 400,
          h: 110,
          title: "Too many tokens",
          tone: "red",
          at: at("r-more", "tokens."),
        },
        {
          id: "e4",
          x: 1280,
          y: 435,
          w: 400,
          h: 110,
          title: "The same call twice",
          tone: "red",
          at: at("r-more", "same"),
          active: [[at("r-why"), end("r-why")]],
        },
      ]}
      edges={[
        {
          from: "m",
          to: "t",
          at: at("r-model", "tool,"),
          tone: "amber",
          shift: -35,
          flow: [at("r-model", "tool,") + 20, end("r-back")],
        },
        {
          from: "t",
          to: "m",
          at: back,
          tone: "violet",
          exit: "left",
          enter: "right",
          shift: 35,
          flow: [back + 20, end("r-back")],
        },
      ]}
    />
  );
};
export const CodeTools = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="tools.py"
      from={23}
      to={37}
      focus={[
        { lines: [24], at: at("k-two", "read"), tone: "blue" },
        { lines: [26, 27], at: at("k-class", "fields"), tone: "blue" },
        { lines: [29], at: at("k-class", "run"), tone: "violet" },
        { lines: [35, 36], at: at("k-raise"), tone: "amber" },
        { lines: [36], at: at("k-again"), tone: "green" },
      ]}
    />
  );
};
export const LinesRun = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="tools.py"
      from={40}
      to={50}
      focus={[
        { lines: [44], at: at("l-one"), tone: "blue" },
        { lines: [46, 47], at: at("l-one", "First,"), tone: "blue" },
        { lines: [48], at: at("l-check"), tone: "violet" },
        { lines: [49, 50], at: at("l-catch"), tone: "green" },
        { lines: [49], at: at("l-only"), tone: "amber" },
      ]}
    />
  );
};
export const LinesLoop = () => {
  const { at } = useCues();
  const steps = at("m-steps");
  const seen = at("m-seen");
  return (
    <>
      <Layer at={4} until={steps}>
        <Demo
          filename="agent.py"
          from={6}
          to={10}
          focus={[{ lines: [9, 10], at: at("m-limits", "limits."), tone: "amber" }]}
        />
      </Layer>
      <Layer at={steps} until={seen}>
        <Demo
          filename="agent.py"
          from={18}
          to={30}
          focus={[
            { lines: [20], at: steps + 4, tone: "blue" },
            { lines: [24], at: at("m-steps", "add"), tone: "blue" },
            { lines: [26, 27], at: at("m-done"), tone: "green" },
            { lines: [28, 29], at: at("m-budget"), tone: "amber" },
          ]}
        />
      </Layer>
      <Layer at={seen}>
        <Demo
          filename="agent.py"
          from={31}
          to={40}
          focus={[
            { lines: [34, 35, 36], at: seen + 4, tone: "amber" },
            { lines: [37, 39], at: at("m-result"), tone: "violet" },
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
      height={480}
      panes={[{ title: "Terminal", plays: [{ session: "repair", at: at("t-ask") }] }]}
    />
  );
};
export const TerminalVague = () => {
  const { at } = useCues();
  return (
    <>
      <Terminals
        height={330}
        panes={[{ title: "Terminal", plays: [{ session: "vague", at: at("v-code", "same") }] }]}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 400 }}>
        <Phrases lines={[{ at: at("v-lost", "guesses"), text: "It can only guess", tone: "red" }]} />
      </div>
    </>
  );
};
export const TerminalStop = () => {
  const { at } = useCues();
  return (
    <>
      <Terminals
        height={330}
        panes={[{ title: "Terminal", plays: [{ session: "stubborn", at: at("s-busy", "version,") }] }]}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 400 }}>
        <Phrases
          lines={[
            { at: at("s-honest", "honest"), text: "An honest sentence, after two calls", tone: "green" },
          ]}
        />
      </div>
    </>
  );
};
export const MistakeCrash = () => {
  const { at } = useCues();
  return (
    <Rows
      split={700}
      rows={[
        { at: at("x-crash", "error"), left: "raise", right: "One wrong letter ends everything", tone: "red" },
        {
          at: at("x-fix", "text."),
          left: "return the error as text",
          right: "The model can go on",
          tone: "green",
        },
      ]}
    />
  );
};
export const MistakeSecret = () => {
  const { at } = useCues();
  return (
    <Rows
      split={700}
      rows={[
        {
          at: at("y-all", "every"),
          left: "except Exception",
          right: "A password in the answer?",
          tone: "red",
        },
        { at: at("y-fix", "log."), left: "Your log", right: "The whole error", tone: "blue" },
        { at: at("y-fix", "hears:"), left: "The model", right: "“This tool is broken”", tone: "green" },
      ]}
    />
  );
};
export const MistakePrompt = () => {
  const { at } = useCues();
  return (
    <Rows
      split={700}
      rows={[
        { at: at("z-ask", "use"), left: "“Use at most five calls”", right: "A wish", tone: "red" },
        {
          at: at("z-code", "belongs"),
          left: "for _ in range(MAX_STEPS)",
          right: "A limit",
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
        { at: at("e-task", "Add"), text: "Add a limit for time" },
        { at: at("e-task", "sixty"), text: "After 60 seconds, the agent stops" },
        { at: at("e-hint", "module"), text: "Hint: time.monotonic()" },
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
        filename="deadline.py"
        from={3}
        to={11}
        focus={[
          { lines: [7], at: at("o-start", "Now,"), tone: "blue" },
          { lines: [9, 10], at: at("o-check"), tone: "amber" },
        ]}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 510 }}>
        <Phrases
          lines={[{ at: at("o-but", "timeout."), text: "And a timeout for every call", tone: "green" }]}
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
        { at: at("u-one", "Errors"), text: "Errors go back to the model, and say what to do" },
        { at: at("u-two", "limits."), text: "Limits for steps, tokens, time and repeated calls" },
        { at: at("u-two", "All"), text: "All of them in the code, not in the prompt" },
      ]}
      next="LangGraph"
      nextAt={at("u-next", "LangGraph,")}
    />
  );
};
