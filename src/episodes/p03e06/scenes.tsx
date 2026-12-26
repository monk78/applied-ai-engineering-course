import { AbsoluteFill } from "remotion";
import {
  Cards,
  Chain,
  Demo,
  EpisodeTitle,
  ExerciseTasks,
  Layer,
  Mono,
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
      <EpisodeTitle kicker="Phase 3, episode 6" title="Sessions and queries" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-hook", "change"),
              left: "paper.year = 2015",
              right: "Who tells the database?",
              tone: "blue",
            },
            {
              at: at("i-plan", "session."),
              left: "The session",
              right: "Remembers, and sends",
              tone: "violet",
            },
            {
              at: at("i-end", "slower"),
              left: "A query in a loop",
              right: "Slower with every paper",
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
          at: at("c-session"),
          name: "Session",
          example: "with Session(engine) as session:",
          meaning: "A conversation with the database",
          tone: "blue",
        },
        {
          at: at("c-remember"),
          name: "It remembers",
          example: "paper.year = 2015",
          meaning: "Loaded objects, and your changes",
          tone: "violet",
        },
        {
          at: at("c-unit"),
          name: "Unit of work",
          example: "session.commit()",
          meaning: "All changes, sent together",
          tone: "green",
        },
        {
          at: at("c-select"),
          name: "Questions",
          example: "session.scalars(select(Paper))",
          meaning: "A select, built in Python",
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
          at: at("w-each", "right"),
          left: "Send every change right away",
          right: "Many small trips",
          tone: "amber",
        },
        {
          at: at("w-each", "half"),
          left: "Others look in between",
          right: "They see half of the work",
          tone: "red",
        },
        {
          at: at("w-all"),
          left: "Wait, then send together",
          right: "Few trips, all or nothing",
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
          at: at("a-cart", "cart,"),
          left: "The shopping cart",
          right: "The session",
          body: "Put in, take out, change a number",
          tone: "blue",
        },
        {
          at: at("a-warehouse"),
          left: "The warehouse",
          right: "The database",
          body: "Knows nothing about the cart",
          tone: "violet",
        },
        {
          at: at("a-pay"),
          left: "The checkout",
          right: "commit",
          body: "One order, with everything in it",
          tone: "green",
        },
      ]}
    />
  );
};

export const Flow = () => {
  const { at, end } = useCues();
  return (
    <>
      <Chain
        end={end("f-close")}
        steps={[
          { at: at("f-open", "opens."), title: "Open", detail: "nothing sent", tone: "blue" },
          { at: at("f-load"), title: "Load", detail: "ask once", tone: "blue" },
          { at: at("f-change"), title: "Change", detail: "take a note", tone: "violet" },
          { at: at("f-flush"), title: "Flush", detail: "write the SQL", tone: "amber" },
          { at: at("f-commit"), title: "Commit", detail: "permanent", tone: "green" },
          { at: at("f-close"), title: "Close", detail: "give it back", tone: "blue" },
        ]}
      />
      <div>
        <Phrases
          lines={[
            { at: at("f-load", "remembers"), text: "In memory: Paper 1, Adam, 2014", tone: "blue" },
            { at: at("f-change", "note,"), text: "A note: the year is 2015 now", tone: "violet" },
            { at: at("f-flush", "SQL."), text: "UPDATE papers SET year = 2015 WHERE id = 1", tone: "amber" },
          ]}
        />
      </div>
    </>
  );
};

export const Code = () => {
  const { at } = useCues();
  const run = at("k-get") - 10;
  return (
    <>
      <Layer at={4} until={run}>
        <Demo
          filename="changes.py"
          from={6}
          to={17}
          focus={[
            { lines: [6], at: at("k-tool", "tool."), tone: "blue" },
            { lines: [7, 10, 13, 16], at: at("k-tool", "Now"), tone: "violet" },
          ]}
        />
      </Layer>
      <Layer at={run}>
        <Terminals
          height={470}
          panes={[{ title: "Terminal", plays: [{ session: "changes", at: run + 4 }] }]}
        />
        <Phrases
          lines={[
            { at: at("k-change"), text: "Changed and added: no SQL yet", tone: "violet" },
            { at: at("k-commit", "two"), text: "Commit: UPDATE, INSERT, COMMIT", tone: "green" },
          ]}
        />
      </Layer>
    </>
  );
};

export const Same = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="same.py"
      from={6}
      to={9}
      layout="stack"
      focus={[
        { lines: [7, 8], at: at("s-same", "same"), tone: "blue" },
        { lines: [9], at: at("s-one", "second"), tone: "green" },
      ]}
      plays={[{ session: "same", at: at("s-same", "How") }]}
    />
  );
};

