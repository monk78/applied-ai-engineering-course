import { AbsoluteFill } from "remotion";
import {
  Cards,
  Demo,
  EpisodeTitle,
  ExerciseTasks,
  Layer,
  Phrases,
  Recap,
  Timeline,
  Rows,
  Terminals,
} from "../../components";
import { useCues } from "../../lib/scene";
import { STAGE } from "../../theme/tokens";

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 4, episode 7" title="Timeouts, retries and rate limits" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-works", "works."),
              left: "On your computer",
              right: "Every call works",
              tone: "green",
            },
            {
              at: at("i-works", "breaks."),
              left: "With real users",
              right: "Slow, busy, broken for two seconds",
              tone: "red",
            },
            { at: at("i-plan", "survive"), left: "Today", right: "Our calls survive it", tone: "blue" },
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
          at: at("c-timeout"),
          name: "Timeout",
          example: "timeout=20",
          meaning: "The longest time that you wait",
          tone: "blue",
        },
        {
          at: at("c-limit"),
          name: "Rate limit",
          example: "429 Too Many Requests",
          meaning: "So many requests or tokens per minute",
          tone: "red",
        },
        { at: at("c-retry"), name: "Retry", example: "max_retries=4", meaning: "Try again", tone: "green" },
        {
          at: at("c-backoff"),
          name: "Exponential backoff",
          example: "1 s, 2 s, 4 s, 8 s",
          meaning: "Wait longer before each new try",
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
      split={600}
      rows={[
        {
          at: at("w-away", "busy,"),
          left: "Busy, restarting, no answer",
          right: "Goes away. Try again",
          body: "429, 500, 503, timeout",
          tone: "green",
        },
        {
          at: at("w-stay", "wrong"),
          left: "Wrong key, wrong request",
          right: "Stays. Don't try again",
          body: "400, 401, 404",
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
          at: at("a-busy", "busy."),
          left: "The line is busy",
          right: "Backoff",
          body: "Wait a minute, then a bit longer",
          tone: "blue",
        },
        {
          at: at("a-all", "same"),
          left: "Everyone calls after 60 seconds",
          right: "Busy again",
          tone: "red",
        },
        {
          at: at("a-random", "different"),
          left: "Everyone waits a different time",
          right: "Jitter",
          body: "A little bit of chance",
          tone: "green",
        },
      ]}
    />
  );
};

export const Architecture = () => {
  const { at } = useCues();
  const [first, second, third, ok] = [at("r-first", "first"), at("r-second"), at("r-third"), at("r-ok")];
  return (
    <>
      <Timeline
        max={8}
        ticks={[0, 2, 4, 6, 8]}
        labelWidth={200}
        rowHeight={104}
        lanes={[
          {
            label: "Try 1",
            bars: [
              { from: 0, to: 0.3, tone: "red", at: first },
              { from: 0.3, to: 1.3, label: "about 1 s", tone: "blue", wait: true, at: at("r-first", "wait") },
            ],
          },
          {
            label: "Try 2",
            bars: [
              { from: 1.3, to: 1.6, tone: "red", at: second },
              {
                from: 1.6,
                to: 3.6,
                label: "about 2 s",
                tone: "blue",
                wait: true,
                at: at("r-second", "wait"),
              },
            ],
          },
          {
            label: "Try 3",
            bars: [
              { from: 3.6, to: 3.9, tone: "red", at: third },
              {
                from: 3.9,
                to: 7.5,
                label: "about 4 s",
                tone: "blue",
                wait: true,
                at: at("r-third", "four."),
              },
            ],
          },
          { label: "Try 4", bars: [{ from: 7.5, to: 7.9, tone: "green", at: ok }] },
        ]}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 540 }}>
        <Phrases
          lines={[
            { at: at("r-stop", "end."), text: "After a few tries, give up, and say so", tone: "amber" },
          ]}
        />
      </div>
    </>
  );
};

export const CodeNaive = () => {
  const { at } = useCues();
  const out = at("k-naive");
  return (
    <>
      <Layer at={4} until={out}>
        <Demo
          filename="provider.py"
          from={13}
          to={25}
          focus={[
            { lines: [18, 19], at: at("k-server", "busy,"), tone: "amber" },
            { lines: [20, 21], at: at("k-crash", "crash,"), tone: "red" },
            { lines: [22, 23], at: at("k-crash", "wrong"), tone: "violet" },
            { lines: [24, 25], at: at("k-crash", "minute."), tone: "blue" },
          ]}
        />
      </Layer>
      <Layer at={out}>
        <Terminals height={300} panes={[{ title: "Terminal", plays: [{ session: "naive", at: out + 6 }] }]} />
      </Layer>
    </>
  );
};

export const LinesBackoff = () => {
  const { at } = useCues();
  const loop = at("l-loop");
  return (
    <>
      <Layer at={4} until={loop}>
        <Demo
          filename="backoff.py"
          from={16}
          to={19}
          focus={[
            { lines: [18], at: at("l-worth", "429,"), tone: "green" },
            { lines: [19], at: at("l-worth", "no"), tone: "amber" },
          ]}
        />
      </Layer>
      <Layer at={loop}>
        <Demo
          filename="backoff.py"
          from={22}
          to={34}
          focus={[
            { lines: [23], at: loop, tone: "blue" },
            { lines: [28], at: at("l-ok"), tone: "green" },
            { lines: [30, 31], at: at("l-raise"), tone: "red" },
            { lines: [32], at: at("l-wait"), tone: "violet" },
            { lines: [34], at: at("l-sleep"), tone: "blue" },
          ]}
        />
      </Layer>
    </>
  );
};

