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
      <EpisodeTitle kicker="Phase 8, episode 4" title="Working with ambiguous requirements" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-hook", "faster."),
              left: "Maria",
              right: "“Make our research faster”",
              tone: "amber",
            },
            {
              at: at("i-more", "worse"),
              left: "Jonas",
              right: "“A wrong answer is worse than none”",
              tone: "red",
            },
            {
              at: at("i-today", "check."),
              left: "Today",
              right: "Sentences that a program can check",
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
    <Cards
      cards={[
        {
          at: at("c-ambiguous", "ambiguous"),
          name: "Ambiguous",
          example: "“faster”",
          meaning: "Two people nod, and imagine different things",
          tone: "red",
        },
        {
          at: at("c-question", "question."),
          name: "Clarifying question",
          example: "“How would you notice?”",
          meaning: "Not: what do you want?",
          tone: "blue",
        },
        {
          at: at("c-criteria", "criteria."),
          name: "Acceptance criteria",
          example: "true or false",
          meaning: "Short sentences, checked at the end",
          tone: "green",
        },
        {
          at: at("c-prototype", "prototype"),
          name: "Prototype as a question",
          example: "ten minutes",
          meaning: "Show something quick, and watch",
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
          at: at("w-nod", "nods,"),
          left: "Everybody nods",
          right: "Discovered at the end, most expensive",
          tone: "red",
        },
        {
          at: at("w-guess", "milliseconds."),
          left: "“Faster?”",
          right: "We think of milliseconds, Maria of days",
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
      split={620}
      rows={[
        { at: at("a-car", "city."), left: "A nice red car", right: "A small one for the city", tone: "blue" },
        {
          at: at("a-car", "house."),
          left: "A nice red car",
          right: "One that you can move house with",
          tone: "violet",
        },
        {
          at: at("a-ask", "first"),
          left: "One question",
          right: "What will you do with it on the first day?",
          tone: "green",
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
      height={540}
      nodes={[
        {
          id: "a",
          x: 0,
          y: 0,
          w: 500,
          h: 130,
          tone: "amber",
          at: at("d-wish", "faster."),
          title: "“Make research faster”",
          detail: "a wish",
        },
        {
          id: "b",
          x: 590,
          y: 0,
          w: 500,
          h: 130,
          tone: "blue",
          at: at("d-who", "again."),
          title: "Which part?",
          detail: "finding the place again",
        },
        {
          id: "c",
          x: 1180,
          y: 0,
          w: 500,
          h: 130,
          tone: "blue",
          at: at("d-notice", "sentence"),
          title: "How would you notice?",
          detail: "the sentence and the page",
        },
        {
          id: "d",
          x: 1180,
          y: 360,
          w: 500,
          h: 130,
          tone: "red",
          at: at("d-limit", "invent"),
          title: "What must never happen?",
          detail: "it invents something",
        },
        {
          id: "e",
          x: 0,
          y: 360,
          w: 940,
          h: 130,
          tone: "green",
          at: at("d-test", "three"),
          title: "Three sentences, true or false",
          detail: "our tests",
        },
      ]}
      edges={[
        { from: "a", to: "b", at: at("d-who", "again."), tone: "blue" },
        { from: "b", to: "c", at: at("d-notice", "sentence"), tone: "blue" },
        { from: "c", to: "d", at: at("d-limit", "invent"), tone: "red", exit: "bottom", enter: "top" },
        { from: "d", to: "e", at: at("d-test", "three"), tone: "green", exit: "left", enter: "right" },
      ]}
    />
  );
};

export const Conflict = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("f-behind", "Maria"),
          left: "Maria is afraid",
          right: "Nobody uses it, if it often says nothing",
          tone: "violet",
        },
        {
          at: at("f-behind", "Jonas"),
          left: "Jonas is afraid",
          right: "A mistake in his report",
          tone: "green",
        },
        {
          at: at("f-solution", "says"),
          left: "Both say yes",
          right: "“Not found. These three are closest.”",
          tone: "blue",
        },
      ]}
    />
  );
};

export const Code = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="prototype.py"
      from={5}
      to={16}
      focus={[
        { lines: [5, 6, 7, 8, 9], at: at("k-fake", "three"), tone: "violet" },
        { lines: [12, 13, 14, 15, 16], at: at("k-why", "throw"), tone: "amber" },
      ]}
    />
  );
};

export const Lines = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="test_acceptance.py"
      from={6}
      to={18}
      focus={[
        { lines: [6, 11, 16], at: at("l-names", "Jonas"), tone: "blue" },
        { lines: [7], at: at("l-given"), tone: "violet" },
        { lines: [8], at: at("l-assert"), tone: "green" },
      ]}
    />
  );
};

export const Terminal = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("t-red") - 8}>
        <Terminals
          height={480}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "show", step: 0, at: at("t-nap") },
                { session: "show", step: 1, at: at("t-choc") },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={at("t-red") - 8} until={at("t-green") - 8}>
        <Terminals
          height={480}
          panes={[{ title: "Terminal", plays: [{ session: "red", step: 0, at: at("t-red") }] }]}
        />
      </Layer>
      <Layer at={at("t-green") - 8}>
        <Terminals
          height={480}
          panes={[{ title: "Terminal", plays: [{ session: "green", step: 0, at: at("t-green") }] }]}
        />
      </Layer>
    </>
  );
};

export const MistakeSolution = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-solution", "chatbot."),
          left: "“We need a chatbot”",
          right: "Already a solution",
          tone: "red",
        },
        {
          at: at("m-solution", "button"),
          left: "“What would you do with it?”",
          right: "Maybe a button is enough",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeWords = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-words", "fast,"),
          left: "Fast, simple, secure",
          right: "Everybody agrees, it says nothing",
          tone: "red",
        },
        {
          at: at("m-words", "ten"),
          left: "Under 10 seconds, 19 of 20 times",
          right: "True or false",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeChange = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-change", "corridor,"),
          left: "A wish in the corridor",
          right: "You just do it",
          tone: "red",
        },
        {
          at: at("m-change", "replace."),
          left: "Write it down",
          right: "What should it replace?",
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
        { at: at("e-task", "secure."), text: "Priya: “It has to be secure.”" },
        { at: at("e-task", "two"), text: "Two criteria, true or false" },
        { at: at("e-task", "papers"), text: "Papers may never leave our building" },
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
          at: at("o-one", "only"),
          left: "It only connects to addresses inside",
          right: "Look at the network",
          tone: "green",
        },
        {
          at: at("o-two", "leaves"),
          left: "Who leaves loses access the same day",
          right: "Try it with a test account",
          tone: "green",
        },
        {
          at: at("o-ask", "enough"),
          left: "“Is that enough for the pilot?”",
          right: "Her answer is the third one",
          tone: "blue",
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
        { at: at("s-one"), text: "Ask how somebody would notice" },
        { at: at("s-two"), text: "True or false, and then a test" },
        { at: at("s-three"), text: "Show something quick first" },
      ]}
      next="Scoping and proving value"
      nextAt={at("s-next", "pilot")}
    />
  );
};
