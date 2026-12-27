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
      <EpisodeTitle kicker="Phase 9, episode 4" title="Model Context Protocol" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-hook", "third"),
              left: "Three programs, three assistants",
              right: "All of them want our papers",
              tone: "amber",
            },
            {
              at: at("i-many", "plug-in"),
              left: "A plug-in for each of them?",
              right: "And next year, a new one",
              tone: "red",
            },
            {
              at: at("i-today", "MCP."),
              left: "Today: MCP",
              right: "Build it once, every program can use it",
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
          at: at("c-mcp", "language"),
          name: "MCP",
          example: "an open standard",
          meaning: "The language between AI programs and tools",
          tone: "blue",
        },
        {
          at: at("c-server", "offers"),
          name: "MCP server",
          example: "our search",
          meaning: "Offers something",
          tone: "green",
        },
        {
          at: at("c-host", "program"),
          name: "Host",
          example: "a chat, an editor",
          meaning: "People see it, and it has the model",
          tone: "violet",
        },
        {
          at: at("c-client", "client"),
          name: "MCP client",
          example: "one for each server",
          meaning: "The part in the host that speaks MCP",
          tone: "amber",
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
          at: at("w-times", "Five"),
          left: "5 programs, 10 tools",
          right: "5 × 10 = 50 connections",
          tone: "red",
        },
        { at: at("w-plus", "standard,"), left: "With a standard", right: "5 + 10 = 15", tone: "green" },
        {
          at: at("w-tools", "tool"),
          left: "The rest you know",
          right: "Tool calling, but the tool is somewhere else",
          tone: "blue",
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
          at: at("a-usb", "past,"),
          left: "Printer, mouse, camera",
          right: "Each had its own plug",
          tone: "red",
        },
        { at: at("a-usb", "USB."), left: "USB", right: "One shape, for everything", tone: "green" },
        {
          at: at("a-asks", "asks:"),
          left: "The first question",
          right: "“Who are you, and what can you do?”",
          tone: "blue",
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
          id: "h",
          x: 0,
          y: 60,
          w: 440,
          h: 130,
          tone: "blue",
          at: at("d-list", "host"),
          title: "Host",
          detail: "a chat with an MCP client",
        },
        {
          id: "s",
          x: 1240,
          y: 60,
          w: 440,
          h: 130,
          tone: "green",
          at: at("d-list", "server,"),
          title: "Our MCP server",
          detail: "search_papers",
        },
        {
          id: "m",
          x: 0,
          y: 390,
          w: 440,
          h: 130,
          tone: "violet",
          at: at("d-model", "model,"),
          title: "The model",
          detail: "the question, and the list of tools",
        },
        {
          id: "d",
          x: 1240,
          y: 390,
          w: 440,
          h: 130,
          tone: "amber",
          at: at("d-back", "database,"),
          title: "Our database",
          detail: "only what this person may see",
        },
        {
          id: "c",
          x: 620,
          y: 225,
          w: 440,
          h: 130,
          tone: "green",
          at: at("d-call", "calls"),
          title: "The host calls the tool",
          detail: "search_papers(“nap”)",
        },
        {
          id: "t",
          x: 620,
          y: 400,
          w: 440,
          h: 130,
          tone: "neutral",
          at: at("d-http", "HTTP,"),
          title: "Two ways to talk",
          detail: "HTTP, or a small local program",
        },
      ]}
      edges={[
        { from: "h", to: "s", at: at("d-list", "asks"), tone: "blue", label: "tools/list" },
        { from: "h", to: "m", at: at("d-model", "gives"), tone: "violet", exit: "bottom", enter: "top" },
        { from: "m", to: "c", at: at("d-call", "wants"), tone: "green", exit: "right", enter: "left" },
        {
          from: "c",
          to: "s",
          at: at("d-call", "tool."),
          tone: "green",
          exit: "right",
          enter: "left",
          label: "tools/call",
        },
        { from: "s", to: "d", at: at("d-back", "searches"), tone: "amber", exit: "bottom", enter: "top" },
      ]}
    />
  );
};

