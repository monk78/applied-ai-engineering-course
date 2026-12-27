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
      <EpisodeTitle kicker="Phase 8, episode 7" title="Debugging a customer's environment" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            { at: at("i-hook", "work."), left: "Friday, 4 pm", right: "“It doesn't work.”", tone: "red" },
            {
              at: at("i-blind", "log"),
              left: "You can't log in",
              right: "And you can't see anything",
              tone: "amber",
            },
            {
              at: at("i-today", "method"),
              left: "Today",
              right: "A method for faults that you can't see",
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
          at: at("c-layer", "layers,"),
          name: "Layer by layer",
          example: "name, door, certificate, answer",
          meaning: "From the bottom, to the first fault",
          tone: "blue",
        },
        {
          at: at("c-bundle", "bundle."),
          name: "Diagnostic bundle",
          example: "bundle.txt",
          meaning: "One file, one command, no secrets",
          tone: "violet",
        },
        {
          at: at("c-safe", "safely."),
          name: "Debug safely",
          example: "only look",
          meaning: "The customer runs every command",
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
        {
          at: at("w-try", "restart"),
          left: "“Can you try this? And this?”",
          right: "After ten messages, nobody knows",
          tone: "red",
        },
        { at: at("w-cost", "half"), left: "Every try", right: "Costs half a day", tone: "amber" },
        { at: at("w-half", "divides"), left: "A good test", right: "Divides the problem", tone: "green" },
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
        { at: at("a-letter", "address"), left: "Is the address wrong?", right: "Name", tone: "blue" },
        { at: at("a-letter", "door"), left: "Is the door locked?", right: "Port", tone: "amber" },
        { at: at("a-letter", "trust"), left: "Don't they trust you?", right: "Certificate", tone: "violet" },
        {
          at: at("a-letter", "understand"),
          left: "Don't they understand you?",
          right: "Answer",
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
      height={600}
      nodes={[
        {
          id: "n",
          x: 420,
          y: 450,
          w: 840,
          h: 120,
          title: "1. Name",
          detail: "DNS: which address?",
          tone: "blue",
          at: at("d-name", "name."),
        },
        {
          id: "d",
          x: 420,
          y: 300,
          w: 840,
          h: 120,
          title: "2. Door",
          detail: "port 443: open, or a firewall?",
          tone: "amber",
          at: at("d-door"),
        },
        {
          id: "c",
          x: 420,
          y: 150,
          w: 840,
          h: 120,
          title: "3. Certificate",
          detail: "HTTPS: is it the right server?",
          tone: "violet",
          at: at("d-cert"),
        },
        {
          id: "a",
          x: 420,
          y: 0,
          w: 840,
          h: 120,
          title: "4. Answer",
          detail: "the program and its models",
          tone: "green",
          at: at("d-answer"),
        },
      ]}
      edges={[]}
    />
  );
};
export const Code = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("k-name") - 8}>
        <Demo
          filename="doctor.py"
          from={1}
          to={12}
          focus={[{ lines: [1, 2, 3, 4, 5, 6, 7], at: at("k-doctor", "comes"), tone: "blue" }]}
        />
      </Layer>
      <Layer at={at("k-name") - 8} until={at("k-same") - 8}>
        <Demo
          filename="doctor.py"
          from={15}
          to={21}
          focus={[
            { lines: [15, 16], at: at("k-name", "address"), tone: "blue" },
            { lines: [19, 20, 21], at: at("k-name", "knocks"), tone: "amber" },
          ]}
        />
      </Layer>
      <Layer at={at("k-same") - 8}>
        <Demo
          filename="halden.env"
          from={1}
          to={3}
          height={300}
          focus={[{ lines: [1, 3], at: at("k-same", "settings,"), tone: "violet" }]}
        />
      </Layer>
    </>
  );
};

