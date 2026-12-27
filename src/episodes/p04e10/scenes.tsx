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
      <EpisodeTitle kicker="Phase 4, episode 10" title="A provider-neutral LLM layer" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-now", "One"),
              left: "Two kinds of models",
              right: "One local, one hosted",
              tone: "neutral",
            },
            {
              at: at("i-change", "Prices"),
              left: "It will change",
              right: "Prices, models, customer rules",
              tone: "amber",
            },
            { at: at("i-plan", "one"), left: "Our goal", right: "One line in the settings", tone: "green" },
          ]}
        />
      </div>
    </AbsoluteFill>
  );
};

export const Concept = () => {
  const { at } = useCues();
  return (
    <>
      <Cards
        cards={[
          {
            at: at("c-adapter", "adapter"),
            name: "Adapter",
            example: "class OllamaLLM",
            meaning: "Translates between our shape and the provider",
            tone: "blue",
          },
          {
            at: at("c-protocol", "Protocol."),
            name: "Protocol",
            example: "class LLM(Protocol)",
            meaning: "Lists the methods that a class must have",
            tone: "violet",
          },
        ]}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 480 }}>
        <Phrases
          lines={[
            { at: at("c-ours", "We"), text: "We decide on the shape, not the provider", tone: "green" },
          ]}
        />
      </div>
    </>
  );
};

