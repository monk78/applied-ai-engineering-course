import { AbsoluteFill } from "remotion";
import {
  Cards,
  Demo,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
  Layer,
  Panel,
  Phrases,
  Recap,
  Mark,
  Rows,
  Terminals,
} from "../../components";
import { useCues } from "../../lib/scene";
import { color, font, STAGE } from "../../theme/tokens";

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 5, episode 4" title="Chunking" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            { at: at("i-long", "one"), left: "One section", right: "1,089 words", tone: "amber" },
            {
              at: at("i-small", "one"),
              left: "The answer",
              right: "One sentence in the middle",
              tone: "blue",
            },
            {
              at: at("i-plan", "cut"),
              left: "Today",
              right: "Cutting texts into good pieces",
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
          at: at("c-chunk", "chunk"),
          name: "Chunk",
          example: "about one paragraph",
          meaning: "A piece of a document, about one thing",
          tone: "blue",
        },
        {
          at: at("c-chunking", "chunking."),
          name: "Chunking",
          example: "1 paper → 21 chunks",
          meaning: "Cutting a text into such pieces",
          tone: "violet",
        },
        {
          at: at("c-overlap"),
          name: "Chunk overlap",
          example: "A B C | C D E",
          meaning: "The end of one is the start of the next",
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
      split={640}
      rows={[
        { at: at("w-vector", "One"), left: "One text", right: "One vector", tone: "blue" },
        {
          at: at("w-mix", "colours,"),
          left: "Colours + bars + themes",
          right: "A mixture, near to nothing",
          tone: "red",
        },
        {
          at: at("w-model", "fewer"),
          left: "Short pieces",
          right: "Fewer tokens, less distraction",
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
      split={640}
      rows={[
        { at: at("a-book", "chapter."), left: "The whole chapter", right: "Too much", tone: "red" },
        { at: at("a-line", "add"), left: "“Add the salt”", right: "Too little", tone: "red" },
        {
          at: at("a-recipe", "recipe."),
          left: "The recipe",
          right: "Complete, and about one thing",
          tone: "green",
        },
      ]}
    />
  );
};

export const Architecture = () => {
  const { at, end } = useCues();
  const [section, sentence, meta] = [at("r-section"), at("r-sentence"), at("r-meta")];
  return (
    <Diagram
      width={STAGE.width}
      height={600}
      nodes={[
        {
          id: "paper",
          x: 0,
          y: 220,
          w: 280,
          h: 140,
          title: "Paper",
          detail: "4 pages",
          tone: "amber",
          at: at("r-paper", "paper."),
        },
        {
          id: "summary",
          x: 460,
          y: 0,
          w: 380,
          h: 130,
          title: "Summary",
          detail: "173 words",
          tone: "blue",
          at: section + 10,
        },
        {
          id: "need",
          x: 460,
          y: 225,
          w: 380,
          h: 130,
          title: "Statement of need",
          detail: "226 words",
          tone: "blue",
          at: section + 18,
        },
        {
          id: "over",
          x: 460,
          y: 450,
          w: 380,
          h: 130,
          title: "Overview",
          detail: "1,089 words",
          tone: "blue",
          at: section + 26,
        },
        {
          id: "c1",
          x: 1060,
          y: 0,
          w: 620,
          h: 130,
          title: "2 chunks",
          detail: "Summary, page 1",
          tone: "green",
          at: sentence + 14,
          active: [[meta, end("r-meta")]],
        },
        {
          id: "c2",
          x: 1060,
          y: 225,
          w: 620,
          h: 130,
          title: "3 chunks",
          detail: "Statement of need, page 1",
          tone: "green",
          at: sentence + 20,
          active: [[meta, end("r-meta")]],
        },
        {
          id: "c3",
          x: 1060,
          y: 450,
          w: 620,
          h: 130,
          title: "14 chunks",
          detail: "Overview, page 2",
          tone: "green",
          at: sentence + 26,
          active: [[meta, end("r-meta")]],
        },
      ]}
      edges={[
        { from: "paper", to: "summary", at: section + 8 },
        { from: "paper", to: "need", at: section + 16, flow: [section + 36, end("r-section")] },
        { from: "paper", to: "over", at: section + 24 },
        { from: "summary", to: "c1", at: sentence + 12, tone: "green" },
        { from: "need", to: "c2", at: sentence + 18, tone: "green" },
        {
          from: "over",
          to: "c3",
          at: sentence + 24,
          tone: "green",
          flow: [sentence + 44, end("r-sentence")],
        },
      ]}
    />
  );
};

export const CodeNaive = () => {
  const { at } = useCues();
  const out = at("k-out");
  return (
    <>
      <Layer at={4} until={out}>
        <Demo filename="naive.py" focus={[{ lines: [6], at: at("k-code", "seven"), tone: "amber" }]} />
      </Layer>
      <Layer at={out}>
        <Terminals
          height={300}
          panes={[{ title: "Terminal", plays: [{ session: "naive", at: out - 40 }] }]}
        />
        <div style={{ position: "absolute", left: 0, right: 0, top: 350 }}>
          <Phrases
            lines={[
              {
                at: at("k-out", "sho."),
                text: "“… automatically computes and sho | ws error bars …”",
                tone: "red",
              },
              { at: at("k-bad", "exactly"), text: "The answer is broken in two", tone: "red" },
            ]}
          />
        </div>
      </Layer>
    </>
  );
};

export const LinesSplit = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="chunk.py"
      from={4}
      to={12}
      focus={[
        { lines: [7], at: at("l-sentences", "splits"), tone: "blue" },
        { lines: [11], at: at("l-collect"), tone: "violet" },
        { lines: [8, 9], at: at("l-full"), tone: "amber" },
        { lines: [10], at: at("l-overlap"), tone: "green" },
        { lines: [12], at: at("l-rest"), tone: "blue" },
        { lines: [4], at: at("l-size"), tone: "amber" },
      ]}
    />
  );
};

