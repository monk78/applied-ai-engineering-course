import { AbsoluteFill } from "remotion";
import { Demo, Diagram, EpisodeTitle, ExerciseTasks, Layer, Recap, Rows, Terminals } from "../../components";
import { useCues } from "../../lib/scene";
import { STAGE } from "../../theme/tokens";

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 8, episode 8" title="Handling a production incident" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-hook", "nobody."),
              left: "“The assistant doesn't answer”",
              right: "For nobody",
              tone: "red",
            },
            { at: at("i-feel", "bug."), left: "Look for the bug?", right: "Not now", tone: "amber" },
            {
              at: at("i-today", "break"),
              left: "Today",
              right: "Break it, bring it back, learn from it",
              tone: "green",
            },
          ]}
        />
      </div>
    </AbsoluteFill>
  );
};

export const Idea = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rowHeight={112}
      rows={[
        {
          at: at("c-incident", "users"),
          left: "Incident",
          right: "Users can't work, because of our system",
          tone: "red",
        },
        {
          at: at("c-severity", "bad"),
          left: "Severity",
          right: "1: nobody can work, 2: broken, 3: annoying",
          tone: "amber",
        },
        {
          at: at("c-mitigate", "stop."),
          left: "Mitigate",
          right: "Make it stop, not: understand it",
          tone: "green",
        },
        {
          at: at("c-runbook", "list"),
          left: "Runbook",
          right: "Written when calm, read when not",
          tone: "blue",
        },
        {
          at: at("c-blameless", "what"),
          left: "Blameless review",
          right: "What, and why, not: whose fault",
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
      split={620}
      rows={[
        {
          at: at("w-time", "two"),
          left: "Find the reason",
          right: "Ten minutes, or two days",
          tone: "amber",
        },
        {
          at: at("w-time", "Going"),
          left: "Go back to yesterday's version",
          right: "One minute",
          tone: "green",
        },
        {
          at: at("w-people", "fourteen"),
          left: "Fourteen people",
          right: "Are waiting. They don't care why",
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
      split={620}
      rows={[
        { at: at("a-water", "turn"), left: "Turn off the water", right: "Mitigate", tone: "green" },
        { at: at("a-water", "neighbors"), left: "Tell the neighbors", right: "Communicate", tone: "blue" },
        { at: at("a-hole", "look"), left: "Look for the hole", right: "Find the cause", tone: "amber" },
        {
          at: at("a-hole", "other"),
          left: "Which other pipes are that old?",
          right: "Review",
          tone: "violet",
        },
      ]}
    />
  );
};

export const Architecture = () => {
  const { at } = useCues();
  return (
    <Diagram
      width={STAGE.width}
      height={560}
      nodes={[
        {
          id: "n",
          x: 0,
          y: 0,
          w: 400,
          h: 130,
          tone: "red",
          at: at("d-notice", "notices"),
          title: "Notice",
          detail: "an alarm, or a call",
        },
        {
          id: "s",
          x: 600,
          y: 0,
          w: 400,
          h: 130,
          tone: "amber",
          at: at("d-notice", "severe"),
          title: "Severity",
          detail: "1, 2 or 3",
        },
        {
          id: "t",
          x: 1200,
          y: 0,
          w: 480,
          h: 130,
          tone: "blue",
          at: at("d-tell", "tell"),
          title: "Tell the users",
          detail: "and when they hear from us again",
        },
        {
          id: "m",
          x: 1200,
          y: 400,
          w: 480,
          h: 130,
          tone: "green",
          at: at("d-tell", "stop."),
          title: "Make it stop",
          detail: "go back, switch off, use less",
        },
        {
          id: "c",
          x: 600,
          y: 400,
          w: 400,
          h: 130,
          tone: "blue",
          at: at("d-check", "check"),
          title: "Check",
          detail: "with somebody who had it",
        },
        {
          id: "r",
          x: 0,
          y: 400,
          w: 400,
          h: 130,
          tone: "violet",
          at: at("d-learn", "cause."),
          title: "Cause, then review",
          detail: "better runbook, better tests",
        },
      ]}
      edges={[
        { from: "n", to: "s", at: at("d-notice", "severe"), tone: "neutral" },
        { from: "s", to: "t", at: at("d-tell", "tell"), tone: "neutral" },
        { from: "t", to: "m", at: at("d-tell", "stop."), tone: "green", exit: "bottom", enter: "top" },
        { from: "m", to: "c", at: at("d-check", "check"), tone: "neutral", exit: "left", enter: "right" },
        { from: "c", to: "r", at: at("d-learn", "cause."), tone: "violet", exit: "left", enter: "right" },
      ]}
    />
  );
};

export const Communicate = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("u-first", "nobody"),
          left: "What we see",
          right: "“Nobody gets an answer. We're working on it.”",
          tone: "blue",
        },
        {
          at: at("u-first", "next"),
          left: "When you'll hear from us",
          right: "“The next news comes at 11:00.”",
          tone: "green",
        },
        { at: at("u-next", "again,"), left: "Nothing new at 11:00?", right: "Write anyway", tone: "amber" },
        { at: at("u-guess", "five"), left: "“In five minutes!”", right: "Don't guess", tone: "red" },
      ]}
    />
  );
};

