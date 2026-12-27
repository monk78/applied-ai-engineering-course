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
      <EpisodeTitle kicker="Phase 10, episode 3" title="Ingestion and search" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-hook", "papers"),
              left: "The papers move in",
              right: "And we search them",
              tone: "blue",
            },
            {
              at: at("i-parts", "parts"),
              left: "All the parts",
              right: "You've already built them",
              tone: "green",
            },
            {
              at: at("i-trap", "trap"),
              left: "A trap",
              right: "No error. The search just finds less",
              tone: "red",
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
          at: at("c-ingestion", "PDF"),
          name: "Ingestion",
          example: "PDF → chunks → vectors",
          meaning: "You know it",
          tone: "blue",
        },
        {
          at: at("c-hybrid", "meaning"),
          name: "Hybrid search",
          example: "meaning + words",
          meaning: "You know it, too",
          tone: "violet",
        },
        {
          at: at("c-iterative", "looks"),
          name: "Iterative scan",
          example: "not enough? go back",
          meaning: "New",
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
          at: at("w-after", "first,"),
          left: "Search first, filter later",
          right: "One forgotten line",
          tone: "red",
        },
        {
          at: at("w-inside", "never"),
          left: "The lock is in the database",
          right: "The search never gets them",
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
      split={620}
      rows={[
        {
          at: at("a-books", "ten", 2),
          left: "Ten books",
          right: "The guard takes away seven",
          tone: "amber",
        },
        { at: at("a-back", "shrug"), left: "Three are left", right: "“Sorry, that's all”?", tone: "red" },
        { at: at("a-back", "back"), left: "Back to the shelf", right: "Until you have ten", tone: "green" },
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
          id: "f",
          x: 0,
          y: 40,
          w: 400,
          h: 130,
          tone: "neutral",
          at: at("d-file", "PDF"),
          title: "PDF",
          detail: "papers/sleep-lab/nap.pdf",
        },
        {
          id: "j",
          x: 640,
          y: 40,
          w: 400,
          h: 130,
          tone: "violet",
          at: at("d-job", "job."),
          title: "jobs",
          detail: "sleep-lab, nap",
        },
        {
          id: "w",
          x: 1280,
          y: 40,
          w: 400,
          h: 130,
          tone: "blue",
          at: at("d-worker", "worker"),
          title: "Worker",
          detail: "text, chunks, vectors",
        },
        {
          id: "p",
          x: 1280,
          y: 400,
          w: 400,
          h: 130,
          tone: "green",
          at: at("d-save", "saves"),
          title: "PostgreSQL",
          detail: "papers with their team",
        },
        {
          id: "l",
          x: 640,
          y: 400,
          w: 400,
          h: 130,
          tone: "amber",
          at: at("d-save", "lock"),
          title: "The lock",
          detail: "only my teams",
        },
        {
          id: "q",
          x: 0,
          y: 400,
          w: 400,
          h: 130,
          tone: "blue",
          at: at("d-search", "Jonas,"),
          title: "Jonas",
          detail: "hybrid search",
        },
      ]}
      edges={[
        { from: "f", to: "j", at: at("d-job", "job."), tone: "violet" },
        { from: "j", to: "w", at: at("d-worker", "takes"), tone: "blue" },
        { from: "w", to: "p", at: at("d-save", "saves"), tone: "green", exit: "bottom", enter: "top" },
        { from: "q", to: "l", at: at("d-search", "search"), tone: "blue" },
        { from: "l", to: "p", at: at("d-search", "same"), tone: "amber" },
      ]}
    />
  );
};

export const Code = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("k-worker") - 8}>
        <Demo
          filename="assistant/ingest.py"
          from={27}
          to={29}
          focus={[
            { lines: [28], at: at("k-replace", "old"), tone: "red" },
            { lines: [29], at: at("k-replace", "new"), tone: "green" },
            { lines: [28, 29], at: at("k-together", "one"), tone: "violet" },
          ]}
        />
      </Layer>
      <Layer at={at("k-worker") - 8}>
        <Demo
          filename="assistant/worker.py"
          from={36}
          to={43}
          focus={[
            { lines: [41], at: at("k-worker", "person"), tone: "amber" },
            { lines: [41, 42], at: at("k-small", "never"), tone: "green" },
          ]}
        />
      </Layer>
    </>
  );
};

