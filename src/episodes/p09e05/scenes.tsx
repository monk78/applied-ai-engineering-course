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
      <EpisodeTitle kicker="Phase 9, episode 5" title="Privacy, audit and compliance" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-hook", "letter."),
              left: "A letter about data protection",
              right: "Before all 80 people may use it",
              tone: "amber",
            },
            {
              at: at("i-questions", "save"),
              left: "Four questions",
              right: "What? Who has seen it? How long? Where?",
              tone: "blue",
            },
            {
              at: at("i-today", "database."),
              left: "Today",
              right: "We answer with our database",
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
          at: at("c-personal", "Personal"),
          name: "Personal data",
          example: "Tom asked about bad sleep",
          meaning: "Says something about a certain person",
          tone: "blue",
        },
        {
          at: at("c-audit", "audit"),
          name: "Audit log",
          example: "who, what, when",
          meaning: "Evidence that nobody may change",
          tone: "amber",
        },
        {
          at: at("c-retention", "retention"),
          name: "Data retention",
          example: "30 days, then deleted",
          meaning: "How long do we keep it?",
          tone: "green",
        },
        {
          at: at("c-residency", "residency"),
          name: "Data residency",
          example: "which country? which company?",
          meaning: "Where is it stored?",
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
      split={620}
      rows={[
        { at: at("w-steal", "stolen."), left: "What you have", right: "Can be stolen", tone: "red" },
        { at: at("w-steal", "deleted"), left: "What you've deleted", right: "Can't", tone: "green" },
        {
          at: at("w-people", "boss"),
          left: "If the boss can read it",
          right: "No honest question, ever again",
          tone: "amber",
        },
        {
          at: at("w-law", "law."),
          left: "Often, it's the law",
          right: "The customer's experts decide the rules",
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
          at: at("a-book", "visitors'"),
          left: "The visitors' book",
          right: "Who, and when. With a pen",
          tone: "blue",
        },
        { at: at("a-talk", "talked"), left: "What you talked about", right: "Isn't in it", tone: "violet" },
        {
          at: at("a-notes", "notes"),
          left: "Your own notes",
          right: "Away, when you don't need them anymore",
          tone: "green",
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
      height={560}
      nodes={[
        {
          id: "m",
          x: 0,
          y: 215,
          w: 420,
          h: 130,
          tone: "blue",
          at: at("d-ask", "Maria"),
          title: "Maria asks",
          detail: "“What raise does Lena get?”",
        },
        {
          id: "a",
          x: 620,
          y: 20,
          w: 440,
          h: 130,
          tone: "amber",
          at: at("d-audit", "audit"),
          title: "Audit log",
          detail: "person 1 read raises-2027",
        },
        {
          id: "q",
          x: 620,
          y: 410,
          w: 440,
          h: 130,
          tone: "green",
          at: at("d-questions", "table."),
          title: "Questions",
          detail: "deleted after 30 days",
        },
        {
          id: "p",
          x: 1240,
          y: 215,
          w: 440,
          h: 130,
          tone: "violet",
          at: at("d-people", "table"),
          title: "People",
          detail: "person 1 is Maria",
        },
      ]}
      edges={[
        { from: "m", to: "a", at: at("d-audit", "facts:"), tone: "amber" },
        { from: "m", to: "q", at: at("d-questions", "question"), tone: "green" },
      ]}
    />
  );
};

export const Code = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="setup.sql"
      from={1}
      to={17}
      focus={[
        { lines: [1, 2, 3], at: at("k-people", "people,"), tone: "violet" },
        { lines: [4, 5], at: at("k-questions", "questions"), tone: "green" },
        { lines: [6], at: at("k-questions", "line"), tone: "green" },
        { lines: [8, 9, 10], at: at("k-audit", "audit"), tone: "amber" },
        { lines: [14], at: at("k-insert", "insert."), tone: "blue" },
        { lines: [16, 17], at: at("k-auditor", "second"), tone: "violet" },
      ]}
    />
  );
};

