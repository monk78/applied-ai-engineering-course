import { AbsoluteFill } from "remotion";
import {
  Cards,
  Demo,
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
      <EpisodeTitle kicker="Phase 3, episode 3" title="Relationships and joins" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={520}
          rowHeight={118}
          rows={[
            { at: at("intro-one", "several"), left: "One paper", right: "Several authors", tone: "blue" },
            { at: at("intro-one", "author"), left: "One author", right: "Several papers", tone: "violet" },
            { at: at("intro-one", "chunks,"), left: "One paper", right: "Hundreds of chunks", tone: "green" },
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
          at: at("c-foreign", "foreign"),
          name: "Foreign key",
          example: "chunks.paper_id = 3",
          meaning: "Holds the primary key of another row",
          tone: "blue",
        },
        {
          at: at("c-kinds", "many:"),
          name: "Many to many",
          example: "(paper_id, author_id)",
          meaning: "A small table with pairs",
          tone: "violet",
        },
        {
          at: at("c-join"),
          name: "Join",
          example: "JOIN papers ON ...",
          meaning: "Brings the rows together again",
          tone: "green",
        },
        {
          at: at("c-constraint"),
          name: "Constraint",
          example: "UNIQUE, CHECK, REFERENCES",
          meaning: "A rule that the database enforces",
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
          at: at("w-copy", "directly"),
          left: "The name in every paper",
          right: "Change it everywhere. Did you find all?",
          tone: "red",
        },
        {
          at: at("w-once", "one"),
          left: "The name in one place",
          right: "Everything else points to it",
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
          at: at("a-contacts", "calls,"),
          left: "A list of calls",
          right: "Table with foreign keys",
          body: "A hundred calls with your sister",
          tone: "blue",
        },
        {
          at: at("a-contacts", "contacts."),
          left: "Your contacts",
          right: "Table with primary keys",
          body: "Her number, only once",
          tone: "violet",
        },
        {
          at: at("a-join", "join."),
          left: "The name in the list",
          right: "A join",
          body: "Looked up when you see it",
          tone: "green",
        },
      ]}
    />
  );
};

export const Flow = () => {
  const { at, end } = useCues();
  const [authors, remove] = [at("f-authors"), at("f-delete")];
  const chunks = at("f-papers", "chunks.");
  const between = at("f-authors", "between,");
  const last = end("f-delete");
  return (
    <>
      <Diagram
        width={STAGE.width}
        height={520}
        nodes={[
          {
            id: "papers",
            x: 0,
            y: 0,
            w: 420,
            h: 180,
            title: "papers",
            detail: "id, title, year",
            tone: "blue",
            at: 6,
            active: [[remove, last]],
          },
          {
            id: "chunks",
            x: 0,
            y: 320,
            w: 420,
            h: 180,
            title: "chunks",
            detail: "id, paper_id, text",
            tone: "green",
            at: chunks,
            active: [[at("f-delete", "chunks"), last]],
          },
          {
            id: "pairs",
            x: 630,
            y: 0,
            w: 420,
            h: 180,
            title: "paper_authors",
            detail: "paper_id, author_id",
            tone: "amber",
            at: between,
          },
          {
            id: "authors",
            x: 1260,
            y: 0,
            w: 420,
            h: 180,
            title: "authors",
            detail: "id, name",
            tone: "violet",
            at: authors,
          },
        ]}
        edges={[
          {
            from: "chunks",
            to: "papers",
            exit: "top",
            enter: "bottom",
            label: "",
            tone: "green",
            at: chunks + 20,
            flow: [chunks + 20, authors],
          },
          {
            from: "pairs",
            to: "papers",
            exit: "left",
            enter: "right",
            label: "paper_id",
            tone: "amber",
            at: between + 14,
            flow: [between + 14, remove],
          },
          {
            from: "pairs",
            to: "authors",
            label: "author_id",
            tone: "amber",
            at: between + 14,
            flow: [between + 14, remove],
          },
        ]}
      />
      <div style={{ position: "absolute", left: 560, top: 330 }}>
        <Phrases
          lines={[
            { at: at("f-delete", "chunks"), text: "Paper deleted: its chunks go, too", tone: "red" },
            { at: at("f-delete", "stays,"), text: "The author stays", tone: "green" },
          ]}
        />
      </div>
    </>
  );
};

