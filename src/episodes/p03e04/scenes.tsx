import { AbsoluteFill } from "remotion";
import {
  type Play,
  Cards,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
  Layer,
  Mono,
  Phrases,
  Recap,
  Reveal,
  Rows,
  Terminals,
} from "../../components";
import { useCues } from "../../lib/scene";
import { color, font, STAGE } from "../../theme/tokens";

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 3, episode 4" title="Transactions and indexes" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={520}
          rowHeight={118}
          rows={[
            { at: at("intro-one", "take"), left: "Anna", right: "100 − 30 = 70", tone: "blue" },
            { at: at("intro-one", "power"), left: "Power failure", right: "...", tone: "red" },
            { at: at("intro-one", "never"), left: "Ben", right: "100", tone: "violet" },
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
          at: at("c-transaction", "transaction."),
          name: "Transaction",
          example: "several changes = one",
          meaning: "All of them happen, or none",
          tone: "blue",
        },
        {
          at: at("c-words"),
          name: "The words",
          example: "BEGIN  COMMIT  ROLLBACK",
          meaning: "Start, make it real, forget it",
          tone: "violet",
        },
        {
          at: at("c-isolation"),
          name: "Isolation",
          example: "70, and not something in between",
          meaning: "Nobody sees half-finished work",
          tone: "amber",
        },
        {
          at: at("c-index"),
          name: "Index",
          example: "CREATE INDEX",
          meaning: "A sorted list, to find rows quickly",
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
          at: at("w-half", "half"),
          left: "Data that is half right",
          right: "Nobody notices, for months",
          tone: "red",
        },
        { at: at("w-slow", "hundred"), left: "A hundred papers", right: "Everything is fast", tone: "green" },
        {
          at: at("w-slow", "million,"),
          left: "A million papers",
          right: "The same code, and the customer waits",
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
      rows={[
        {
          at: at("a-notary", "notary."),
          left: "The notary",
          right: "A transaction",
          body: "Money and key together, or not at all",
          tone: "blue",
        },
        {
          at: at("a-book", "index"),
          left: "The end of a book",
          right: "An index",
          body: "The word, and its page",
          tone: "green",
        },
        {
          at: at("a-book", "Without"),
          left: "Reading the whole book",
          right: "No index",
          body: "Every search, from the first page",
          tone: "red",
        },
      ]}
    />
  );
};

export const Flow = () => {
  const { at, end } = useCues();
  const [begin, steps, commit, fail] = [at("f-begin", "BEGIN"), at("f-steps"), at("f-commit"), at("f-fail")];
  const plus = at("f-steps", "plus");
  const back = at("f-fail", "back");
  const node = { y: 0, w: 330, h: 180 } as const;
  return (
    <>
      <Diagram
        width={STAGE.width}
        height={480}
        nodes={[
          {
            ...node,
            id: "begin",
            x: 0,
            title: "BEGIN",
            detail: "100 and 100",
            tone: "blue",
            at: begin,
            active: [
              [begin, steps],
              [back, end("f-fail")],
            ],
          },
          {
            ...node,
            id: "anna",
            x: 450,
            title: "Anna − 30",
            detail: "only we see it",
            tone: "violet",
            at: steps,
            active: [[steps, plus]],
          },
          {
            ...node,
            id: "ben",
            x: 900,
            title: "Ben + 30",
            detail: "only we see it",
            tone: "violet",
            at: plus,
            active: [[plus, commit]],
          },
          {
            ...node,
            id: "commit",
            x: 1350,
            title: "COMMIT",
            detail: "70 and 130, for all",
            tone: "green",
            at: commit,
            active: [[commit, fail]],
          },
          {
            id: "fail",
            x: 675,
            y: 300,
            w: 330,
            h: 160,
            title: "Error, crash",
            detail: "ROLLBACK",
            tone: "red",
            at: fail,
            active: [[fail, back]],
          },
        ]}
        edges={[
          { from: "begin", to: "anna", tone: "blue", at: steps, flow: [steps, plus] },
          { from: "anna", to: "ben", tone: "violet", at: plus, flow: [plus, commit] },
          { from: "ben", to: "commit", tone: "green", at: commit, flow: [commit, fail] },
          { from: "anna", to: "fail", exit: "bottom", enter: "top", tone: "red", at: fail + 6 },
          { from: "ben", to: "fail", exit: "bottom", enter: "top", tone: "red", at: fail + 6 },
          {
            from: "fail",
            to: "begin",
            exit: "left",
            enter: "bottom",
            tone: "red",
            at: back,
            flow: [back, end("f-fail")],
          },
        ]}
      />
      <Reveal at={back} style={{ marginTop: 30, fontFamily: font.sans, fontSize: 40, color: color.red }}>
        Back to the beginning, as if nothing had happened
      </Reveal>
    </>
  );
};