export const LinesLoad = () => {
  const { at } = useCues();
  const load = at("m-load");
  return (
    <>
      <Layer at={4} until={load}>
        <Demo
          filename="paper.py"
          from={9}
          to={13}
          focus={[{ lines: [11, 12, 13], at: at("m-class", "section,"), tone: "blue" }]}
        />
      </Layer>
      <Layer at={load}>
        <Demo
          filename="paper.py"
          from={16}
          to={22}
          focus={[
            { lines: [19], at: load + 4, tone: "blue" },
            { lines: [20], at: at("m-load", "skip"), tone: "amber" },
            { lines: [21], at: at("m-load", "split"), tone: "green" },
          ]}
        />
      </Layer>
    </>
  );
};

export const TerminalShow = () => {
  const { at } = useCues();
  const overlap = at("t-overlap");
  return (
    <>
      <Layer at={4} until={overlap}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "show", at: at("t-run") }] }]} />
      </Layer>
      <Layer at={overlap}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "overlap", at: overlap - 40 }] }]} />
      </Layer>
    </>
  );
};

export const TerminalSearch = () => {
  const { at } = useCues();
  return (
    <>
      <Terminals
        height={430}
        panes={[
          {
            title: "Terminal",
            plays: [
              { session: "whole", at: at("s-whole", "First") - 20 },
              { session: "small", at: at("s-small") - 20 },
            ],
          },
        ]}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 470 }}>
        <Phrases lines={[{ at: at("s-same", "only"), text: "Only the cut is different", tone: "green" }]} />
      </div>
    </>
  );
};

export const MistakeSmall = () => {
  const { at } = useCues();
  return (
    <>
      <Panel
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: STAGE.width,
          padding: "36px 44px",
          fontFamily: font.sans,
          color: color.text,
          fontSize: 36,
          lineHeight: 1.6,
        }}
      >
        <Mark at={at("x-this")} tone="amber">
          This behavior
        </Mark>{" "}
        can be further configured or even overridden by setting additional parameters of each plotting
        function.
      </Panel>
      <div style={{ position: "absolute", left: 0, right: 0, top: 260 }}>
        <Phrases
          lines={[
            { at: at("x-this", "Which"), text: "Which behavior?", tone: "red" },
            { at: at("x-this", "Without"), text: "Too small means: the context is gone", tone: "amber" },
          ]}
        />
      </div>
    </>
  );
};

export const MistakeSize = () => {
  const { at } = useCues();
  return (
    <Rows
      split={600}
      rows={[
        { at: at("y-magic", "five"), left: "“500 is the right size”", right: "For whom?", tone: "red" },
        {
          at: at("y-depends", "contract"),
          left: "Contract, chat, paper",
          right: "Every text is different",
          tone: "amber",
        },
        {
          at: at("y-depends", "try"),
          left: "Two or three sizes",
          right: "Try them with real questions",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeTable = () => {
  const { at } = useCues();
  return (
    <Rows
      split={600}
      rows={[
        { at: at("z-table", "table"), left: "A table", right: "Has no sentences", tone: "amber" },
        { at: at("z-table", "program"), left: "Program code", right: "Neither", tone: "amber" },
        { at: at("z-whole", "keep"), left: "So", right: "Keep them in one piece", tone: "green" },
      ]}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  const task = at("e-idea");
  return (
    <>
      <Layer at={4} until={task}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "why", at: at("e-ask") }] }]} />
      </Layer>
      <Layer at={task}>
        <ExerciseTasks
          tasks={[
            { at: at("e-do"), text: "Put the title of the section in front of the text" },
            { at: at("e-do", "before"), text: "Embed it, and ask the same question again" },
          ]}
          pauseAt={at("e-pause")}
        />
      </Layer>
    </>
  );
};

export const Solution = () => {
  const { at } = useCues();
  const out = at("o-out");
  return (
    <>
      <Layer at={4} until={out}>
        <Demo
          filename="solution.py"
          from={7}
          to={10}
          focus={[{ lines: [9], at: at("o-code", "section,"), tone: "green" }]}
        />
      </Layer>
      <Layer at={out}>
        <Terminals
          height={430}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "why", at: out - 100 },
                { session: "solution", at: out },
              ],
            },
          ]}
        />
        <div style={{ position: "absolute", left: 0, right: 0, top: 470 }}>
          <Phrases lines={[{ at: at("o-out", "0.68."), text: "0.63 → 0.68", tone: "green" }]} />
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
        { at: at("u-one"), text: "Complete, and about one thing" },
        { at: at("u-two"), text: "First at headings, then between sentences, with overlap" },
        { at: at("u-three"), text: "Every chunk remembers where it comes from" },
      ]}
      next="RAG"
      nextAt={at("u-next", "RAG.")}
    />
  );
};
