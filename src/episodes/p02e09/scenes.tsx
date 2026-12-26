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

const MAIN = "src/research_assistant/main.py";

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 2, episode 9" title="Async endpoints and background work" />
      <div style={{ position: "absolute", left: 120, top: 460, width: STAGE.width }}>
        <Rows
          mono
          split={420}
          rows={[
            {
              at: at("intro-one", "One", 1),
              left: "1 second",
              right: "async def ...: await asyncio.sleep(1)",
              tone: "green",
            },
            {
              at: at("intro-goal", "word"),
              left: "10 seconds",
              right: "async def ...: time.sleep(1)",
              tone: "red",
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
          at: at("c-async", "async"),
          name: "async def",
          example: "await model.ask(question)",
          meaning: "Steps aside while it waits",
          tone: "green",
        },
        {
          at: at("c-def"),
          name: "def",
          example: "time.sleep(1)",
          meaning: "Runs in a thread, like a second worker",
          tone: "blue",
        },
        {
          at: at("c-blocking"),
          name: "Blocking call",
          example: "async def ...: time.sleep(1)",
          meaning: "Stops the event loop. Everybody waits",
          tone: "red",
        },
      ]}
    />
  );
};

export const Why = () => {
  const { at } = useCues();
  return (
    <Terminals
      panes={[
        {
          title: "Terminal",
          plays: [
            { session: "async", at: at("w-load", "ten") },
            { session: "thread", at: at("w-load", "normal") - 10 },
            { session: "blocked", at: at("w-blocked") - 10 },
          ],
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
          at: at("a-polite", "leaves"),
          left: "Leaves a message",
          right: "await",
          body: "And helps the next guest",
          tone: "green",
        },
        {
          at: at("a-thread"),
          left: "Asks a colleague",
          right: "A thread",
          body: "There is a limited number of them",
          tone: "blue",
        },
        {
          at: at("a-blocked"),
          left: "Stares at the wall",
          right: "A blocking call",
          body: "The whole lobby waits",
          tone: "red",
        },
      ]}
    />
  );
};

export const Flow = () => {
  const { at, end } = useCues();
  const [look, loop, thread, rule] = ["f-look", "f-async", "f-thread", "f-rule"].map((beat) => at(beat)) as [
    number,
    number,
    number,
    number,
  ];
  return (
    <>
      <Diagram
        width={STAGE.width}
        height={460}
        nodes={[
          {
            id: "fn",
            x: 0,
            y: 130,
            w: 440,
            h: 180,
            title: "Your function",
            detail: "async in front of it?",
            tone: "violet",
            at: look,
            active: [[look, loop]],
          },
          {
            id: "loop",
            x: 900,
            y: 10,
            w: 640,
            h: 180,
            title: "Event loop",
            detail: "promise: never block",
            tone: "green",
            at: loop,
            active: [[loop, thread]],
          },
          {
            id: "pool",
            x: 900,
            y: 260,
            w: 640,
            h: 180,
            title: "Thread pool",
            detail: "up to 40 threads",
            tone: "blue",
            at: thread,
            active: [[thread, rule]],
          },
        ]}
        edges={[
          { from: "fn", to: "loop", label: "async def", tone: "green", at: loop, flow: [loop, thread] },
          { from: "fn", to: "pool", label: "def", tone: "blue", at: thread, flow: [thread, rule] },
        ]}
      />
      <Reveal
        at={at("f-rule", "await")}
        style={{ marginTop: 30, fontFamily: font.sans, fontSize: 40, color: color.green }}
      >
        Something to await? <Mono>async def</Mono>
      </Reveal>
      <Reveal
        at={Math.min(at("f-rule", "sure"), end("f-rule"))}
        style={{ marginTop: 16, fontFamily: font.sans, fontSize: 40, color: color.blue }}
      >
        If not, or if you are not sure: <Mono>def</Mono>
      </Reveal>
    </>
  );
};

export const Compare = () => {
  const { at } = useCues();
  const hundred = at("p-hundred");
  return (
    <>
      <Layer at={4} until={hundred}>
        <Demo
          filename="waiting.py"
          from={9}
          focus={[
            { lines: [9, 10, 11, 12], at: at("p-async", "first"), tone: "green" },
            { lines: [11], at: at("p-async", "awaits"), tone: "green" },
            { lines: [15, 16, 17, 18], at: at("p-thread"), tone: "blue" },
            { lines: [22, 23], at: at("p-blocked"), tone: "red" },
          ]}
        />
      </Layer>
      <Layer at={hundred}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "hundred", at: hundred },
                { session: "hundred", step: 1, at: at("p-hundred", "threads") - 30 },
              ],
            },
          ]}
        />
        <Reveal
          at={at("p-hundred", "Forty")}
          style={{ marginTop: 36, fontFamily: font.sans, fontSize: 42, color: color.blue }}
        >
          40 + 40 + 20
        </Reveal>
      </Layer>
    </>
  );
};