export const Terminal = () => {
  const { at } = useCues();
  const [slow, sdk, log] = [at("t-slow"), at("t-sdk"), at("t-log")];
  return (
    <>
      <Layer at={4} until={slow}>
        <Terminals
          panes={[{ title: "The server crashes three times", plays: [{ session: "backoff", at: 20 }] }]}
        />
      </Layer>
      <Layer at={slow} until={sdk}>
        <Terminals
          height={300}
          panes={[{ title: "An answer that takes a minute", plays: [{ session: "slow", at: slow + 10 }] }]}
        />
      </Layer>
      <Layer at={sdk} until={log}>
        <Demo
          filename="llm.py"
          from={5}
          to={10}
          focus={[
            { lines: [8, 9], at: at("t-sdk", "two"), tone: "green" },
            { lines: [8], at: at("t-default", "ten"), tone: "red" },
          ]}
        />
      </Layer>
      <Layer at={log}>
        <Terminals
          height={620}
          panes={[
            { title: "Our program", plays: [{ session: "sdk", at: log }] },
            {
              title: "Log of the server",
              at: at("t-log", "In"),
              plays: [{ session: "log", at: at("t-log", "log,") }],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const MistakeWrong = () => {
  const { at } = useCues();
  const right = at("x-right");
  return (
    <>
      <Layer at={4} until={right}>
        <Rows
          split={560}
          mono
          rows={[
            {
              at: at("x-wrong", "every"),
              left: "except Exception:",
              right: "try again, and again",
              tone: "red",
            },
            { at: at("x-wrong", "wrong"), left: "401", right: "still 401", tone: "red" },
          ]}
        />
      </Layer>
      <Layer at={right}>
        <Terminals
          height={620}
          panes={[
            { title: "Our program", plays: [{ session: "wrong", at: right }] },
            { title: "Log of the server", plays: [{ session: "wronglog", at: at("x-right", "one") }] },
          ]}
        />
      </Layer>
    </>
  );
};

export const MistakeTwice = () => {
  const { at } = useCues();
  const key = at("y-key");
  const word = at("y-server");
  return (
    <>
      <Layer at={4} until={key}>
        <Terminals
          height={330}
          panes={[{ title: "Terminal", plays: [{ session: "twice", at: at("y-story", "save") - 20 }] }]}
        />
        <div style={{ position: "absolute", left: 0, right: 0, top: 380 }}>
          <Phrases
            lines={[
              { at: at("y-why", "worked."), text: "It had worked. Only the answer got lost", tone: "red" },
              { at: at("y-why", "payment."), text: "Imagine paying twice", tone: "amber" },
            ]}
          />
        </div>
      </Layer>
      <Layer at={key} until={word}>
        <Demo
          filename="save.py"
          from={6}
          to={16}
          focus={[
            { lines: [7], at: at("y-key", "invents"), tone: "violet" },
            { lines: [11], at: at("y-key", "every"), tone: "blue" },
          ]}
        />
      </Layer>
      <Layer at={word}>
        <Terminals height={330} panes={[{ title: "Terminal", plays: [{ session: "key", at: word - 10 }] }]} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 380 }}>
          <Phrases
            lines={[
              { at: at("y-word"), text: "Idempotency: twice has the same effect as once", tone: "green" },
            ]}
          />
        </div>
      </Layer>
    </>
  );
};

export const MistakeTogether = () => {
  const { at } = useCues();
  return (
    <Rows
      split={600}
      rows={[
        {
          at: at("z-stack", "three", 2),
          left: "Page, function, library",
          right: "3 × 3 × 3 tries",
          tone: "amber",
        },
        {
          at: at("z-count", "twenty-seven"),
          left: "One click",
          right: "27 requests, to a server in trouble",
          tone: "red",
        },
        { at: at("z-rule"), left: "One place", right: "That's enough", tone: "green" },
      ]}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-task", "header,"), text: "Is there a Retry-After header? Wait exactly that long" },
        { at: at("e-do", "not,"), text: "If not, use the backoff" },
        { at: at("e-hint"), text: "Look at error.response.headers" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  const [or, out] = [at("s-or"), at("s-out")];
  return (
    <>
      <Layer at={4} until={or}>
        <Demo
          filename="solution.py"
          from={22}
          to={25}
          focus={[{ lines: [24], at: at("s-header", "header,"), tone: "violet" }]}
        />
      </Layer>
      <Layer at={or} until={out}>
        <Demo filename="solution.py" from={35} to={40} focus={[{ lines: [38], at: or, tone: "green" }]} />
      </Layer>
      <Layer at={out}>
        <Terminals
          height={330}
          panes={[{ title: "Terminal", plays: [{ session: "solution", at: out - 30 }] }]}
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
        { at: at("u-one"), text: "Every call needs a timeout" },
        { at: at("u-two"), text: "Retry what goes away, with longer breaks, and an end" },
        { at: at("u-three"), text: "For changes, send an idempotency key" },
      ]}
      next="proprietary and open models"
      nextAt={at("u-next", "Next,")}
    />
  );
};
