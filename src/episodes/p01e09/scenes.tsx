import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  CodeBlock,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
  InfoCard,
  Mistake,
  Mono,
  part,
  Recap,
  Reveal,
  SolutionRun,
  Terminal as TerminalWindow,
  useSessionSteps,
  Walkthrough,
} from "../../components";
import { ramp, useCues } from "../../lib/scene";
import { color, font, STAGE, toneColor, type Tone } from "../../theme/tokens";

const W = STAGE.width;
const H = STAGE.height;
const MODELS = "src/research_assistant/models.py";

export const Intro = () => {
  const { at } = useCues();
  const swap = at("intro-goal", "proper");
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 1, episode 9" title="Classes and dataclasses" />
      <Reveal
        at={at("intro-one", "dictionary")}
        until={swap - 8}
        style={{ position: "absolute", left: 120, top: 470, width: W }}
      >
        <CodeBlock
          code={'{"title": "Adam", "pages": 15}\n{"title": "BERT", "page": 16}'}
          fontSize={42}
          focus={[
            { lines: [], at: 0 },
            { lines: [2], at: at("intro-one", "page"), tone: "red" },
          ]}
        />
      </Reveal>
      <Reveal at={swap} style={{ position: "absolute", left: 120, top: 470, width: W }}>
        <CodeBlock code={'Paper("Adam", 15)\nPaper("BERT", 16)'} fontSize={42} />
      </Reveal>
    </AbsoluteFill>
  );
};

export const Concept = () => {
  const { at } = useCues();
  const card = { height: 194 };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <InfoCard
        at={at("c-class")}
        name="Class"
        example="class Paper:"
        meaning="Describes a kind of thing"
        tone="blue"
        style={card}
      />
      <InfoCard
        at={at("c-object")}
        name="Object"
        example='adam = Paper("Adam", 15)'
        meaning="One concrete thing of that kind"
        tone="violet"
        style={card}
      />
      <InfoCard
        at={at("c-method")}
        name="Method"
        example="adam.reading_time()"
        meaning="A function that works with one object's data"
        tone="green"
        style={card}
      />
    </div>
  );
};

export const Why = () => {
  const { at, file } = useCues();
  const swap = at("w-class");
  return (
    <>
      <Reveal at={8} until={swap - 8} style={{ position: "absolute", left: 0, right: 0 }}>
        <CodeBlock
          code={
            'papers = [\n    {"title": "Adam", "pages": 15},\n    {"title": "BERT", "page": 16},\n]\n\nfor paper in papers:\n    print(paper["pages"] * 2)'
          }
          fontSize={38}
          focus={[
            { lines: [], at: 0 },
            { lines: [3], at: at("w-typo", "second"), tone: "amber" },
            { lines: [7], at: at("w-typo", "later"), tone: "red" },
          ]}
        />
      </Reveal>
      <Reveal at={swap} style={{ position: "absolute", left: 0, right: 0 }}>
        <CodeBlock
          code={part(file(MODELS), 10, 13) + "\n\n" + part(file(MODELS), 16, 18)}
          filename="The shape of a paper, in one place"
          fontSize={38}
          focus={[
            { lines: [], at: 0 },
            { lines: [3, 4], at: at("w-class", "create") },
            { lines: [6, 7, 8], at: at("w-class", "functions"), tone: "green" },
          ]}
        />
      </Reveal>
    </>
  );
};

