import { AbsoluteFill } from "remotion";
import {
  Cards,
  Demo,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
  Layer,
  Mono,
  Recap,
  Reveal,
  Rows,
  Terminals,
  Walkthrough,
} from "../../components";
import { useCues } from "../../lib/scene";
import { color, font, STAGE } from "../../theme/tokens";

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 2, episode 12" title="Testing an API" />
      <div style={{ position: "absolute", left: 120, top: 460, width: STAGE.width }}>
        <Rows
          split={520}
          rows={[
            {
              at: at("intro-one", "typed"),
              left: "By hand",
              right: "Slow, and half of it is forgotten",
              tone: "red",
            },
            {
              at: at("intro-goal", "command"),
              left: "uv run pytest",
              right: "7 requests, 0.2 seconds, no server",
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
          at: at("c-client", "client."),
          name: "Test client",
          example: 'TestClient(app).get("/papers")',
          meaning: "Talks directly to your app. No server, no network",
          tone: "blue",
        },
        {
          at: at("c-override", "override."),
          name: "Dependency override",
          example: "app.dependency_overrides[get_library] = ...",
          meaning: "Give them this one instead",
          tone: "violet",
        },
        {
          at: at("c-integration", "integration"),
          name: "Integration test",
          example: "routes + settings + the real file",
          meaning: "Not a brick, but the wall",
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
      split={820}
      rows={[
        { at: at("w-hand", "add"), left: "Add a paper", right: "201, tried by hand", tone: "green" },
        { at: at("w-rest", "same"), left: "The same paper twice", right: "?", tone: "amber" },
        { at: at("w-rest", "year"), left: "A year that isn't a number", right: "?", tone: "amber" },
        { at: at("w-rest", "again"), left: "All of it, after every change", right: "?", tone: "red" },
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
          at: at("a-sim", "cockpit"),
          left: "The cockpit is real",
          right: "Our app",
          body: "Routes, checks, status codes",
          tone: "blue",
        },
        {
          at: at("a-outside", "weather"),
          left: "The weather is made",
          right: "Library and settings",
          body: "We decide what it's like today",
          tone: "violet",
        },
        {
          at: at("a-outside", "storm,"),
          left: "A storm, every Monday",
          right: "The unusual cases",
          body: "As often as we like",
          tone: "amber",
        },
      ]}
    />
  );
};

export const Flow = () => {
  const { at, end } = useCues();
  const [client, override, clear] = [at("f-client"), at("f-override"), at("f-clear")];
  const asks = at("f-real", "asks");
  const last = end("f-clear");
  return (
    <Diagram
      width={STAGE.width}
      height={600}
      nodes={[
        {
          id: "net",
          x: 0,
          y: 20,
          w: 440,
          h: 170,
          title: "Network, Uvicorn",
          detail: "the real way",
          tone: "blue",
          at: at("f-real", "network,"),
        },
        {
          id: "test",
          x: 0,
          y: 330,
          w: 440,
          h: 170,
          title: "Test client",
          detail: "no server",
          tone: "green",
          at: client,
          active: [[client, override]],
        },
        {
          id: "app",
          x: 620,
          y: 175,
          w: 440,
          h: 170,
          title: "Your app",
          detail: "always the same",
          tone: "violet",
          at: at("f-real", "app."),
        },
        {
          id: "real",
          x: 1240,
          y: 20,
          w: 440,
          h: 170,
          title: "Real parts",
          detail: "library.json, API key",
          tone: "blue",
          at: asks,
        },
        {
          id: "fake",
          x: 1240,
          y: 330,
          w: 440,
          h: 170,
          title: "Overrides",
          detail: "one paper, a test key",
          tone: "green",
          at: override,
          until: clear,
          active: [[override, clear]],
        },
      ]}
      edges={[
        {
          from: "net",
          to: "app",
          tone: "blue",
          at: at("f-real", "app."),
          flow: [at("f-real", "app."), client],
        },
        {
          from: "app",
          to: "real",
          label: "Depends",
          tone: "blue",
          at: asks,
          until: override,
          flow: [asks, client],
        },
        { from: "test", to: "app", tone: "green", at: client + 10, flow: [client + 10, last] },
        {
          from: "app",
          to: "fake",
          label: "instead",
          tone: "green",
          at: override,
          until: clear,
          flow: [override, clear],
        },
      ]}
    />
  );
};

export const Lines = () => {
  return (
    <Walkthrough
      filename="tests/conftest.py"
      from={10}
      to={20}
      notes={[
        {
          beat: "l-conftest",
          lines: [10, 11],
          title: "conftest.py",
          body: "Available to all tests.",
          tone: "violet",
        },
        {
          beat: "l-file",
          lines: [12, 13, 14, 15],
          title: "Arrange",
          body: "One paper, and a test key.",
          tone: "blue",
        },
        {
          beat: "l-overrides",
          lines: [17, 18],
          title: "Override",
          body: "This function, and what to use instead.",
          tone: "amber",
        },
        {
          beat: "l-yield",
          lines: [19, 20],
          title: "Lend, and clean up",
          body: "After the test, everything is normal again.",
          tone: "green",
        },
      ]}
    />
  );
};

