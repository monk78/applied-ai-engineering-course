import { AbsoluteFill } from "remotion";
import {
  Cards,
  Chain,
  Demo,
  EpisodeTitle,
  ExerciseTasks,
  Layer,
  Mono,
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
      <EpisodeTitle kicker="Phase 3, episode 2" title="SQL from scratch" />
      <div style={{ position: "absolute", left: 120, top: 460, width: STAGE.width }}>
        <Rows
          mono
          split={420}
          rows={[
            {
              at: at("intro-one", "loop,"),
              left: "Python",
              right: "for ... if ... sorted(...)[:3]",
              tone: "blue",
            },
            {
              at: at("intro-one", "sentence."),
              left: "SQL",
              right: "WHERE year > 2017 ORDER BY year DESC LIMIT 3",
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
          at: at("c-sql"),
          name: "SQL",
          example: "SELECT title FROM papers;",
          meaning: "Say what you want, not how",
          tone: "blue",
        },
        {
          at: at("c-table"),
          name: "Table",
          example: "id | title | year",
          meaning: "Columns with types. Every paper is a row",
          tone: "violet",
        },
        {
          at: at("c-key"),
          name: "Primary key",
          example: "id = 3",
          meaning: "Belongs to one row, and never changes",
          tone: "amber",
        },
        {
          at: at("c-crud"),
          name: "CRUD",
          example: "INSERT SELECT UPDATE DELETE",
          meaning: "Create, read, update, delete",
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
          at: at("w-python", "load"),
          left: "Search in Python",
          right: "All rows travel, most are thrown away",
          tone: "red",
        },
        {
          at: at("w-million", "SQL,"),
          left: "Search in the database",
          right: "Only the answer travels",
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
          at: at("a-order", "say:"),
          left: "“The fish, without onions”",
          right: "Your SQL",
          body: "What you want",
          tone: "blue",
        },
        {
          at: at("a-kitchen"),
          left: "The kitchen",
          right: "The database",
          body: "Decides how it's done",
          tone: "violet",
        },
        {
          at: at("a-kitchen", "faster"),
          left: "A faster way next year",
          right: "The same order",
          body: "Your SQL doesn't change",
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
        end={end("f-order")}
        steps={[
          { at: at("f-from", "FROM:"), title: "FROM", detail: "which table?", tone: "blue" },
          { at: at("f-where"), title: "WHERE", detail: "which rows?", tone: "violet" },
          { at: at("f-select", "SELECT"), title: "SELECT", detail: "which columns?", tone: "green" },
          { at: at("f-order"), title: "ORDER BY", detail: "sort", tone: "amber" },
          { at: at("f-order", "LIMIT"), title: "LIMIT", detail: "cut off", tone: "amber" },
        ]}
      />
      <Reveal
        at={at("f-order", "remember")}
        style={{ marginTop: 40, fontFamily: font.sans, fontSize: 40, color: color.amber }}
      >
        You write SELECT first. The database starts with FROM
      </Reveal>
    </>
  );
};

export const Schema = () => {
  const { at } = useCues();
  const run = at("s-run");
  return (
    <>
      <Layer at={4} until={run}>
        <Demo
          filename="schema.sql"
          focus={[
            { lines: [2], at: at("s-id", "first"), tone: "amber" },
            { lines: [3, 4], at: at("s-notnull"), tone: "blue" },
            { lines: [5], at: at("s-pages"), tone: "violet" },
            { lines: [6], at: at("s-pages", "read,"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={run}>
        <Demo
          filename="papers.sql"
          layout="stack"
          focus={[]}
          plays={[
            { session: "schema", at: run + 4 },
            { session: "schema", step: 1, at: at("s-run", "same") },
          ]}
        />
      </Layer>
    </>
  );
};

const parts = [
  { beat: "l-insert", session: "insert" },
  { beat: "l-select", session: "all" },
  { beat: "l-where", session: "where" },
] as const;

export const Lines = () => {
  const { at } = useCues();
  return (
    <>
      {parts.map(({ beat, session }, i) => {
        const from = i === 0 ? 4 : at(beat);
        const next = parts[i + 1];
        return (
          <Layer key={beat} at={from} until={next ? at(next.beat) : undefined}>
            <Terminals panes={[{ title: "Terminal", plays: [{ session, at: from + 6 }] }]} />
          </Layer>
        );
      })}
    </>
  );
};

export const Terminal = () => {
  const { at } = useCues();
  const [order, remove, refuse] = [at("t-order"), at("t-delete"), at("t-refuse")];
  return (
    <>
      <Layer at={4} until={remove}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "update", at: at("t-update", "UPDATE") - 20 },
                { session: "update", step: 1, at: order - 40 },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={remove}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "delete", at: remove + 4 },
                { session: "delete", step: 1, at: at("t-delete", "add") - 10 },
                { session: "refuse", at: refuse - 6 },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const MistakeWhere = () => {
  const { at } = useCues();
  const saved = at("m1-error");
  return (
    <>
      <Layer at={4} until={saved}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "nowhere", at: 10 },
                { session: "nowhere", step: 1, at: at("m1-code", "DELETE") - 6 },
                { session: "nowhere", step: 2, at: at("m1-code", "Six") - 30 },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={saved}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "nowhere", step: 3, at: at("m1-error", "back.") - 20 },
                { session: "nowhere", step: 4, at: at("m1-error", "More") },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const MistakeQuotes = () => {
  const { at } = useCues();
  return (
    <>
      <Terminals
        height={540}
        panes={[
          {
            title: "Terminal",
            plays: [
              { session: "quotes", at: at("m2-code", "double") - 10 },
              { session: "quotes", step: 1, at: at("m2-error", "Texts") - 20 },
            ],
          },
        ]}
      />
      <Reveal
        at={at("m2-error")}
        style={{ marginTop: 30, fontFamily: font.sans, fontSize: 38, color: color.amber }}
      >
        <Mono>"name"</Mono> is a column, <Mono>'text'</Mono> is a text
      </Reveal>
    </>
  );
};

export const MistakeNull = () => {
  const { at } = useCues();
  return (
    <Terminals
      panes={[
        {
          title: "Terminal",
          plays: [
            { session: "null", at: at("m3-code", "which") - 6 },
            { session: "null", step: 1, at: at("m3-error", "Write") - 20 },
          ],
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
        { at: at("e-start", "Find"), text: "Three unread papers from 2018 or later, the longest first" },
        { at: at("e-second"), text: "RAG has no pages. It comes last" },
        { at: at("e-third"), text: "Then repair it: RAG has 19 pages" },
      ]}
      pauseAt={at("e-pause", "Pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  const update = at("z-update");
  return (
    <>
      <Layer at={4} until={update}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "solution", at: 8 }] }]} />
      </Layer>
      <Layer at={update}>
        <Terminals
          panes={[{ title: "Terminal", plays: [{ session: "solution", step: 1, at: update + 6 }] }]}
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
        { at: at("sum-1", "SQL,"), text: "SQL says what you want, not how" },
        { at: at("sum-2"), text: "Every row has a primary key" },
        { at: at("sum-3"), text: "No ORDER BY, no promise. No WHERE, no mercy" },
        {
          at: at("sum-4"),
          text: (
            <>
              NULL is unknown: <Mono>IS NULL</Mono>
            </>
          ),
        },
      ]}
      nextAt={at("sum-next", "next.")}
      next="Relationships and joins"
    />
  );
};