export const Lines = () => {
  const { at } = useCues();
  const newest = at("l-newest");
  return (
    <>
      <Layer at={4} until={newest}>
        <Demo
          filename="src/research_assistant/repository.py"
          title="repository.py"
          from={8}
          to={16}
          focus={[
            { lines: [8], at: at("l-why", "class"), tone: "blue" },
            { lines: [9, 10], at: at("l-init"), tone: "blue" },
            { lines: [12, 13], at: at("l-add"), tone: "violet" },
            { lines: [15, 16], at: at("l-get"), tone: "amber" },
          ]}
        />
      </Layer>
      <Layer at={newest}>
        <Demo
          filename="src/research_assistant/repository.py"
          title="repository.py"
          from={18}
          to={25}
          focus={[
            { lines: [22], at: at("l-newest", "highest"), tone: "green" },
            { lines: [23], at: at("l-newest", "never"), tone: "amber" },
            { lines: [25], at: at("l-list"), tone: "violet" },
          ]}
        />
      </Layer>
    </>
  );
};

export const Use = () => {
  const { at } = useCues();
  const run = at("u-run");
  return (
    <>
      <Layer at={4} until={run}>
        <Demo
          filename="use_repository.py"
          from={9}
          to={20}
          focus={[
            { lines: [13], at: at("u-async", "session,", 1), tone: "blue" },
            { lines: [9], at: at("u-async", "engine."), tone: "amber" },
            { lines: [14, 15], at: at("u-add"), tone: "violet" },
            { lines: [16], at: at("u-add", "commit."), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={run}>
        <Demo
          filename="use_repository.py"
          from={18}
          to={19}
          layout="stack"
          focus={[{ lines: [18, 19], at: run + 4, tone: "green" }]}
          plays={[{ session: "repo", at: run + 4 }]}
        />
      </Layer>
    </>
  );
};

export const MistakeN = () => {
  const { at } = useCues();
  const [run, fix] = [at("m1-watch"), at("m1-fix")];
  return (
    <>
      <Layer at={4} until={run}>
        <Demo
          filename="n_plus_one.py"
          from={7}
          to={9}
          focus={[{ lines: [8, 9], at: at("m1-loop", "loop"), tone: "amber" }]}
        />
      </Layer>
      <Layer at={run} until={fix}>
        <Terminals height={500} panes={[{ title: "Terminal", plays: [{ session: "nplus", at: run + 4 }] }]} />
        <Phrases
          lines={[
            {
              at: at("m1-name", "With"),
              text: "5 papers: 6 queries. 1000 papers: 1001 queries",
              tone: "red",
            },
          ]}
        />
      </Layer>
      <Layer at={fix}>
        <Demo
          filename="eager.py"
          from={7}
          to={10}
          layout="stack"
          focus={[{ lines: [8], at: fix + 6, tone: "green" }]}
          plays={[{ session: "eager", at: at("m1-fix", "fetches") - 10 }]}
        />
      </Layer>
    </>
  );
};

export const MistakeForgot = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="forgotten.py"
      from={6}
      to={8}
      layout="stack"
      focus={[{ lines: [7, 8], at: at("m2-code", "add"), tone: "red" }]}
      plays={[
        { session: "forgotten", at: at("m2-code", "proudly") - 20 },
        { session: "forgotten", step: 1, at: at("m2-look") - 10 },
      ]}
      fix={{ at: at("m2-look", "Without"), code: "session.commit()", label: "The missing line" }}
    />
  );
};

export const MistakeLate = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="detached.py"
      from={6}
      to={10}
      layout="stack"
      focus={[
        { lines: [6, 7], at: at("m3-code", "session"), tone: "blue" },
        { lines: [9], at: at("m3-title"), tone: "green" },
        { lines: [10], at: at("m3-title", "chunks"), tone: "red" },
      ]}
      plays={[{ session: "detached", at: at("m3-title") - 20 }]}
      fix={{
        at: at("m3-async", "always"),
        code: ".options(selectinload(Paper.chunks))",
        label: "In the question",
      }}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        {
          at: at("x-task", "Give"),
          text: (
            <>
              <Mono>search(word)</Mono>: all papers with this word in the title
            </>
          ),
        },
        {
          at: at("x-case"),
          text: (
            <>
              <Mono>lora</Mono> should find <Mono>LoRA</Mono>
            </>
          ),
        },
        { at: at("x-n"), text: "No N plus one problem" },
      ]}
      pauseAt={at("x-pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="search.py"
      from={27}
      to={34}
      layout="stack"
      focus={[
        { lines: [30], at: at("z-code", "Ilike"), tone: "blue" },
        { lines: [31], at: at("z-load"), tone: "green" },
      ]}
      plays={[{ session: "solution", at: at("z-run") - 10 }]}
    />
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("r-one"), text: "A session remembers. Commit sends everything together" },
        {
          at: at("r-two"),
          text: (
            <>
              Load relationships on purpose: <Mono>selectinload</Mono>
            </>
          ),
        },
        { at: at("r-three"), text: "The repository asks. The caller commits" },
      ]}
      next="migrations with Alembic"
      nextAt={at("r-next")}
    />
  );
};
