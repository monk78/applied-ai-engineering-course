import { AbsoluteFill } from "remotion";
import {
  Cards,
  CodeBlock,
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
      <EpisodeTitle kicker="Phase 4, episode 2" title="Your first model call" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            { at: at("i-plan", "abstract"), left: "In", right: "The abstract of a real paper", tone: "blue" },
            { at: at("i-plan", "two"), left: "Out", right: "Two clear sentences", tone: "green" },
            {
              at: at("i-same", "laptop,"),
              left: "Where",
              right: "Your laptop, or the cloud",
              tone: "violet",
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
          at: at("c-api", "LLM"),
          name: "LLM API",
          example: "POST /v1/chat/completions",
          meaning: "HTTP and JSON, as you know it",
          tone: "blue",
        },
        {
          at: at("c-messages", "messages."),
          name: "Messages",
          example: "role + content",
          meaning: "The conversation, as a list",
          tone: "violet",
        },
        {
          at: at("c-system"),
          name: "Roles",
          example: "system, user, assistant",
          meaning: "Rules, question, answer",
          tone: "amber",
        },
        {
          at: at("c-usage", "usage."),
          name: "Usage",
          example: "tokens in, tokens out",
          meaning: "What this call consumed",
          tone: "green",
        },
      ]}
    />
  );
};

export const Key = () => {
  const { at } = useCues();
  return (
    <Rows
      split={560}
      rows={[
        { at: at("k-what", "key."), left: "API key", right: "Who's calling, and who pays", tone: "blue" },
        {
          at: at("k-secret", "password."),
          left: "A password",
          right: "In the environment, never in code",
          tone: "red",
        },
        {
          at: at("k-local"),
          left: "Our local model",
          right: "Needs no key, but we're prepared",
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
      split={560}
      rows={[
        {
          at: at("w-big", "huge."),
          left: "A model is huge",
          right: "Gigabytes of memory, slow to start",
          tone: "red",
        },
        { at: at("w-server"), left: "One server loads it", right: "Many programs share it", tone: "blue" },
        {
          at: at("w-same"),
          left: "One kind of API",
          right: "Change the address, not the code",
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
      rows={[
        {
          at: at("a-letter", "letters."),
          left: "A consultant answers letters",
          right: "The model answers requests",
          tone: "blue",
        },
        {
          at: at("a-system", "rules."),
          left: "House rules on top",
          right: "The system message",
          tone: "violet",
        },
        {
          at: at("a-forget", "copies"),
          left: "Copies of the old letters",
          right: "The whole list of messages",
          body: "Because nothing is remembered",
          tone: "amber",
        },
      ]}
    />
  );
};

export const Architecture = () => {
  const { at } = useCues();
  const [client, server, model, back] = [at("r-client"), at("r-server"), at("r-model"), at("r-back")];
  const node = { w: 400, h: 180, y: 20 } as const;
  const low = { ...node, y: 400 } as const;
  return (
    <Diagram
      width={STAGE.width}
      height={620}
      nodes={[
        {
          ...node,
          id: "app",
          x: 0,
          title: "Our app",
          detail: "summarize.py",
          icon: "file",
          tone: "blue",
          at: at("r-app", "app"),
        },
        {
          ...node,
          id: "client",
          x: 640,
          title: "Client",
          detail: "adds the key",
          tone: "violet",
          at: client,
        },
        {
          ...node,
          id: "server",
          x: 1280,
          title: "Ollama",
          detail: "messages to one text",
          icon: "gear",
          tone: "amber",
          at: server,
        },
        {
          ...low,
          id: "model",
          x: 1280,
          title: "Model",
          detail: "token by token",
          icon: "chip",
          tone: "green",
          at: model,
          active: [[model + 10, back]],
        },
        {
          ...low,
          id: "json",
          x: 0,
          title: "JSON",
          detail: "content, finish_reason, usage",
          tone: "green",
          at: back,
        },
      ]}
      edges={[
        { from: "app", to: "client", at: client + 8, label: "messages", flow: [client + 14, server] },
        { from: "client", to: "server", at: server + 4, label: "HTTP", flow: [server + 8, model] },
        {
          from: "server",
          to: "model",
          exit: "bottom",
          enter: "top",
          at: model + 6,
          tone: "amber",
          flow: [model + 10, back],
        },
        {
          from: "model",
          to: "json",
          exit: "left",
          enter: "right",
          at: back + 6,
          label: "the whole answer",
          tone: "green",
          flow: [back + 8, back + 130],
        },
        {
          from: "json",
          to: "app",
          exit: "top",
          enter: "bottom",
          at: at("r-back", "reads"),
          tone: "green",
          flow: [at("r-back", "reads") + 6, at("r-back", "reads") + 90],
        },
      ]}
    />
  );
};

export const CodeCurl = () => {
  const { at } = useCues();
  const [send, usage] = [at("h-send"), at("h-usage")];
  return (
    <>
      <Layer at={4} until={send}>
        <Demo
          filename="request.json"
          focus={[
            { lines: [2], at: at("h-body", "model,"), tone: "blue" },
            { lines: [4], at: at("h-body", "one"), tone: "violet" },
          ]}
        />
      </Layer>
      <Layer at={send} until={usage}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "curl", at: send + 2 },
                { session: "curl", step: 1, at: at("h-content") - 26 },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={usage}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "curl", step: 2, at: usage - 6 }] }]} />
      </Layer>
    </>
  );
};