export const Why = () => {
  const { at } = useCues();
  return (
    <Rows
      split={600}
      rows={[
        {
          at: at("w-spread", "everywhere."),
          left: "The provider is everywhere",
          right: "Client, errors, format: twenty files",
          tone: "red",
        },
        {
          at: at("w-swap", "new"),
          left: "A new provider",
          right: "Twenty changes, and one forgotten",
          tone: "red",
        },
        {
          at: at("w-test", "tests"),
          left: "Tests need a real model",
          right: "Slow, and not free",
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
      rows={[
        {
          at: at("a-plug", "laptop"),
          left: "Your laptop",
          right: "Your app",
          body: "One plug, always the same",
          tone: "blue",
        },
        {
          at: at("a-plug", "country"),
          left: "The socket in each country",
          right: "The provider",
          tone: "amber",
        },
        {
          at: at("a-between", "adapter"),
          left: "The travel adapter",
          right: "The adapter class",
          body: "A new country only needs a new one",
          tone: "green",
        },
      ]}
    />
  );
};

export const Architecture = () => {
  const { at, end } = useCues();
  const [local, hosted, fake, choose] = [at("r-local"), at("r-hosted"), at("r-fake"), at("r-choose")];
  return (
    <Diagram
      width={STAGE.width}
      height={620}
      nodes={[
        { id: "app", x: 0, y: 215, w: 320, h: 150, title: "Our app", tone: "blue", at: at("r-app", "app.") },
        {
          id: "llm",
          x: 470,
          y: 215,
          w: 320,
          h: 150,
          title: "LLM",
          detail: "answer(rules, question)",
          tone: "violet",
          at: at("r-app", "something"),
          active: [[at("r-app", "something"), end("r-app")]],
        },
        { id: "local", x: 940, y: 0, w: 320, h: 140, title: "OllamaLLM", tone: "green", at: local + 6 },
        { id: "hosted", x: 940, y: 220, w: 320, h: 140, title: "HostedLLM", tone: "green", at: hosted + 6 },
        {
          id: "fake",
          x: 940,
          y: 440,
          w: 320,
          h: 140,
          title: "FakeLLM",
          detail: "for tests",
          tone: "amber",
          at: fake + 6,
        },
        {
          id: "ollama",
          x: 1400,
          y: 0,
          w: 280,
          h: 140,
          title: "Ollama",
          detail: "/api/generate",
          tone: "neutral",
          at: at("r-local", "format"),
        },
        {
          id: "company",
          x: 1400,
          y: 220,
          w: 280,
          h: 140,
          title: "Provider",
          detail: "/chat/completions",
          tone: "neutral",
          at: at("r-hosted", "provider,"),
        },
        {
          id: "choose",
          x: 470,
          y: 460,
          w: 320,
          h: 120,
          title: "get_llm()",
          detail: "reads the settings",
          tone: "violet",
          at: choose + 4,
          active: [[choose + 10, end("r-choose")]],
        },
      ]}
      edges={[
        {
          from: "app",
          to: "llm",
          at: at("r-app", "something") + 6,
          flow: [at("r-app", "something") + 30, end("r-app")],
        },
        { from: "llm", to: "local", at: local + 10, tone: "green" },
        {
          from: "local",
          to: "ollama",
          at: at("r-local", "format") + 6,
          tone: "green",
          flow: [at("r-local", "format") + 26, end("r-local")],
        },
        { from: "llm", to: "hosted", at: hosted + 10, tone: "green" },
        {
          from: "hosted",
          to: "company",
          at: at("r-hosted", "provider,") + 6,
          tone: "green",
          flow: [at("r-hosted", "provider,") + 26, end("r-hosted")],
        },
        { from: "llm", to: "fake", at: fake + 10, tone: "amber" },
        {
          from: "choose",
          to: "llm",
          exit: "top",
          enter: "bottom",
          at: choose + 10,
          tone: "violet",
          dashed: true,
        },
      ]}
    />
  );
};

export const CodeShape = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="llm.py"
      from={5}
      to={17}
      focus={[
        { lines: [5, 6, 7, 8, 9], at: at("k-answer", "answer"), tone: "blue" },
        { lines: [12, 13], at: at("k-protocol"), tone: "violet" },
        { lines: [16, 17], at: at("k-error"), tone: "red" },
      ]}
    />
  );
};

export const LinesLocal = () => {
  const { at } = useCues();
  const body = at("l-body");
  return (
    <>
      <Layer at={4} until={body}>
        <Demo
          filename="local.py"
          from={6}
          to={9}
          focus={[{ lines: [9], at: at("l-init", "remembers"), tone: "blue" }]}
        />
      </Layer>
      <Layer at={body}>
        <Demo
          filename="local.py"
          from={11}
          to={19}
          focus={[
            { lines: [12], at: body + 6, tone: "blue" },
            { lines: [15, 16], at: at("l-error"), tone: "red" },
            { lines: [16], at: at("l-from"), tone: "amber" },
            { lines: [18, 19], at: at("l-tokens"), tone: "green" },
          ]}
        />
      </Layer>
    </>
  );
};

export const LinesHosted = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="hosted.py"
      from={11}
      to={18}
      focus={[
        { lines: [12, 14, 17], at: at("m-same", "list"), tone: "amber" },
        { lines: [11, 18], at: at("m-out", "first"), tone: "green" },
      ]}
    />
  );
};