export const Lines = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="main.py"
      from={10}
      to={23}
      focus={[
        { lines: [11], at: at("l-first", "Search"), tone: "blue" },
        { lines: [12, 13, 14, 15, 16, 17], at: at("l-first", "audit"), tone: "amber" },
        { lines: [18], at: at("l-then", "answer."), tone: "green" },
        { lines: [16], at: at("l-model", "model"), tone: "violet" },
      ]}
    />
  );
};

export const TerminalWho = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={520}
      panes={[
        {
          title: "Terminal",
          plays: [
            { session: "ask", step: 0, at: at("t-ask") },
            { session: "ask", step: 1, at: at("t-who") },
            { session: "tamper", step: 0, at: at("t-delete", "try") },
          ],
        },
      ]}
    />
  );
};

export const TerminalClean = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("r-run") - 8}>
        <Demo
          filename="cleanup.py"
          from={5}
          to={11}
          focus={[
            { lines: [5], at: at("r-code", "thirty"), tone: "green" },
            { lines: [8, 9], at: at("r-code", "deletes"), tone: "green" },
            { lines: [10], at: at("r-code", "writes"), tone: "amber" },
          ]}
        />
      </Layer>
      <Layer at={at("r-run") - 8}>
        <Terminals
          height={400}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "clean", step: 0, at: at("r-run") - 8 },
                { session: "clean", step: 1, at: at("r-run", "second") },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const TerminalPerson = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={560}
      panes={[
        {
          title: "Terminal",
          plays: [
            { session: "person", step: 0, at: at("p-export") },
            { session: "person", step: 1, at: at("p-forget") },
            { session: "person", step: 2, at: at("p-stays") },
          ],
        },
      ]}
    />
  );
};

export const Places = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("q-where", "database:"),
          left: "Our database",
          right: "On Halden's own server",
          tone: "green",
        },
        {
          at: at("q-where", "model:"),
          left: "The language model",
          right: "There, too: it's an open one",
          tone: "green",
        },
        {
          at: at("q-hidden", "logs."),
          left: "Logs, traces, backups",
          right: "Easy to forget",
          tone: "amber",
        },
        {
          at: at("q-hidden", "service"),
          left: "Every service that we call",
          right: "Also there",
          tone: "red",
        },
      ]}
    />
  );
};

export const MistakeLogs = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-logs", "logs,"),
          left: "print(question)",
          right: "The question lives on in the logs",
          tone: "red",
        },
        {
          at: at("m-logs", "don't"),
          left: "No personal data in logs",
          right: "Then you don't have to look for it",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeBackup = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-backup", "Tom."),
          left: "The backup from last month",
          right: "Still knows Tom",
          tone: "red",
        },
        {
          at: at("m-backup", "end"),
          left: "An end date for backups",
          right: "Restored one? Delete again",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakePaper = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-paper", "March."),
          left: "The program stopped in March",
          right: "Worse than having no rule",
          tone: "red",
        },
        { at: at("m-paper", "warn"), left: "A warning", right: "If it doesn't run", tone: "green" },
      ]}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-task", "report:"), text: "A report: who asks how many questions?" },
        { at: at("e-task", "line"), text: "One single line of SQL" },
        { at: at("e-task", "build"), text: "Would you build it?" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("o-why", "why."),
          left: "First: why?",
          right: "“Is it worth its money?” Nobody needs names",
          tone: "blue",
        },
        {
          at: at("o-instead", "people"),
          left: "Instead",
          right: "How many people, how many questions",
          tone: "green",
        },
        {
          at: at("o-expert", "names,"),
          left: "Still with names?",
          right: "Ask the experts, and the people",
          tone: "amber",
        },
      ]}
    />
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("z-one", "little,"), text: "Save little, and delete it on time" },
        { at: at("z-two", "audit"), text: "An audit log: who did what, and nobody can change it" },
        { at: at("z-three", "place"), text: "Know every place, also the logs and the backups" },
      ]}
      next="Governance and rollout"
      nextAt={at("z-next")}
    />
  );
};