export const Lines = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("l-hybrid") - 8}>
        <Demo
          filename="assistant/search.py"
          from={8}
          to={13}
          focus={[
            { lines: [12], at: at("l-meaning", "sorts"), tone: "blue" },
            { lines: [11], at: at("l-scan", "line"), tone: "amber" },
          ]}
        />
      </Layer>
      <Layer at={at("l-hybrid") - 8}>
        <Demo
          filename="assistant/search.py"
          from={28}
          to={38}
          focus={[
            { lines: [31, 32, 33], at: at("l-hybrid", "two"), tone: "violet" },
            { lines: [36], at: at("l-paper", "two"), tone: "green" },
          ]}
        />
      </Layer>
    </>
  );
};

export const TerminalIn = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={520}
      panes={[
        {
          title: "Terminal",
          plays: [
            { session: "ingest", step: 0, at: at("t-load") },
            { session: "ingest", step: 1, at: at("t-load", "worker.") },
          ],
        },
      ]}
    />
  );
};

export const TerminalAsk = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={480}
      panes={[
        {
          title: "Terminal",
          plays: [
            { session: "jonas", step: 0, at: at("q-nap") },
            { session: "jonas", step: 1, at: at("q-raise") },
            { session: "maria", step: 0, at: at("q-maria") },
          ],
        },
      ]}
    />
  );
};

export const Crowd = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("r-crowd", "moves")}>
        <Demo
          filename="compare.py"
          from={7}
          to={12}
          focus={[
            { lines: [8], at: at("r-crowd", "trap."), tone: "amber" },
            { lines: [10], at: at("r-off", "five"), tone: "blue" },
          ]}
        />
      </Layer>
      <Layer at={at("r-crowd", "moves")} until={at("r-silent")}>
        <Terminals
          height={270}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "crowd", step: 0, at: at("r-crowd", "moves") },
                { session: "crowd", step: 1, at: at("r-off") },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={at("r-silent")}>
        <Phrases
          lines={[{ at: at("r-silent", "error,"), text: "No error, only a worse answer", tone: "red" }]}
        />
      </Layer>
    </>
  );
};

export const MistakeLate = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        { at: at("m-late", "then"), left: "Filter in Python", right: "Too few results", tone: "red" },
        {
          at: at("m-late", "forbidden"),
          left: "The forbidden text",
          right: "Was already in your program",
          tone: "red",
        },
      ]}
    />
  );
};

export const MistakeOne = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-one", "ten"),
          left: "My account, ten papers",
          right: "Everything looks fine",
          tone: "red",
        },
        {
          at: at("m-one", "lot"),
          left: "A lot of data",
          right: "And a person with few permissions",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeTell = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-tell", "two"),
          left: "“2 more results, but not for you”",
          right: "Now Jonas knows",
          tone: "red",
        },
        {
          at: at("m-tell", "sometimes,"),
          left: "That it exists",
          right: "Can already be the secret",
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
        { at: at("e-task", "removes"), text: "A program that removes a paper" },
        { at: at("e-task", "person,"), text: "A person, and the name of the paper" },
        { at: at("e-task", "Jonas"), text: "What does it say to Jonas?" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("o-jonas") - 8}>
        <Demo
          filename="solution/remove.py"
          from={9}
          to={12}
          focus={[
            { lines: [11], at: at("o-code", "delete"), tone: "red" },
            { lines: [12], at: at("o-code", "rows"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={at("o-jonas") - 8}>
        <Terminals
          height={400}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "solution", step: 0, at: at("o-jonas") - 8 },
                { session: "solution", step: 1, at: at("o-maria") },
                { session: "solution", step: 2, at: at("o-maria", "next") },
              ],
            },
          ]}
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
        { at: at("z-one", "team"), text: "The team comes with the file, the lock does the rest" },
        { at: at("z-two", "only"), text: "The worker: only the permissions for its paper" },
        { at: at("z-three", "iterative"), text: "Index and filter: use an iterative scan" },
      ]}
      next="The research agent"
      nextAt={at("z-next")}
    />
  );
};