export const Schema = () => {
  const { at } = useCues();
  const pairs = at("s-pairs");
  return (
    <>
      <Layer at={4} until={pairs}>
        <Demo
          filename="schema.sql"
          from={1}
          to={11}
          focus={[
            { lines: [3], at: at("s-papers", "UNIQUE:"), tone: "blue" },
            { lines: [4], at: at("s-papers", "CHECK:"), tone: "amber" },
            { lines: [9], at: at("s-chunks"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={pairs}>
        <Demo
          filename="schema.sql"
          from={13}
          to={22}
          focus={[
            { lines: [19, 20], at: at("s-pairs", "foreign"), tone: "blue" },
            { lines: [21], at: at("s-pairs", "together"), tone: "amber" },
          ]}
        />
      </Layer>
    </>
  );
};

export const Tables = () => {
  const { at } = useCues();
  const pairs = at("d-look", "pairs") - 24;
  return (
    <>
      <Layer at={4} until={pairs}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "tables", at: 8 }] }]} />
      </Layer>
      <Layer at={pairs}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "tables", step: 1, at: pairs + 4 }] }]} />
      </Layer>
    </>
  );
};

const parts = [
  { beat: "l-one", session: "one" },
  { beat: "l-many", session: "many" },
  { beat: "l-group", session: "count" },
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
  return (
    <Terminals
      panes={[
        {
          title: "Terminal",
          plays: [
            { session: "foreign", at: at("t-foreign", "chunk") - 10 },
            { session: "foreign", step: 1, at: at("t-foreign", "deleting") - 10 },
            { session: "cascade", at: at("t-cascade") - 6 },
            { session: "cascade", step: 1, at: at("t-cascade", "chunks") - 20 },
          ],
        },
      ]}
    />
  );
};

export const MistakeLeft = () => {
  const { at } = useCues();
  const fix = at("m1-error", "LEFT");
  return (
    <>
      <Layer at={4} until={fix}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "count", at: 8 }] }]} />
        <Reveal
          at={at("m1-code", "Where")}
          style={{ marginTop: 30, fontFamily: font.sans, fontSize: 42, color: color.red }}
        >
          RAG is missing
        </Reveal>
      </Layer>
      <Layer at={fix}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "left", at: fix + 4 }] }]} />
      </Layer>
    </>
  );
};

export const MistakeCross = () => {
  const { at } = useCues();
  return (
    <>
      <Terminals panes={[{ title: "Terminal", plays: [{ session: "cross", at: at("m2-code", "two") }] }]} />
      <Phrases
        lines={[
          { at: at("m2-code", "Four"), text: "4 papers × 5 authors = 20 rows", tone: "red" },
          {
            at: at("m2-error", "missing"),
            text: (
              <>
                Say what belongs together: <Mono>JOIN ... ON ...</Mono>
              </>
            ),
            tone: "green",
          },
        ]}
      />
    </>
  );
};

export const MistakeDouble = () => {
  const { at } = useCues();
  const fix = at("m3-error", "DISTINCT");
  return (
    <>
      <Layer at={4} until={fix}>
        <Terminals height={560} panes={[{ title: "Terminal", plays: [{ session: "double", at: 10 }] }]} />
        <Reveal
          at={at("m3-error", "two")}
          style={{ marginTop: 28, fontFamily: font.sans, fontSize: 42, color: color.red }}
        >
          2 authors × 3 chunks = 6
        </Reveal>
      </Layer>
      <Layer at={fix}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "double", step: 1, at: fix + 4 }] }]} />
      </Layer>
    </>
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-start", "How"), text: "Papers per author, the highest number first" },
        { at: at("e-second"), text: "Patrick Lewis is in the list, with 0" },
        {
          at: at("e-third"),
          text: (
            <>
              Only authors with at least two: <Mono>HAVING</Mono>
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
  const having = at("z-having");
  return (
    <>
      <Layer at={4} until={having}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "solution", at: 8 }] }]} />
      </Layer>
      <Layer at={having}>
        <Terminals
          panes={[{ title: "Terminal", plays: [{ session: "solution", step: 1, at: having + 6 }] }]}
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
        { at: at("sum-1", "fact"), text: "Every fact in one place. Foreign keys point to it" },
        { at: at("sum-2"), text: "One to many: a column. Many to many: a table" },
        {
          at: at("sum-3"),
          text: (
            <>
              <Mono>JOIN</Mono> needs a partner, <Mono>LEFT JOIN</Mono> doesn't
            </>
          ),
        },
        { at: at("sum-4"), text: "Two joins multiply" },
      ]}
      nextAt={at("sum-next", "Transactions")}
      next="Transactions and indexes"
    />
  );
};