export const Half = () => {
  const { at } = useCues();
  const whole = at("h-whole");
  return (
    <>
      <Layer at={4} until={whole}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "half", at: at("h-half", "begin,") - 6 },
                { session: "half", step: 1, at: at("h-half", "take") - 6 },
                { session: "half", step: 2, at: at("h-half", "stop,") - 6 },
                { session: "half", step: 3, at: at("h-half", "look:") - 20 },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={whole}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "whole", at: whole + 6 },
                { session: "whole", step: 1, at: at("h-whole", "Thirty") - 30 },
                { session: "whole", step: 2, at: at("h-whole", "thirty") - 6 },
                { session: "whole", step: 3, at: at("h-whole", "COMMIT.") - 6 },
                { session: "whole", step: 4, at: at("h-whole", "again:") - 24 },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const Isolation = () => {
  const { at } = useCues();
  const commit = at("o-two", "commits.") - 24;
  return (
    <>
      <Layer at={4} until={commit}>
        <Terminals
          panes={[
            {
              title: "Anna",
              plays: [
                { session: "a1", at: at("o-one", "transaction,") - 10 },
                { session: "a1", step: 1, at: at("o-one", "sets") - 10 },
              ],
            },
            { title: "Ben", plays: [{ session: "b1", at: at("o-two", "looks,") - 20 }] },
          ]}
        />
      </Layer>
      <Layer at={commit}>
        <Terminals
          panes={[
            { title: "Anna", plays: [{ session: "a2", at: commit + 8 }] },
            { title: "Ben", plays: [{ session: "b2", at: at("o-two", "again,") - 24 }] },
          ]}
        />
      </Layer>
    </>
  );
};

export const Lines = () => {
  const { at } = useCues();
  const [create, fast] = [at("l-create"), at("l-fast")];
  const one = (from: number, until: number | undefined, plays: Play[]) => (
    <Layer at={from} until={until}>
      <Terminals panes={[{ title: "Terminal", plays }]} />
    </Layer>
  );
  return (
    <>
      {one(4, create, [
        { session: "slow", at: at("l-slow", "look") - 40 },
        { session: "slow", step: 1, at: at("l-explain") - 6 },
      ])}
      {one(create, fast, [{ session: "index", at: create + 6 }])}
      {one(fast, undefined, [
        { session: "index", step: 1, at: fast + 4 },
        { session: "index", step: 2, at: at("l-fast", "plan") - 40 },
      ])}
    </>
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
            { session: "check", at: 8 },
            { session: "check", step: 1, at: at("t-check", "Ben") - 6 },
            { session: "check", step: 2, at: at("t-check", "Anna", 2) - 6 },
            { session: "check", step: 3, at: at("t-aborted", "every") - 20 },
            { session: "check", step: 4, at: at("t-aborted", "COMMIT") - 10 },
          ],
        },
      ]}
    />
  );
};

export const MistakeOpen = () => {
  const { at } = useCues();
  const done = at("m1-error", "commits");
  return (
    <>
      <Terminals
        height={560}
        panes={[
          {
            title: "Anna",
            plays: [
              { session: "a3", at: at("m1-code", "begin,") - 6 },
              { session: "a3", step: 1, at: at("m1-code", "change") - 6 },
              { session: "a4", at: done - 14 },
            ],
          },
          {
            title: "Ben",
            plays: [
              { session: "b3", at: at("m1-code", "Ben") - 6 },
              { session: "b4", at: done + 24 },
            ],
          },
        ]}
      />
      <Reveal
        at={at("m1-code", "waits.")}
        until={done}
        style={{ marginTop: 30, fontFamily: font.sans, fontSize: 40, color: color.red }}
      >
        Ben waits
      </Reveal>
    </>
  );
};

export const MistakeMany = () => {
  const { at } = useCues();
  return (
    <>
      <Terminals
        height={470}
        panes={[{ title: "Terminal", plays: [{ session: "size", at: at("m2-code", "index", 2) - 20 }] }]}
      />
      <Phrases
        lines={[
          {
            at: at("m2-error", "every"),
            text: "Every new paper: every index is updated, too",
            tone: "amber",
          },
          { at: at("m2-error", "really"), text: "Only for the questions you really ask", tone: "green" },
        ]}
      />
    </>
  );
};

export const MistakeLower = () => {
  const { at } = useCues();
  return (
    <>
      <Terminals
        height={470}
        panes={[{ title: "Terminal", plays: [{ session: "lower", at: at("m3-code", "lower,") - 20 }] }]}
      />
      <Phrases
        lines={[
          {
            at: at("m3-error"),
            text: (
              <>
                The index knows <Mono>title</Mono>
              </>
            ),
          },
          {
            at: at("m3-error", "small"),
            text: (
              <>
                The question is about <Mono>lower(title)</Mono>
              </>
            ),
            tone: "red",
          },
        ]}
      />
    </>
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        {
          at: at("e-start", "Make"),
          text: (
            <>
              Make this fast: <Mono>WHERE lower(title) = ...</Mono>
            </>
          ),
        },
        { at: at("e-second"), text: "An index can be about a calculation" },
        {
          at: at("e-third"),
          text: (
            <>
              Prove it with <Mono>EXPLAIN</Mono>
            </>
          ),
        },
      ]}
      pauseAt={at("e-pause", "Pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  const answer = at("z-plan", "answer") - 20;
  return (
    <>
      <Layer at={4} until={answer}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "solution", at: 8 },
                { session: "solution", step: 1, at: at("z-plan") - 20 },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={answer}>
        <Terminals
          panes={[{ title: "Terminal", plays: [{ session: "solution", step: 2, at: answer + 2 }] }]}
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
        { at: at("sum-1", "transaction"), text: "A transaction: all or nothing" },
        { at: at("sum-2"), text: "Others don't see it, but may wait for it. Be quick" },
        { at: at("sum-3"), text: "An index makes reading fast, and costs when you write" },
        {
          at: at("sum-4"),
          text: (
            <>
              <Mono>EXPLAIN</Mono> shows if it's used
            </>
          ),
        },
      ]}
      nextAt={at("sum-next", "Next,")}
      next="SQLAlchemy models"
    />
  );
};