export const Lines = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("l-loop") - 8}>
        <Demo
          filename="doctor.py"
          from={24}
          to={35}
          focus={[
            { lines: [25, 26, 27], at: at("l-cert", "secure"), tone: "violet" },
            { lines: [31, 32], at: at("l-answer", "list"), tone: "blue" },
            { lines: [33, 34], at: at("l-answer", "ours"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={at("l-loop") - 8}>
        <Demo
          filename="doctor.py"
          from={38}
          to={49}
          focus={[
            { lines: [44, 45, 46], at: at("l-loop", "run,"), tone: "blue" },
            { lines: [47, 48, 49], at: at("l-loop", "fault,"), tone: "red" },
          ]}
        />
      </Layer>
    </>
  );
};

export const TerminalFirst = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("t-off") - 8}>
        <Terminals
          height={520}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "first", step: 0, at: at("t-first") },
                { session: "first", step: 1, at: at("t-issuer") },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={at("t-off") - 8}>
        <Rows
          split={620}
          rows={[
            {
              at: at("t-off", "turn"),
              left: "verify = False",
              right: "Anybody could pretend to be this server",
              tone: "red",
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const TerminalSecond = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("t-model") - 8}>
        <Terminals
          height={560}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "second", step: 0, at: at("t-trust") },
                { session: "second", step: 1, at: at("t-trust", "container") },
                { session: "second", step: 2, at: at("t-again") },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={at("t-model") - 8}>
        <Terminals
          height={480}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "third", step: 0, at: at("t-model") },
                { session: "third", step: 1, at: at("t-model", "server.") },
                { session: "third", step: 2, at: at("t-model", "settings,") },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const TerminalBundle = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("b-mask") - 8}>
        <Terminals
          height={600}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "bundle", step: 0, at: at("b-why") },
                { session: "bundle", step: 1, at: at("b-why", "Versions,") },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={at("b-mask") - 8}>
        <Demo
          filename="bundle.py"
          from={7}
          to={15}
          focus={[
            { lines: [7], at: at("b-mask", "key."), tone: "amber" },
            { lines: [15], at: at("b-mask", "stars,"), tone: "green" },
          ]}
        />
      </Layer>
    </>
  );
};

export const MistakeGuess = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-works", "first"),
          left: "“It works for me.”",
          right: "True, and helps nobody",
          tone: "red",
        },
        {
          at: at("m-works", "different."),
          left: "“Then something is different.”",
          right: "Let's find out what",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeTwo = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-two", "two"),
          left: "Two changes at once",
          right: "You never know which one it was",
          tone: "red",
        },
        {
          at: at("m-two", "don't"),
          left: "One change, one test",
          right: "You know it every time",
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
      split={620}
      rows={[
        {
          at: at("m-secret", "file."),
          left: "“Send me your settings file”",
          right: "A password in your emails, forever",
          tone: "red",
        },
        {
          at: at("m-secret", "Always"),
          left: "“Send me bundle.txt”",
          right: "Without secrets, and readable",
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
        { at: at("e-task", "Name:"), text: "Name: ok" },
        { at: at("e-task", "Door:"), text: "Door: FAIL, timed out" },
        { at: at("e-task", "know"), text: "What do you know? What do you ask?" },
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
          at: at("o-know", "firewall"),
          left: "A timeout",
          right: "A firewall, or a proxy that's missing",
          tone: "amber",
        },
        {
          at: at("o-know", "refused."),
          left: "“Connection refused”",
          right: "Would mean: no program is running",
          tone: "blue",
        },
        {
          at: at("o-ask", "may"),
          left: "The question",
          right: "“May this server talk to that one, on 443?”",
          tone: "green",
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
        { at: at("s-one"), text: "From the bottom up, to the first fault" },
        { at: at("s-two"), text: "Behind one fault, there's often another" },
        { at: at("s-three"), text: "Deliver a doctor before you need one" },
      ]}
      next="Handling a production incident"
      nextAt={at("s-next", "down,")}
    />
  );
};