const FormCard = ({
  at,
  name,
  title,
  pages,
  tone,
  width,
  back,
}: {
  at: number;
  name: string;
  title?: string;
  pages?: string;
  tone: Tone;
  width: number;
  back?: number;
}) => {
  const frame = useCurrentFrame();
  const row = (label: string, value?: string) => (
    <div
      style={{ marginTop: 24, display: "flex", alignItems: "baseline", fontFamily: font.sans, fontSize: 32 }}
    >
      <span style={{ width: 110, color: color.textSoft }}>{label}</span>
      <span
        style={{
          flex: 1,
          height: 46,
          borderBottom: `2px solid ${color.line}`,
          fontFamily: font.mono,
          fontSize: 34,
          color: color.text,
        }}
      >
        {value}
      </span>
    </div>
  );
  return (
    <Reveal at={at} style={{ width }}>
      <div
        style={{
          padding: "32px 36px 40px",
          borderRadius: 14,
          border: `2px solid ${toneColor[tone]}`,
          background: color.panel,
        }}
      >
        <div style={{ fontFamily: font.sans, fontSize: 36, fontWeight: 600, color: toneColor[tone] }}>
          {name}
        </div>
        {row("title", title)}
        {row("pages", pages)}
        {back !== undefined && (
          <div
            style={{
              marginTop: 34,
              fontFamily: font.sans,
              fontSize: 28,
              lineHeight: 1.45,
              color: color.green,
              opacity: ramp(frame, back),
            }}
          >
            On the back: reading time is pages, times two
          </div>
        )}
      </div>
    </Reveal>
  );
};

export const Analogy = () => {
  const { at } = useCues();
  const back = at("a-method", "instructions");
  return (
    <>
      <div style={{ display: "flex", gap: 40, paddingTop: 20 }}>
        <FormCard
          at={at("a-form", "form")}
          name="The blank form: class"
          tone="blue"
          width={533}
          back={back}
        />
        <FormCard
          at={at("a-filled", "fill")}
          name="A copy: object"
          title="Adam"
          pages="15"
          tone="violet"
          width={533}
          back={back}
        />
        <FormCard
          at={at("a-filled", "Each")}
          name="Another copy: object"
          title="BERT"
          pages="16"
          tone="violet"
          width={533}
          back={back}
        />
      </div>
      <Reveal
        at={at("a-limit", "object")}
        style={{ marginTop: 60, fontFamily: font.sans, fontSize: 40, color: color.text }}
      >
        A form just lies there. An object can answer: <Mono tone="green">adam.reading_time()</Mono>
      </Reveal>
    </>
  );
};

export const Self = () => {
  const { at, end } = useCues();
  const pass = at("s-pass", "passes");
  return (
    <>
      <Diagram
        width={W}
        height={440}
        nodes={[
          {
            id: "adam",
            x: 0,
            y: 0,
            w: 480,
            h: 170,
            title: "adam",
            detail: "pages: 15",
            tone: "violet",
            at: at("s-call", "two"),
            active: [
              [at("s-call", "adam.reading_time"), pass],
              [at("s-values", "fifteen"), at("s-values", "sixteen")],
            ],
          },
          {
            id: "bert",
            x: 0,
            y: 250,
            w: 480,
            h: 170,
            title: "bert",
            detail: "pages: 16",
            tone: "amber",
            at: at("s-call", "two") + 10,
            active: [[at("s-values", "sixteen"), end("s-values")]],
          },
          {
            id: "method",
            x: 1080,
            y: 110,
            w: 600,
            h: 200,
            title: "reading_time(self)",
            detail: "return self.pages * 2",
            at: at("s-call", "method"),
            active: [[pass, end("s-pass")]],
          },
        ]}
        edges={[
          {
            from: "adam",
            to: "method",
            label: "self",
            tone: "violet",
            at: pass,
            flow: [pass, at("s-values", "sixteen")],
          },
          {
            from: "bert",
            to: "method",
            label: "self",
            tone: "amber",
            at: at("s-values", "sixteen"),
            flow: [at("s-values", "sixteen"), end("s-values")],
          },
        ]}
      />
      <div style={{ marginTop: 40, fontFamily: font.mono, fontSize: 40 }}>
        <Reveal at={at("s-call", "adam.reading_time")}>
          <span style={{ color: color.violet }}>adam</span>
          <span style={{ color: color.text }}>.reading_time()</span>
        </Reveal>
        <Reveal at={at("s-pass", "first")} style={{ marginTop: 22, color: color.textSoft }}>
          Paper.reading_time(<span style={{ color: color.violet }}>adam</span>)
        </Reveal>
      </div>
    </>
  );
};