export const Code = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="first.py"
      from={6}
      to={16}
      focus={[
        { lines: [6], at: at("k-server", "name,"), tone: "blue" },
        { lines: [9], at: at("k-tool", "line"), tone: "violet" },
        { lines: [10], at: at("k-tool", "arguments,"), tone: "violet" },
        { lines: [11], at: at("k-doc", "sentence"), tone: "amber" },
        { lines: [12], at: at("k-search", "search,"), tone: "green" },
      ]}
    />
  );
};

export const Lines = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("l-loop") - 8}>
        <Demo
          filename="chat.py"
          from={23}
          to={30}
          focus={[
            { lines: [28], at: at("l-list", "asks"), tone: "blue" },
            { lines: [24, 25, 26, 27], at: at("l-list", "passes"), tone: "violet" },
          ]}
        />
      </Layer>
      <Layer at={at("l-loop") - 8}>
        <Demo
          filename="chat.py"
          from={31}
          to={42}
          focus={[
            { lines: [35, 36], at: at("l-loop", "loop"), tone: "blue" },
            { lines: [40], at: at("l-loop", "line,"), tone: "green" },
            {
              lines: [31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42],
              at: at("l-any", "loop."),
              tone: "violet",
            },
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
      <Layer at={0} until={at("t-clock") - 8}>
        <Terminals
          height={520}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "first", step: 1, at: at("t-no", "knock") },
                { session: "first", step: 2, at: at("t-nap") },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={at("t-clock") - 8}>
        <Terminals
          height={330}
          panes={[{ title: "Terminal", plays: [{ session: "clock", step: 1, at: at("t-clock") }] }]}
        />
      </Layer>
    </>
  );
};

export const TerminalWhy = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("s-reason") - 8}>
        <Terminals
          height={300}
          panes={[{ title: "Terminal", plays: [{ session: "first", step: 3, at: at("s-raise") - 20 }] }]}
        />
      </Layer>
      <Layer at={at("s-reason") - 8} until={at("s-better") - 8}>
        <Demo
          filename="first.py"
          from={9}
          to={12}
          focus={[{ lines: [11], at: at("s-reason", "description,"), tone: "red" }]}
        />
      </Layer>
      <Layer at={at("s-better") - 8} until={at("s-jonas") - 8}>
        <Demo
          filename="main.py"
          from={9}
          to={12}
          focus={[{ lines: [11], at: at("s-better", "sentence."), tone: "green" }]}
        />
      </Layer>
      <Layer at={at("s-jonas") - 8}>
        <Terminals
          height={420}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "second", step: 1, at: at("s-jonas") },
                { session: "second", step: 2, at: at("s-maria") },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const Guard = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="who.py"
      from={17}
      to={27}
      focus={[
        { lines: [18, 19, 20, 21, 22], at: at("g-verify", "request,"), tone: "blue" },
        { lines: [25, 26, 27], at: at("g-teams", "teams."), tone: "green" },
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
          at: at("m-words", "decides"),
          left: "The description",
          right: "Decides if your tool is used at all",
          tone: "amber",
        },
        {
          at: at("m-words", "test"),
          left: "Test it with real questions",
          right: "Like a prompt",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeForeign = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-foreign", "stranger."),
          left: "A server from a stranger",
          right: "Your model reads what it says",
          tone: "red",
        },
        { at: at("m-foreign", "trust."), left: "Only connect", right: "What you trust", tone: "green" },
      ]}
    />
  );
};

export const MistakePower = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-power", "deleting."),
          left: "Everything, also deleting",
          right: "Who will use it? You don't know",
          tone: "red",
        },
        { at: at("m-power", "read."), left: "Begin with", right: "Tools that only read", tone: "green" },
      ]}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-task", "second"), text: "A second tool: read_paper(name)" },
        { at: at("e-task", "check"), text: "What do you have to check?" },
        { at: at("e-task", "answer"), text: "What do you answer if it's forbidden?" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="solution.py"
      from={10}
      to={16}
      focus={[
        { lines: [14], at: at("o-check", "check"), tone: "blue" },
        { lines: [15], at: at("o-same", "same:"), tone: "green" },
      ]}
    />
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("z-one", "standard"), text: "MCP: a standard plug for AI programs and tools" },
        { at: at("z-two", "model."), text: "The description is for the model" },
        { at: at("z-three", "server"), text: "The server decides who may see what" },
      ]}
      next="Privacy, audit and compliance"
      nextAt={at("z-next")}
    />
  );
};