export const Compare = () => {
  const { at } = useCues();
  const second = at("p-twice");
  return (
    <>
      <Layer at={4} until={second}>
        <Demo
          filename="tests/test_papers.py"
          from={4}
          to={15}
          focus={[
            { lines: [5], at: at("p-list", "asks"), tone: "blue" },
            { lines: [7, 8], at: at("p-list", "checks"), tone: "green" },
            { lines: [12], at: at("p-add"), tone: "blue" },
            { lines: [15], at: at("p-add", "again,"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={second}>
        <Demo
          filename="tests/test_papers.py"
          from={18}
          focus={[
            { lines: [19, 21], at: second, tone: "amber" },
            { lines: [24, 25, 26, 27], at: at("p-wrong"), tone: "violet" },
            { lines: [31, 32], at: at("p-wrong", "refused,"), tone: "green" },
          ]}
        />
      </Layer>
    </>
  );
};

export const Real = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="tests/test_real_parts.py"
      from={6}
      focus={[
        { lines: [6], at: at("r-why", "one"), tone: "violet" },
        { lines: [7], at: at("r-test", "key,"), tone: "amber" },
        { lines: [8], at: at("r-test", "uses"), tone: "blue" },
        { lines: [10, 11], at: at("r-test", "two"), tone: "green" },
      ]}
    />
  );
};

export const Terminal = () => {
  const { at } = useCues();
  return (
    <Terminals
      panes={[
        {
          title: "Terminal",
          plays: [
            { session: "add", at: 10 },
            { session: "run", at: at("t-run") - 30 },
          ],
        },
      ]}
    />
  );
};

export const MistakeKey = () => {
  const { at } = useCues();
  const seen = at("m1-error");
  return (
    <>
      <Layer at={4} until={seen}>
        <Demo
          filename="mistakes/test_brackets.py"
          from={5}
          focus={[
            { lines: [6, 7], at: at("m1-code", "empty"), tone: "blue" },
            { lines: [8], at: at("m1-code", "class."), tone: "red" },
          ]}
        />
      </Layer>
      <Layer at={seen}>
        <Terminals
          height={560}
          panes={[{ title: "Terminal", plays: [{ session: "brackets", at: seen + 4 }] }]}
        />
        <Reveal
          at={at("m1-error", "Always")}
          style={{ marginTop: 26, fontFamily: font.mono, fontSize: 34, color: color.green }}
        >
          app.dependency_overrides[get_library] = ...
        </Reveal>
      </Layer>
    </>
  );
};

export const MistakeStatus = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="mistakes/test_only_status.py"
      layout="stack"
      focus={[
        { lines: [2], at: at("m2-code", "searches"), tone: "blue" },
        { lines: [4], at: at("m2-code", "status"), tone: "amber" },
        { lines: [2], at: at("m2-error", "never"), tone: "red" },
        { lines: [4], at: at("m2-error", "content,"), tone: "red" },
      ]}
      plays={[{ session: "status", at: at("m2-code", "status") }]}
      fix={{ at: at("m2-error", "content,"), label: "Better", code: "assert response.json() == []" }}
    />
  );
};

export const MistakeCrash = () => {
  const { at } = useCues();
  const seen = at("m3-error");
  return (
    <>
      <Layer at={4} until={seen}>
        <Demo
          filename="mistakes/test_crash.py"
          from={7}
          focus={[
            { lines: [7, 8, 9], at: at("m3-code", "broken."), tone: "amber" },
            { lines: [16], at: at("m3-code", "expect"), tone: "red" },
          ]}
        />
      </Layer>
      <Layer at={seen}>
        <Terminals
          height={560}
          panes={[{ title: "Terminal", plays: [{ session: "crash", at: seen + 4 }] }]}
        />
        <Reveal
          at={at("m3-error", "switch")}
          style={{ marginTop: 26, fontFamily: font.mono, fontSize: 34, color: color.green }}
        >
          TestClient(app, raise_server_exceptions=False)
        </Reveal>
      </Layer>
    </>
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        {
          at: at("e-second"),
          text: (
            <>
              A title of only spaces: <Mono>" "</Mono>
            </>
          ),
        },
        {
          at: at("e-second", "Adam,"),
          text: (
            <>
              Adam with a space in front: <Mono>" Adam"</Mono>
            </>
          ),
        },
        { at: at("e-pause", "First"), text: "See it fail, and then repair it" },
      ]}
      pauseAt={at("e-pause", "Pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  const [fail, fix] = [at("z-fail"), at("z-fix")];
  return (
    <>
      <Layer at={4} until={fail}>
        <Demo
          filename="later/test_spaces.py"
          title="tests/test_spaces.py"
          from={4}
          focus={[{ lines: [4], at: at("z-code", "Only"), tone: "blue" }]}
        />
      </Layer>
      <Layer at={fail} until={fix}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "spaces", at: fail + 4 }] }]} />
      </Layer>
      <Layer at={fix}>
        <Demo
          filename="fixed_schemas.py"
          title="src/research_assistant/schemas.py"
          from={4}
          to={8}
          layout="stack"
          focus={[{ lines: [5], at: at("z-fix", "line"), tone: "green" }]}
          plays={[{ session: "solution", at: at("z-fix", "removes") }]}
        />
      </Layer>
    </>
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        {
          at: at("sum-1", "test"),
          text: (
            <>
              <Mono>TestClient</Mono>: your app, without a server
            </>
          ),
        },
        { at: at("sum-2"), text: "Overrides replace what is behind it" },
        { at: at("sum-3"), text: "Check the content, not only the status" },
        { at: at("sum-4"), text: "Try it empty, twice, and wrong" },
      ]}
      nextAt={at("sum-next", "next")}
      next="Why databases exist"
    />
  );
};