export const LinesChoose = () => {
  const { at } = useCues();
  const app = at("n-app");
  return (
    <>
      <Layer at={4} until={app}>
        <Demo
          filename="choose.py"
          from={7}
          to={11}
          focus={[
            { lines: [8], at: at("n-get", "reads"), tone: "blue" },
            { lines: [9, 10, 11], at: at("n-get", "returns"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={app}>
        <Demo
          filename="main.py"
          from={13}
          to={18}
          focus={[
            { lines: [14], at: app + 8, tone: "violet" },
            { lines: [17, 18], at: at("n-503"), tone: "red" },
          ]}
        />
      </Layer>
    </>
  );
};

export const Terminal = () => {
  const { at } = useCues();
  const [hosted, imports] = [at("t-hosted"), at("t-imports")];
  return (
    <>
      <Layer at={4} until={hosted}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "local", step: 0, at: 20 },
                { session: "local", step: 1, at: at("t-local", "Ollama,") },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={hosted} until={imports}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "hosted", step: 0, at: hosted },
                { session: "hosted", step: 1, at: hosted + 70 },
                { session: "hosted", step: 2, at: at("t-hosted", "answer") - 30 },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={imports}>
        <Terminals
          height={260}
          panes={[{ title: "Terminal", plays: [{ session: "imports", at: imports }] }]}
        />
      </Layer>
    </>
  );
};

export const Tests = () => {
  const { at } = useCues();
  const [override, run] = [at("f-override"), at("f-run")];
  return (
    <>
      <Layer at={4} until={override}>
        <Demo
          filename="test_summary.py"
          from={8}
          to={15}
          focus={[{ lines: [8, 9, 10], at: at("f-fake", "fake"), tone: "amber" }]}
        />
      </Layer>
      <Layer at={override} until={run}>
        <Demo
          filename="test_summary.py"
          from={21}
          to={28}
          focus={[
            { lines: [22], at: override + 8, tone: "green" },
            { lines: [27, 28], at: at("f-override", "second"), tone: "red" },
          ]}
        />
      </Layer>
      <Layer at={run}>
        <Terminals
          height={280}
          panes={[{ title: "Terminal", plays: [{ session: "tests", at: run - 20 }] }]}
        />
      </Layer>
    </>
  );
};

export const MistakeLeak = () => {
  const { at } = useCues();
  return (
    <Rows
      split={640}
      mono
      rows={[
        {
          at: at("x-leak", "original"),
          left: "return response",
          right: "the format of the provider",
          tone: "red",
        },
        { at: at("x-leak", "errors"), left: "except OpenAIError:", right: "in your endpoint", tone: "red" },
        {
          at: at("x-then", "decoration."),
          left: "return Answer(…)",
          right: "raise LLMError(…)",
          tone: "green",
        },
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
          at: at("y-all", "every"),
          left: "Every feature of everyone",
          right: "Pictures, voices, fifty settings",
          tone: "red",
        },
        { at: at("y-need", "one"), left: "What the app needs", right: "Today: one method", tone: "green" },
      ]}
    />
  );
};

export const MistakeSame = () => {
  const { at } = useCues();
  return (
    <Rows
      split={600}
      rows={[
        { at: at("z-same", "swap"), left: "The code", right: "Any model fits", tone: "green" },
        {
          at: at("z-same", "prompt"),
          left: "The prompt",
          right: "Works with one, fails with the other",
          tone: "red",
        },
        { at: at("z-test"), left: "After each change", right: "Run your comparison again", tone: "blue" },
      ]}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-task", "Write"), text: "Write FallbackLLM, with a first and a second model" },
        { at: at("e-do"), text: "If the first one fails, ask the second" },
        { at: at("e-hint"), text: "It needs the same method: answer(rules, question)" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  const out = at("s-any");
  return (
    <>
      <Layer at={4} until={out}>
        <Demo
          filename="fallback.py"
          from={4}
          to={14}
          focus={[
            { lines: [10, 11], at: at("s-code", "first"), tone: "blue" },
            { lines: [12, 13, 14], at: at("s-code", "our"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={out} until={at("s-out")}>
        <Demo filename="solution.py" from={5} focus={[{ lines: [5, 6, 7, 8], at: out + 6, tone: "green" }]} />
      </Layer>
      <Layer at={at("s-out")}>
        <Demo
          filename="solution.py"
          from={5}
          to={8}
          focus={[{ lines: [6], at: at("s-out", "wrong"), tone: "red" }]}
        />
        <div style={{ position: "absolute", left: 0, right: 0, top: 372 }}>
          <Terminals
            height={296}
            panes={[{ title: "Terminal", plays: [{ session: "solution", at: at("s-out", "wrong") - 30 }] }]}
          />
        </div>
      </Layer>
    </>
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("u-one"), text: "Your app decides on the shape, adapters translate" },
        { at: at("u-two"), text: "Translate the errors, too" },
        { at: at("u-three"), text: "With a fake model, tests are fast and free" },
      ]}
      next="Phase 5, meaning as numbers"
      nextAt={at("u-next", "meaning,")}
    />
  );
};