export const CodeClient = () => {
  const { at } = useCues();
  const [env, client] = [at("l-env"), at("l-client")];
  return (
    <>
      <Layer at={4} until={env}>
        <Demo
          filename="settings.py"
          focus={[
            { lines: [8, 9, 10], at: at("l-settings", "address,"), tone: "blue" },
            { lines: [9], at: at("l-secret"), tone: "violet" },
          ]}
        />
      </Layer>
      <Layer at={env} until={client}>
        <Demo
          filename="example.env"
          title=".env"
          focus={[{ lines: [2], at: at("l-env", "Ollama"), tone: "amber" }]}
        />
      </Layer>
      <Layer at={client}>
        <Demo
          filename="llm.py"
          focus={[
            { lines: [5, 6, 7, 8], at: at("l-client", "create"), tone: "blue" },
            { lines: [6], at: at("l-client", "base"), tone: "green" },
          ]}
        />
      </Layer>
    </>
  );
};

export const Lines = () => {
  const { at } = useCues();
  const [create, read] = [at("n-create"), at("n-read")];
  return (
    <>
      <Layer at={4} until={create}>
        <Demo
          filename="summarize.py"
          to={7}
          focus={[
            { lines: [6], at: at("n-system", "system"), tone: "violet" },
            { lines: [7], at: at("n-abstract"), tone: "blue" },
          ]}
        />
      </Layer>
      <Layer at={create} until={read}>
        <Demo
          filename="summarize.py"
          from={9}
          to={17}
          focus={[
            { lines: [10], at: create + 10, tone: "blue" },
            { lines: [12], at: at("n-create", "rules"), tone: "violet" },
            { lines: [13], at: at("n-create", "then"), tone: "blue" },
            { lines: [15], at: at("n-temp"), tone: "amber" },
            { lines: [16], at: at("n-max"), tone: "red" },
          ]}
        />
      </Layer>
      <Layer at={read}>
        <Demo
          filename="summarize.py"
          from={19}
          focus={[
            { lines: [20], at: at("n-read", "content,"), tone: "green" },
            { lines: [22], at: at("n-read", "finish"), tone: "amber" },
            { lines: [23, 24], at: at("n-read", "usage."), tone: "blue" },
          ]}
        />
      </Layer>
    </>
  );
};

export const Terminal = () => (
  <Terminals panes={[{ title: "Terminal", plays: [{ session: "summary", at: 12 }] }]} />
);

export const Cost = () => {
  const { at } = useCues();
  const result = at("o-result");
  return (
    <>
      <Layer at={4} until={result}>
        <Demo
          filename="cost.py"
          focus={[
            { lines: [6], at: at("o-price", "million"), tone: "violet" },
            { lines: [1, 2], at: at("o-example"), tone: "blue" },
          ]}
        />
      </Layer>
      <Layer at={result}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "cost", at: result - 30 }] }]} />
      </Layer>
    </>
  );
};

export const MistakeCut = () => {
  const { at } = useCues();
  return (
    <>
      <Terminals
        height={360}
        panes={[{ title: "Terminal", plays: [{ session: "cut", at: at("x-cut", "small.") - 20 }] }]}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 420 }}>
        <Phrases
          lines={[
            { at: at("x-status", "status"), text: "200 OK, but the answer isn't finished", tone: "red" },
            { at: at("x-check"), text: 'Check first: finish_reason == "stop"', tone: "green" },
          ]}
        />
      </div>
    </>
  );
};

export const MistakeMemory = () => {
  const { at } = useCues();
  const [fix, run] = [at("y-fix"), at("y-fix", "Now") - 40];
  return (
    <>
      <Layer at={4} until={fix}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "forget", at: 20 }] }]} />
      </Layer>
      <Layer at={fix} until={run}>
        <Demo
          filename="remember.py"
          from={4}
          focus={[
            { lines: [4], at: at("y-fix", "list,"), tone: "blue" },
            { lines: [9], at: at("y-fix", "send"), tone: "blue" },
            { lines: [8], at: at("y-fix", "question"), tone: "violet" },
            { lines: [11], at: at("y-fix", "answer,"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={run}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "remember", at: run + 2 }] }]} />
      </Layer>
    </>
  );
};

export const MistakeKey = () => {
  const { at } = useCues();
  const fix = at("z-fix");
  return (
    <>
      <Layer at={4} until={fix}>
        <CodeBlock code={'client = OpenAI(\n    api_key="sk-this-is-my-real-key",\n)'} filename="llm.py" />
        <div style={{ marginTop: 50 }}>
          <Phrases
            lines={[
              { at: at("z-key", "GitHub."), text: "git push: now it's public", tone: "red" },
              { at: at("z-bots", "minutes"), text: "Found by a program, minutes later", tone: "red" },
            ]}
          />
        </div>
      </Layer>
      <Layer at={fix}>
        <Rows
          split={560}
          rows={[
            { at: fix + 4, left: "The key", right: "Lives in .env", tone: "blue" },
            { at: at("z-fix", "git."), left: ".env", right: "Is in .gitignore", tone: "green" },
            {
              at: at("z-fix", "public,"),
              left: "It was public once?",
              right: "Delete it, and create a new one",
              tone: "red",
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-task", "What"), text: "Ask: What is a token? Why can it be slow?" },
        { at: at("e-history"), text: "Keep all messages in one list" },
        { at: at("e-tokens"), text: "Print the input tokens of each call" },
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
          from={6}
          focus={[
            { lines: [9], at: at("s-code", "abstract"), tone: "blue" },
            { lines: [13], at: at("s-code", "question"), tone: "violet" },
            { lines: [16], at: at("s-code", "answer,"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={out}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "solution", at: out - 30 }] }]} />
      </Layer>
    </>
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("u-one"), text: "A call is an HTTP request with a list of messages" },
        { at: at("u-two"), text: "Check the finish reason, and watch the usage" },
        { at: at("u-three"), text: "The model remembers nothing. Send the history" },
      ]}
      next="prompting as engineering"
      nextAt={at("u-next")}
    />
  );
};
