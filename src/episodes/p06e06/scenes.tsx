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
      <EpisodeTitle kicker="Phase 6, episode 6" title="Human in the loop" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={760}
          rowHeight={118}
          rows={[
            {
              at: at("i-free", "reads."),
              left: "An agent that only reads",
              right: "Let it decide",
              tone: "green",
            },
            {
              at: at("i-more", "email?"),
              left: "An email, an hour, real money",
              right: "Who looks at it first?",
              tone: "amber",
            },
            { at: at("i-plan", "asks"), left: "Today", right: "The graph stops, and asks", tone: "violet" },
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
          at: at("c-loop", "Human"),
          name: "Human in the loop",
          example: "yes / no / like this",
          meaning: "A person decides at an important point",
          tone: "green",
        },
        {
          at: at("c-inter", "interrupt"),
          name: "Interrupt",
          example: "interrupt(plan)",
          meaning: "Save the state, stop, and wait",
          tone: "amber",
        },
        {
          at: at("c-resume", "resume"),
          name: "Resume",
          example: "Command(resume=…)",
          meaning: "Go on, with the answer",
          tone: "blue",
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
        { at: at("w-input", "input."), left: "input()", right: "The program stays open", tone: "neutral" },
        {
          at: at("w-block", "restarts,"),
          left: "After a restart",
          right: "The question is gone",
          tone: "red",
        },
        {
          at: at("w-stop", "stops."),
          left: "interrupt()",
          right: "Nothing runs, the state waits",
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
      split={760}
      rows={[
        {
          at: at("a-form", "desk,"),
          left: "The form on the desk",
          right: "Interrupt",
          body: "And you go home",
          tone: "amber",
        },
        {
          at: at("a-sign", "signed."),
          left: "The signature, or a note",
          right: "Resume",
          body: "“Only half as much, please”",
          tone: "blue",
        },
        { at: at("a-stand", "night."), left: "Standing there all night", right: "input()", tone: "red" },
      ]}
    />
  );
};
export const Architecture = () => {
  const { at, end } = useCues();
  const ask = at("r-stop", "question");
  const yes = at("r-yes", "search.");
  const no = at("r-no", "straight");
  return (
    <Diagram
      width={STAGE.width}
      height={500}
      nodes={[
        {
          id: "p",
          x: 0,
          y: 0,
          w: 380,
          h: 140,
          title: "make_plan",
          detail: "three searches",
          tone: "blue",
          at: at("r-plan", "plan."),
        },
        {
          id: "a",
          x: 640,
          y: 0,
          w: 380,
          h: 140,
          title: "approve",
          detail: "stops here",
          tone: "amber",
          at: at("r-stop", "approve."),
          active: [[at("r-stop", "stops."), yes]],
        },
        {
          id: "h",
          x: 640,
          y: 340,
          w: 380,
          h: 140,
          title: "Human",
          detail: "yes, no, or change",
          tone: "green",
          at: ask,
        },
        { id: "s", x: 1300, y: 0, w: 380, h: 140, title: "search", tone: "violet", at: yes },
        { id: "e", x: 1300, y: 340, w: 380, h: 140, title: "END", tone: "red", at: no },
      ]}
      edges={[
        { from: "p", to: "a", at: at("r-stop", "approve."), tone: "blue" },
        {
          from: "a",
          to: "h",
          at: ask,
          tone: "amber",
          exit: "bottom",
          enter: "top",
          shift: -60,
          flow: [ask + 20, end("r-stop")],
        },
        {
          from: "h",
          to: "a",
          at: at("r-yes", "yes,"),
          tone: "green",
          exit: "top",
          enter: "bottom",
          shift: 60,
          flow: [at("r-yes", "yes,") + 20, end("r-yes")],
        },
        { from: "a", to: "s", at: yes, tone: "violet" },
        { from: "a", to: "e", at: no, tone: "red", exit: "right", enter: "left", shift: 40 },
      ]}
    />
  );
};
export const CodePlan = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="research.py"
      from={14}
      to={26}
      focus={[
        { lines: [21, 22, 23, 24], at: at("k-ask", "model"), tone: "blue" },
        { lines: [25, 26], at: at("k-state"), tone: "green" },
        { lines: [16], at: at("k-state", "plan."), tone: "green" },
      ]}
    />
  );
};
export const LinesApprove = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="research.py"
      from={29}
      to={33}
      focus={[
        { lines: [30], at: at("l-inter"), tone: "amber" },
        { lines: [31, 32], at: at("l-stop"), tone: "red" },
        { lines: [33], at: at("l-command"), tone: "green" },
      ]}
    />
  );
};
export const LinesAsk = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="ask.py"
      from={12}
      to={25}
      focus={[
        { lines: [12, 13], at: at("m-ask", "question,"), tone: "blue" },
        { lines: [14, 15, 16, 17], at: at("m-resume"), tone: "green" },
        { lines: [22], at: at("m-thread"), tone: "amber" },
        { lines: [24, 25], at: at("m-result"), tone: "violet" },
      ]}
    />
  );
};
export const TerminalAsk = () => {
  const { at } = useCues();
  const change = at("t-change");
  return (
    <>
      <Layer at={4} until={change}>
        <Terminals
          height={430}
          panes={[{ title: "Terminal", plays: [{ session: "plan", step: 0, at: at("t-ask") }] }]}
        />
      </Layer>
      <Layer at={change}>
        <Terminals
          height={330}
          panes={[{ title: "Terminal", plays: [{ session: "plan", step: 1, at: change + 6 }] }]}
        />
      </Layer>
    </>
  );
};
export const TerminalTwice = () => {
  const { at } = useCues();
  const run = at("p-run");
  const fix = at("p-fix");
  return (
    <>
      <Layer at={4} until={run}>
        <Demo
          filename="twice.py"
          from={12}
          to={14}
          focus={[
            { lines: [13], at: at("p-code", "email,"), tone: "red" },
            { lines: [14], at: at("p-code", "asks."), tone: "amber" },
          ]}
        />
      </Layer>
      <Layer at={run}>
        <Terminals height={320} panes={[{ title: "Terminal", plays: [{ session: "twice", at: run + 4 }] }]} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 370 }}>
          <Phrases
            lines={[
              { at: at("p-why", "first"), text: "The node starts again from its first line", tone: "red" },
              { at: fix, text: "Only once? After the interrupt, in its own node", tone: "green" },
            ]}
          />
        </div>
      </Layer>
    </>
  );
};
export const MistakeLate = () => {
  const { at } = useCues();
  return (
    <Rows
      split={700}
      rows={[
        { at: at("x-late", "after"), left: "After the expensive step", right: "“Too bad”", tone: "red" },
        { at: at("x-before"), left: "Before it can't be undone", right: "A real decision", tone: "green" },
      ]}
    />
  );
};
export const MistakeOften = () => {
  const { at } = useCues();
  return (
    <Rows
      split={700}
      rows={[
        {
          at: at("y-often", "ten"),
          left: "Ten questions",
          right: "Yes, yes, yes, without reading",
          tone: "red",
        },
        {
          at: at("y-rare", "matters."),
          left: "One question that matters",
          right: "Somebody thinks about it",
          tone: "green",
        },
      ]}
    />
  );
};
export const MistakeTry = () => {
  const { at } = useCues();
  return (
    <Rows
      split={700}
      rows={[
        { at: at("z-try", "catch"), left: "except Exception", right: "Swallows the stop", tone: "red" },
        { at: at("z-swallow", "Keep"), left: "interrupt()", right: "Outside of try", tone: "green" },
      ]}
    />
  );
};
export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-task", "delete"), text: "The assistant can delete a paper" },
        { at: at("e-task", "What"), text: "What does the human see?" },
        { at: at("e-task", "answer?"), text: "What can they answer?" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};
export const Solution = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("o-see", "title"),
          left: "They see",
          right: "Title, owner, “can't be undone”",
          tone: "amber",
        },
        {
          at: at("o-answer", "Delete,"),
          left: "They answer",
          right: "Delete, or keep",
          body: "No answer: nothing happens",
          tone: "blue",
        },
        { at: at("o-node", "own"), left: "Deleting", right: "In its own node", tone: "green" },
      ]}
    />
  );
};
export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("u-one"), text: "Interrupt stops and asks, resume brings the answer" },
        { at: at("u-two"), text: "In between, only the state waits" },
        { at: at("u-three"), text: "The node starts again from its first line" },
      ]}
      next="Multi-step research"
      nextAt={at("u-next", "Next")}
    />
  );
};