export const Lines = () => {
  const { at } = useCues();
  const second = at("l18");
  return (
    <>
      <Layer at={4} until={second}>
        <Walkthrough
          filename={MAIN}
          from={7}
          to={14}
          notes={[
            {
              beat: "l08",
              lines: [7],
              title: "Answer first",
              body: "Remember every job, and its status.",
              tone: "violet",
            },
            {
              beat: "l11",
              lines: [10, 11, 12, 13, 14],
              title: "The work",
              body: "Slow, but a normal function.",
            },
          ]}
        />
      </Layer>
      <Layer at={second}>
        <Walkthrough
          filename={MAIN}
          from={17}
          notes={[
            {
              beat: "l18",
              lines: [17],
              title: "202, accepted",
              body: "I will take care of it.",
              tone: "green",
            },
            { beat: "l19", lines: [18], title: "Ask for it", body: "As a parameter.", tone: "violet" },
            {
              beat: "l21",
              lines: [20],
              title: "On the list",
              body: "The function, without calling it.",
              tone: "amber",
            },
            { beat: "l22", lines: [21], title: "Answer", body: "The work begins after this.", tone: "green" },
            { beat: "l25", lines: [24, 25, 26], title: "How is it going?", body: "A second address." },
          ]}
        />
      </Layer>
    </>
  );
};

export const Terminal = () => {
  const { at } = useCues();
  const log = at("t-log");
  return (
    <>
      <Layer at={4} until={log}>
        <Terminals
          panes={[
            {
              title: "Terminal 2: the client",
              plays: [
                { session: "job", at: 8 },
                { session: "job", step: 1, at: at("t-status") },
                { session: "job", step: 2, at: at("t-status", "few") - 14 },
                { session: "job", step: 3, at: at("t-status", "again") - 20 },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={log}>
        <Terminals
          panes={[{ title: "Terminal 1: the server", plays: [{ session: "job-log", at: log + 8 }] }]}
        />
      </Layer>
    </>
  );
};

export const MistakeAwait = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="forgot_await.py"
      from={8}
      layout="stack"
      focus={[{ lines: [15], at: at("m1-code", "forget"), tone: "red" }]}
      plays={[{ session: "forgot-log", at: at("m1-error", "coroutine") }]}
      fix={{ at: at("m1-error", "look"), label: "Better", code: "title = await load_title()" }}
    />
  );
};

export const MistakeSilent = () => {
  const { at } = useCues();
  const log = at("m2-error");
  return (
    <>
      <Layer at={4} until={log}>
        <Demo
          filename="silent.py"
          from={6}
          layout="stack"
          focus={[{ lines: [7], at: at("m2-code", "crashes"), tone: "red" }]}
          plays={[{ session: "silent", at: at("m2-code", "client") - 30 }]}
        />
      </Layer>
      <Layer at={log}>
        <Terminals
          panes={[{ title: "Terminal 1: the server", plays: [{ session: "silent-log", at: log + 6 }] }]}
        />
        <Reveal
          at={at("m2-error", "save")}
          style={{ marginTop: 40, fontFamily: font.mono, fontSize: 38, color: color.green }}
        >
          jobs[paper_id] = "failed"
        </Reveal>
      </Layer>
    </>
  );
};

export const MistakeLost = () => {
  const { at } = useCues();
  return (
    <Rows
      split={640}
      rows={[
        {
          at: at("m3-code", "memory"),
          left: "Restart the server",
          right: "The job is gone, and nobody knows",
          tone: "red",
        },
        {
          at: at("m3-error", "email"),
          left: "An email, a small clean-up",
          right: "Background task",
          tone: "green",
        },
        {
          at: at("m3-error", "paid"),
          left: "A paid order, an hour of work",
          right: "A real job queue",
          tone: "amber",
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
        {
          at: at("e-start", "old"),
          text: (
            <>
              An old function that needs a second, in an <Mono>async</Mono> endpoint
            </>
          ),
        },
        {
          at: at("e-second"),
          text: (
            <>
              Don't block the others: <Mono>asyncio.to_thread</Mono>
            </>
          ),
        },
        { at: at("e-third"), text: "Wait for something else at the same time" },
      ]}
      pauseAt={at("e-pause", "Pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="solution.py"
      from={9}
      layout="stack"
      focus={[
        { lines: [10], at: at("z-code", "old"), tone: "amber" },
        { lines: [16], at: at("z-code", "thread") + 20, tone: "green" },
        { lines: [], at: at("z-run") },
      ]}
      plays={[{ session: "solution", at: at("z-run") - 30 }]}
    />
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        {
          at: at("sum-1", "Async"),
          text: (
            <>
              <Mono>async def</Mono>: on the event loop, never block
            </>
          ),
        },
        {
          at: at("sum-2"),
          text: (
            <>
              <Mono>def</Mono>: in a thread. When in doubt, use this
            </>
          ),
        },
        {
          at: at("sum-3"),
          text: (
            <>
              Slow work: a background task, and <Mono>202</Mono>
            </>
          ),
        },
        { at: at("sum-4"), text: "Important work: a real queue" },
      ]}
      nextAt={at("sum-next", "next")}
      next="Browsers, origins and CORS"
    />
  );
};