export const Plain = () => {
  const { at, file } = useCues();
  const steps = useSessionSteps("plain", [
    { at: at("p-use") - 40 },
    { at: at("p-use", "create") },
    { at: at("p-use", "read") },
    { at: at("p-use", "ask") },
    { at: at("p-ugly", "look") },
    { at: at("p-ugly", "compare") },
  ]);
  return (
    <div style={{ display: "flex", gap: 30 }}>
      <CodeBlock
        code={file("plain.py")}
        filename="plain.py"
        fontSize={28}
        style={{ width: 790, height: 640 }}
        focus={[
          { lines: [], at: 0 },
          { lines: [2], at: at("p-init", "method") },
          { lines: [3, 4], at: at("p-init", "takes"), tone: "violet" },
          { lines: [], at: at("p-use") },
        ]}
      />
      <TerminalWindow height={586} fontSize={27} style={{ flex: 1 }} steps={steps} />
    </div>
  );
};

export const Dataclass = () => {
  const { at, file } = useCues();
  const steps = useSessionSteps("dataclass", [
    { at: at("d-fields", "Python") },
    { at: at("d-fields", "Python") + 40 },
    { at: at("d-better") },
    { at: at("d-better", "two") - 10 },
  ]);
  return (
    <>
      <CodeBlock
        code={part(file("paper.py"), 4)}
        fontSize={36}
        focus={[
          { lines: [], at: 0 },
          { lines: [1], at: at("d-at", "line"), tone: "violet" },
          { lines: [3, 4], at: at("d-fields") },
          { lines: [], at: at("d-better") },
        ]}
      />
      <TerminalWindow height={310} fontSize={27} style={{ marginTop: 26 }} steps={steps} />
    </>
  );
};

export const Models = () => {
  const { at, end, file } = useCues();
  return (
    <CodeBlock
      code={part(file(MODELS), 1, 14)}
      filename={MODELS}
      fontSize={25}
      style={{ height: H }}
      typing={[
        { from: 1, to: 9, at: at("m-chunk"), duration: end("m-chunk") - at("m-chunk") - 60 },
        { from: 10, to: 14, at: at("m-paper"), duration: at("m-paper", "Remember") - at("m-paper") + 20 },
      ]}
      focus={[
        { lines: [], at: 0 },
        { lines: [14], at: at("m-paper", "default"), tone: "violet" },
      ]}
    />
  );
};

export const Lines = () => (
  <Walkthrough
    filename={MODELS}
    from={14}
    fontSize={26}
    notes={[
      {
        beat: "l14",
        lines: [14],
        title: "Own list",
        body: "A new, empty list for every paper.",
        tone: "violet",
      },
      {
        beat: "l16",
        lines: [16],
        title: "A method",
        body: (
          <>
            <Mono>self</Mono> is this paper.
          </>
        ),
      },
      {
        beat: "l20",
        lines: [20],
        title: "It changes the object",
        body: "Cuts a text into pieces.",
        tone: "green",
      },
      { beat: "l25", lines: [25], title: "A new chunk", body: "Position 0, 1, 2 and so on.", tone: "green" },
    ]}
  />
);