export const Code = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="runbook.md"
      from={1}
      to={9}
      focus={[
        { lines: [3], at: at("k-look", "first"), tone: "blue" },
        { lines: [4], at: at("k-tell", "second"), tone: "blue" },
        { lines: [5, 6, 7], at: at("k-tell", "changed?"), tone: "amber" },
        { lines: [9], at: at("k-last", "cause"), tone: "green" },
      ]}
    />
  );
};

export const TerminalStop = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("t-changed") - 8}>
        <Terminals
          height={440}
          panes={[{ title: "Terminal", plays: [{ session: "see", step: 0, at: at("t-see", "Our") }] }]}
        />
      </Layer>
      <Layer at={at("t-changed") - 8}>
        <Terminals
          height={480}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "mitigate", step: 0, at: at("t-changed") },
                { session: "mitigate", step: 1, at: at("t-back") },
                { session: "mitigate", step: 2, at: at("t-over") },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const Lines = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("l-slots") - 8}>
        <Terminals
          height={560}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "cause", step: 0, at: at("l-log", "log") },
                { session: "cause", step: 1, at: at("l-diff", "compare") },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={at("l-slots") - 8} until={at("l-fix") - 8}>
        <Demo
          filename="releases/1.5/service.py"
          from={16}
          to={21}
          height={380}
          focus={[
            { lines: [18], at: at("l-slots", "Acquire"), tone: "blue" },
            { lines: [20], at: at("l-slots", "Release"), tone: "green" },
            { lines: [19], at: at("l-error", "error,"), tone: "red" },
            { lines: [20], at: at("l-error", "release"), tone: "red" },
          ]}
        />
      </Layer>
      <Layer at={at("l-fix") - 8}>
        <Demo
          filename="releases/1.5.1/service.py"
          from={16}
          to={19}
          height={320}
          focus={[{ lines: [18, 19], at: at("l-fix", "async"), tone: "green" }]}
        />
      </Layer>
    </>
  );
};

export const TerminalTest = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={480}
      panes={[
        {
          title: "Terminal",
          plays: [
            { session: "test", step: 0, at: at("t-red", "With") },
            { session: "test", step: 1, at: at("t-green") },
          ],
        },
      ]}
    />
  );
};

export const Review = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("r-actions") - 8}>
        <Demo
          filename="review.md"
          from={1}
          to={10}
          focus={[
            { lines: [3], at: at("r-impact", "impact."), tone: "red" },
            { lines: [5, 6, 7, 8, 9, 10], at: at("r-timeline", "timeline,"), tone: "blue" },
            { lines: [7, 8], at: at("r-timeline", "gap:"), tone: "amber" },
          ]}
        />
      </Layer>
      <Layer at={at("r-actions") - 8}>
        <Demo
          filename="review.md"
          from={12}
          to={17}
          focus={[{ lines: [14, 15, 16, 17], at: at("r-actions", "steps."), tone: "green" }]}
        />
      </Layer>
    </>
  );
};

export const MistakeHero = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-hero", "nobody."),
          left: "An hour alone, in silence",
          right: "Everybody else is worried",
          tone: "red",
        },
        { at: at("m-hero", "One"), left: "Two people", right: "One repairs, one writes", tone: "green" },
      ]}
    />
  );
};

export const MistakeLive = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-live", "right"),
          left: "Change the code on the server",
          right: "Now you've got two problems",
          tone: "red",
        },
      ]}
    />
  );
};

export const MistakeBlame = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-blame", "guilty"),
          left: "“It was him”",
          right: "Next time, people hide it",
          tone: "red",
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
        { at: at("e-task", "forty"), text: "40 seconds per answer, instead of 4" },
        { at: at("e-task", "Which"), text: "Which severity?" },
        { at: at("e-task", "write"), text: "What do you write to the users?" },
        { at: at("e-task", "could"), text: "What could you do before you know the cause?" },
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
          at: at("o-sev", "two."),
          left: "Severity 2",
          right: "People can work, but it hurts",
          tone: "amber",
        },
        {
          at: at("o-write", "message."),
          left: "“About 40 seconds, still correct”",
          right: "“The next news comes at 9:30.”",
          tone: "blue",
        },
        {
          at: at("o-do", "smaller"),
          left: "Smaller model, fewer sources",
          right: "Only settings",
          tone: "green",
        },
        {
          at: at("o-do", "different"),
          left: "Then the cause",
          right: "What's different on Monday morning?",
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
        { at: at("s-one"), text: "Make it stop first, understand it later" },
        { at: at("s-two"), text: "Tell people early, and when you'll write again" },
        { at: at("s-three"), text: "A review without blame, with names and dates" },
      ]}
      next="Demos, trust and handover"
      nextAt={at("s-next", "show")}
    />
  );
};
