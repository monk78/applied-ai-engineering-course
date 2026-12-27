import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import {
  Cards,
  Demo,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
  Layer,
  Phrases,
  Recap,
  Reveal,
  Rows,
  Terminals,
} from "../../components";

import { ramp, useCues } from "../../lib/scene";
import { STAGE, toneColor, type Tone } from "../../theme/tokens";

/** A page of the paper, with a frame around the part that the narrator talks about. */
const Page = ({
  src,
  height,
  marks = [],
}: {
  src: string;
  height: number;
  marks?: { x: number; y: number; w: number; h: number; at: number; tone: Tone }[];
}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "relative", height, width: (height * 1240) / 1754 }}>
      <Img src={staticFile(src)} style={{ height: "100%", width: "100%", borderRadius: 6 }} />
      {marks.map((mark, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${mark.x * 100}%`,
            top: `${mark.y * 100}%`,
            width: `${mark.w * 100}%`,
            height: `${mark.h * 100}%`,
            border: `5px solid ${toneColor[mark.tone]}`,
            background: `${toneColor[mark.tone]}22`,
            borderRadius: 8,
            opacity: ramp(frame, mark.at, 14),
          }}
        />
      ))}
    </div>
  );
};

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 5, episode 3" title="Reading documents" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-short", "two"),
              left: "Until now",
              right: "Papers with two sentences",
              tone: "neutral",
            },
            {
              at: at("i-short", "real"),
              left: "Your users",
              right: "Real papers, as PDF files",
              tone: "amber",
            },
            {
              at: at("i-plan", "take"),
              left: "Today",
              right: "From a real PDF to clean text",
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
          at: at("c-pdf", "PDF"),
          name: "PDF",
          example: '"S" at x=95, y=170, size 14.3',
          meaning: "Drawing instructions, not a text file",
          tone: "amber",
        },
        {
          at: at("c-parse", "document"),
          name: "Document parsing",
          example: "title, headings, paragraphs",
          meaning: "Building the structure again",
          tone: "blue",
        },
        {
          at: at("c-meta"),
          name: "Metadata",
          example: "title, author, page 2",
          meaning: "Information about the document",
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
      split={600}
      rows={[
        {
          at: at("w-search", "search"),
          left: "The search",
          right: "Finds only what we've extracted",
          tone: "blue",
        },
        {
          at: at("w-model", "believes"),
          left: "The model",
          right: "Believes what we give it",
          tone: "amber",
        },
        { at: at("w-look", "always"), left: "You", right: "Always look at the text yourself", tone: "green" },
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
          at: at("a-cut", "cuts"),
          left: "A letter in small pieces",
          right: "A PDF",
          body: "Each piece knows its place, and nothing else",
          tone: "amber",
        },
        { at: at("a-hint", "Big"), left: "Big letters", right: "Probably a heading", tone: "green" },
        {
          at: at("a-hint", "very"),
          left: "Very small, at the bottom",
          right: "Probably a footnote",
          tone: "neutral",
        },
      ]}
    />
  );
};

export const Architecture = () => {
  const { at, end } = useCues();
  const [file, pieces, clean] = [at("r-file", "PDF"), at("r-pieces"), at("r-clean")];
  return (
    <Diagram
      width={STAGE.width}
      height={600}
      nodes={[
        { id: "pdf", x: 0, y: 220, w: 260, h: 140, title: "PDF", detail: "4 pages", tone: "amber", at: file },
        {
          id: "pieces",
          x: 380,
          y: 220,
          w: 300,
          h: 140,
          title: "Pieces",
          detail: "text + size",
          tone: "blue",
          at: pieces + 6,
          active: [[pieces + 10, end("r-pieces")]],
        },
        {
          id: "big",
          x: 820,
          y: 0,
          w: 330,
          h: 140,
          title: "Big",
          detail: "new section",
          tone: "green",
          at: at("r-sort", "Big"),
        },
        {
          id: "normal",
          x: 820,
          y: 220,
          w: 330,
          h: 140,
          title: "Normal",
          detail: "its text",
          tone: "green",
          at: at("r-sort", "Normal"),
        },
        {
          id: "small",
          x: 820,
          y: 440,
          w: 330,
          h: 140,
          title: "Small",
          detail: "thrown away",
          tone: "red",
          at: at("r-sort", "small"),
        },
        {
          id: "sections",
          x: 1330,
          y: 220,
          w: 350,
          h: 140,
          title: "Sections",
          detail: "title, page, clean text",
          tone: "violet",
          at: at("r-clean", "sections,"),
          active: [[at("r-clean", "sections,"), end("r-clean")]],
        },
      ]}
      edges={[
        { from: "pdf", to: "pieces", at: pieces + 8, flow: [pieces + 28, end("r-pieces")] },
        {
          from: "pieces",
          to: "big",
          at: at("r-sort", "Big") + 6,
          tone: "green",
          flow: [at("r-sort", "Big") + 26, end("r-sort")],
        },
        {
          from: "pieces",
          to: "normal",
          at: at("r-sort", "Normal") + 6,
          tone: "green",
          flow: [at("r-sort", "Normal") + 26, end("r-sort")],
        },
        { from: "pieces", to: "small", at: at("r-sort", "small") + 6, tone: "red", dashed: true },
        { from: "big", to: "sections", at: clean + 10, tone: "violet" },
        {
          from: "normal",
          to: "sections",
          at: clean + 14,
          tone: "violet",
          label: "repair",
          flow: [clean + 34, end("r-clean")],
        },
      ]}
    />
  );
};

export const CodeRaw = () => {
  const { at } = useCues();
  const [raw, hyphen] = [at("k-raw"), at("k-hyphen")];
  return (
    <>
      <Reveal at={at("k-paper")} style={{ position: "absolute", left: 0, top: 0 }}>
        <Page
          src="images/p05e03-page1.png"
          height={660}
          marks={[
            { x: 0.03, y: 0.175, w: 0.23, h: 0.36, at: at("k-raw", "editor,"), tone: "red" },
            { x: 0.03, y: 0.9, w: 0.94, h: 0.045, at: at("k-hyphen", "footer,"), tone: "amber" },
          ]}
        />
      </Reveal>
      <div style={{ position: "absolute", left: 510, top: 0, width: 1170 }}>
        <Layer at={raw} until={hyphen}>
          <Terminals panes={[{ title: "Terminal", plays: [{ session: "raw", at: raw - 20 }] }]} />
        </Layer>
        <Layer at={hyphen}>
          <Rows
            split={420}
            rowHeight={150}
            rows={[
              {
                at: at("k-hyphen", "split"),
                left: "Split words",
                right: "appear-",
                body: "ance",
                tone: "amber",
              },
              {
                at: at("k-hyphen", "footer,"),
                left: "Footer",
                right: "Waskom, M. L., (2021). seaborn: …",
                tone: "red",
              },
              { at: at("k-hyphen", "number."), left: "Page number", right: "1", tone: "red" },
            ]}
          />
        </Layer>
      </div>
    </>
  );
};

export const LinesSizes = () => {
  const { at } = useCues();
  const out = at("l-out");
  return (
    <>
      <Layer at={4} until={out}>
        <Demo
          filename="sizes.py"
          focus={[
            { lines: [4, 5, 6], at: at("l-visitor", "function"), tone: "blue" },
            { lines: [9], at: at("l-visitor", "visitor."), tone: "violet" },
          ]}
        />
      </Layer>
      <Layer at={out}>
        <Terminals
          height={360}
          panes={[{ title: "Terminal", plays: [{ session: "sizes", at: out - 40 }] }]}
        />
        <div style={{ position: "absolute", left: 0, right: 0, top: 410 }}>
          <Phrases
            lines={[
              { at: at("l-out", "ten."), text: "9 = margin, 10 = text, 14.3 = heading", tone: "green" },
              {
                at: at("l-idea", "other"),
                text: "Other documents, other numbers. Look first",
                tone: "amber",
              },
            ]}
          />
        </div>
      </Layer>
    </>
  );
};

export const LinesParse = () => {
  const { at } = useCues();
  const [loop, clean] = [at("m-loop"), at("m-hyphen")];
  return (
    <>
      <Layer at={4} until={loop}>
        <Demo
          filename="parse.py"
          from={8}
          to={12}
          focus={[{ lines: [10, 11, 12], at: at("m-section", "title,"), tone: "blue" }]}
        />
      </Layer>
      <Layer at={loop} until={clean}>
        <Demo
          filename="parse.py"
          from={15}
          to={25}
          focus={[
            { lines: [17], at: loop + 6, tone: "blue" },
            { lines: [20, 21], at: at("m-big"), tone: "green" },
            { lines: [22, 23], at: at("m-normal"), tone: "violet" },
          ]}
        />
      </Layer>
      <Layer at={clean}>
        <Demo
          filename="parse.py"
          from={32}
          to={34}
          focus={[
            { lines: [33], at: clean + 6, tone: "amber" },
            { lines: [34], at: at("m-space"), tone: "green" },
          ]}
        />
      </Layer>
    </>
  );
};

export const Terminal = () => {
  const { at } = useCues();
  return <Terminals panes={[{ title: "Terminal", plays: [{ session: "show", at: at("t-show") }] }]} />;
};

export const Upload = () => {
  const { at } = useCues();
  const out = at("f-out");
  return (
    <>
      <Layer at={4} until={out}>
        <Demo
          filename="main.py"
          from={10}
          to={20}
          focus={[
            { lines: [12, 13], at: at("f-size", "check"), tone: "amber" },
            { lines: [15], at: at("f-read"), tone: "blue" },
            { lines: [16, 17], at: at("f-read", "can't"), tone: "red" },
          ]}
        />
      </Layer>
      <Layer at={out}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "upload", at: out - 20 },
                { session: "refuse", step: 0, at: at("f-bad") },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const MistakeScan = () => {
  const { at } = useCues();
  return (
    <>
      <Reveal at={at("x-scan", "This")} style={{ position: "absolute", left: 0, top: 0 }}>
        <Page src="images/p05e03-scan.png" height={640} />
      </Reveal>
      <div style={{ position: "absolute", left: 510, top: 0, width: 1170 }}>
        <Terminals
          height={260}
          panes={[{ title: "Terminal", plays: [{ session: "scan", at: at("x-zero") - 40 }] }]}
        />
        <div style={{ position: "absolute", left: 0, top: 310 }}>
          <Phrases
            lines={[
              { at: at("x-zero", "no"), text: "No text, and no error", tone: "red" },
              { at: at("x-check", "OCR."), text: "OCR recognises letters in pictures", tone: "green" },
            ]}
          />
        </div>
      </div>
    </>
  );
};

export const MistakeHyphen = () => {
  const { at } = useCues();
  return (
    <Rows
      split={600}
      rows={[
        { at: at("y-long", "long-form"), left: "In the paper", right: "long-form data", tone: "green" },
        { at: at("y-glue", "longform."), left: "After our repair", right: "longform data", tone: "red" },
        { at: at("y-ok", "good"), left: "For our search", right: "Good enough, but know it", tone: "amber" },
      ]}
    />
  );
};

export const MistakeTrust = () => {
  const { at } = useCues();
  return (
    <Rows
      split={700}
      rows={[
        {
          at: at("z-meta", "title"),
          left: "Title in the metadata",
          right: "seaborn: statistical data …",
          tone: "green",
        },
        { at: at("z-meta", "this"), left: "Author in the metadata", right: "Missing", tone: "red" },
        {
          at: at("z-use", "first"),
          left: "So",
          right: "A first idea, and the user corrects it",
          tone: "blue",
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
        { at: at("e-do"), text: "Leave out References and Acknowledgements" },
        { at: at("e-do", "count"), text: "Count the words of each section" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  const out = at("s-out");
  return (
    <>
      <Layer at={4} until={out}>
        <Demo
          filename="solution.py"
          focus={[
            { lines: [3], at: at("s-code", "set"), tone: "amber" },
            { lines: [5, 6, 7], at: at("s-code", "loop."), tone: "blue" },
          ]}
        />
      </Layer>
      <Layer at={out}>
        <Terminals
          height={360}
          panes={[{ title: "Terminal", plays: [{ session: "solution", at: out - 40 }] }]}
        />
        <div style={{ position: "absolute", left: 0, right: 0, top: 410 }}>
          <Phrases
            lines={[{ at: at("s-problem", "one"), text: "One small question, 1,089 words?", tone: "red" }]}
          />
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
        { at: at("u-one"), text: "A PDF is a set of drawing instructions" },
        { at: at("u-two"), text: "The size of the letters is a good hint" },
        { at: at("u-three"), text: "Look at the text, check for scans, keep the page" },
      ]}
      next="chunking"
      nextAt={at("u-next", "chunking.")}
    />
  );
};