export const Inheritance = () => {
  const { at, file, session } = useCues();
  return (
    <>
      <CodeBlock
        code={part(file("survey.py"), 4)}
        firstLine={4}
        filename="survey.py"
        fontSize={27}
        focus={[
          { lines: [], at: 0 },
          { lines: [1], at: at("i-is", "survey") },
          { lines: [2, 3], at: at("i-is", "replaces"), tone: "violet" },
          { lines: [3], at: at("i-super"), tone: "violet" },
          { lines: [6, 7], at: at("i-super", "loop"), tone: "green" },
          { lines: [], at: at("i-care") },
        ]}
      />
      <div style={{ marginTop: 22, display: "flex", gap: 30 }}>
        <TerminalWindow
          height={170}
          fontSize={27}
          style={{ width: 800 }}
          steps={[{ run: session("survey")[0]!, typeAt: at("i-super", "add") }]}
        />
        <div style={{ flex: 1, fontFamily: font.sans, fontSize: 34, color: color.text, paddingTop: 20 }}>
          <Reveal at={at("i-care", "Yes")}>
            A survey <span style={{ color: color.violet }}>is</span> a paper: inheritance
          </Reveal>
          <Reveal at={at("i-care", "has")} style={{ marginTop: 26 }}>
            A paper <span style={{ color: color.green }}>has</span> an author: a field
          </Reveal>
        </div>
      </div>
    </>
  );
};

export const Terminal = () => {
  const { at, file, session } = useCues();
  return (
    <>
      <CodeBlock code={file("read_paper.py")} filename="read_paper.py" fontSize={24} />
      <TerminalWindow
        height={204}
        fontSize={25}
        style={{ marginTop: 22 }}
        steps={[{ run: session("run")[0]!, typeAt: at("t-run", "create"), outputAt: at("t-out") }]}
      />
    </>
  );
};

export const MistakeSelf = () => {
  const { at } = useCues();
  return (
    <Mistake
      file="no_self.py"
      from={4}
      to={7}
      bad={4}
      sessionName="no-self"
      codeAt={6}
      runAt={at("m1-error") - 60}
      fontSize={25}
      terminalFontSize={21}
      fix={{ at: at("m1-error", "Python"), code: "def reading_time(self):" }}
    />
  );
};

export const MistakeShared = () => {
  const { at } = useCues();
  return (
    <Mistake
      file="shared_tags.py"
      from={1}
      to={6}
      bad={2}
      sessionName="shared-tags"
      codeAt={6}
      runAt={at("m2-error") - 60}
      fix={{ at: at("m2-error", "dataclass"), code: "tags: list[str] = field(default_factory=list)" }}
    />
  );
};

export const MistakeTypo = () => {
  const { at } = useCues();
  return (
    <Mistake
      file="typo.py"
      from={1}
      to={5}
      bad={4}
      sessionName="typo"
      codeAt={6}
      runAt={at("m3-error") - 60}
      fix={{ at: at("m3-error", "slots"), label: "Make typos fail", code: "@dataclass(slots=True)" }}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        {
          at: at("e-start", "Write"),
          text: (
            <>
              A dataclass <Mono>Author</Mono> with a name and a list of papers
            </>
          ),
        },
        {
          at: at("e-second"),
          text: (
            <>
              A method <Mono>total_pages()</Mono>
            </>
          ),
        },
        { at: at("e-pause"), text: "One author, two papers, and the total" },
      ]}
      pauseAt={at("e-pause", "Pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  return (
    <SolutionRun
      filename="author.py"
      sessionName="solution"
      fontSize={20}
      codeWidth={1060}
      focus={[
        { lines: [9], at: at("z-code", "factory"), tone: "violet" },
        { lines: [11, 12], at: at("z-code", "method"), tone: "green" },
        { lines: [], at: at("z-run") - 60 },
        { lines: [15, 16, 17], at: at("z-run", "last") },
      ]}
      runAt={at("z-run") - 60}
      outputAt={at("z-run")}
    />
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("sum-1", "class"), text: "A class describes a kind of thing. An object is one of them" },
        {
          at: at("sum-2"),
          text: (
            <>
              <Mono>self</Mono> is the object before the dot
            </>
          ),
        },
        { at: at("sum-3"), text: "Mostly data? Make it a dataclass" },
        { at: at("sum-4"), text: "Prefer a field to inheritance" },
      ]}
      nextAt={at("sum-next")}
      next="Type hints and static checking"
    />
  );
};
