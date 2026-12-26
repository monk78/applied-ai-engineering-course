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
      <EpisodeTitle kicker="Phase 4, episode 3" title="Prompting as engineering" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            { at: at("i-hook", "first"), left: "Prompt, version 1", right: "2 of 9 checks", tone: "red" },
            { at: at("i-hook", "second"), left: "Prompt, version 2", right: "9 of 9 checks", tone: "green" },
            {
              at: at("i-plan"),
              left: "Prompts like code",
              right: "Specific, tested, with versions",
              tone: "blue",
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
          at: at("c-prompt"),
          name: "Prompt",
          example: "what, for whom, which form",
          meaning: "The text that you send",
          tone: "blue",
        },
        {
          at: at("c-template", "template"),
          name: "Template",
          example: "Summarise: $text",
          meaning: "A prompt with a gap",
          tone: "violet",
        },
        {
          at: at("c-few"),
          name: "Few-shot",
          example: "question, perfect answer",
          meaning: "Show it with examples",
          tone: "amber",
        },
        {
          at: at("c-check", "check"),
          name: "Check",
          example: "len(words) <= 40",
          meaning: "A small test for an answer",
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
      split={560}
      rows={[
        { at: at("w-one", "one"), left: "One answer looks good", right: "That's a feeling", tone: "red" },
        {
          at: at("w-many", "thousands"),
          left: "Thousands of papers",
          right: "What helps one can hurt the next",
          tone: "amber",
        },
        {
          at: at("w-check"),
          left: "Checks on several papers",
          right: "Now better is a number",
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
          at: at("a-short", "summarize"),
          left: '"Summarize this"',
          right: "A vague prompt",
          body: "Two pages, for one slide",
          tone: "red",
        },
        { at: at("a-brief", "who"), left: "Who, how long, what", right: "A specific prompt", tone: "blue" },
        {
          at: at("a-example", "show"),
          left: "Two summaries you liked",
          right: "Few-shot examples",
          tone: "green",
        },
      ]}
    />
  );
};

export const Architecture = () => {
  const { at } = useCues();
  const [render, model, check, score] = [at("r-render"), at("r-model"), at("r-check"), at("r-score")];
  const change = at("r-score", "change");
  const node = { w: 400, h: 180, y: 20 } as const;
  const low = { ...node, y: 400 } as const;
  return (
    <Diagram
      width={STAGE.width}
      height={620}
      nodes={[
        {
          ...node,
          id: "template",
          x: 0,
          title: "Template",
          detail: "summary.v2.txt",
          icon: "file",
          tone: "blue",
          at: at("r-template", "file,"),
        },
        {
          ...node,
          id: "prompt",
          x: 640,
          title: "Prompt",
          detail: "rules + one paper",
          tone: "violet",
          at: render,
        },
        {
          ...node,
          id: "model",
          x: 1280,
          title: "Model",
          detail: "writes a summary",
          icon: "chip",
          tone: "amber",
          at: model,
          active: [[model + 8, check]],
        },
        {
          ...low,
          id: "checks",
          x: 1280,
          title: "Checks",
          detail: "short? two sentences?",
          icon: "check",
          tone: "green",
          at: check,
        },
        { ...low, id: "score", x: 640, title: "Score", detail: "9 of 9", tone: "green", at: score },
      ]}
      edges={[
        { from: "template", to: "prompt", at: render + 6, label: "fill the gap", flow: [render + 10, model] },
        { from: "prompt", to: "model", at: model + 4, flow: [model + 6, check] },
        {
          from: "model",
          to: "checks",
          exit: "bottom",
          enter: "top",
          at: check + 4,
          tone: "amber",
          flow: [check + 8, score],
        },
        {
          from: "checks",
          to: "score",
          exit: "left",
          enter: "right",
          at: score + 6,
          tone: "green",
          flow: [score + 10, change],
        },
        {
          from: "score",
          to: "template",
          exit: "left",
          enter: "bottom",
          at: change,
          label: "improve",
          flow: [change + 6, change + 120],
          dashed: true,
        },
      ]}
    />
  );
};

export const CodeV1 = () => {
  const { at } = useCues();
  const out = at("v-out");
  return (
    <>
      <Layer at={4} until={out}>
        <Demo
          filename="prompts/summary.v1.txt"
          focus={[{ lines: [1], at: at("v-vague", "Summarize"), tone: "red" }]}
        />
      </Layer>
      <Layer at={out}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "v1", at: out - 24 }] }]} />
      </Layer>
    </>
  );
};

export const CodeV2 = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="prompts/summary.v2.txt"
      focus={[
        { lines: [1], at: at("b-who"), tone: "blue" },
        { lines: [4], at: at("b-form"), tone: "violet" },
        { lines: [5], at: at("b-content"), tone: "violet" },
        { lines: [6], at: at("b-facts"), tone: "amber" },
        { lines: [8, 9, 10], at: at("b-tags"), tone: "green" },
      ]}
    />
  );
};

export const Lines = () => {
  const { at } = useCues();
  const [template, call] = [at("l-template"), at("l-call")];
  return (
    <>
      <Layer at={4} until={template}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "files", at: 10 }] }]} />
      </Layer>
      <Layer at={template} until={call}>
        <Demo
          filename="prompts.py"
          focus={[
            { lines: [2, 8], at: template + 8, tone: "blue" },
            { lines: [9], at: at("l-template", "substitute"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={call}>
        <Demo
          filename="summarize.py"
          from={9}
          to={16}
          focus={[
            { lines: [9], at: call + 8, tone: "blue" },
            { lines: [13], at: at("l-call", "Temperature"), tone: "amber" },
          ]}
        />
      </Layer>
    </>
  );
};

export const LinesCheck = () => {
  const { at } = useCues();
  const loop = at("k-loop");
  return (
    <>
      <Layer at={4} until={loop}>
        <Demo
          filename="check.py"
          from={7}
          to={13}
          focus={[
            { lines: [9, 10, 11, 12, 13], at: at("k-rules"), tone: "blue" },
            { lines: [10], at: at("k-count"), tone: "violet" },
            { lines: [11], at: at("k-count", "Count", 1), tone: "violet" },
            { lines: [7, 12], at: at("k-count", "praise."), tone: "amber" },
          ]}
        />
      </Layer>
      <Layer at={loop}>
        <Demo
          filename="check.py"
          from={15}
          focus={[
            { lines: [16, 17], at: loop + 6, tone: "blue" },
            { lines: [18, 19, 20], at: at("k-loop", "run"), tone: "violet" },
            { lines: [22], at: at("k-loop", "count"), tone: "green" },
          ]}
        />
      </Layer>
    </>
  );
};

export const Terminal = () => {
  const { at } = useCues();
  const [two, read] = [at("t-two"), at("t-read")];
  return (
    <>
      <Layer at={4} until={two}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "check-v1", at: 6 }] }]} />
      </Layer>
      <Layer at={two} until={read}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "check-v2", at: two + 2 }] }]} />
      </Layer>
      <Layer at={read}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "v2", at: read - 20 }] }]} />
      </Layer>
    </>
  );
};

export const FewShot = () => {
  const { at } = useCues();
  const [how, out] = [at("f-how"), at("f-out")];
  return (
    <>
      <Layer at={4} until={how}>
        <div style={{ paddingTop: 10 }}>
          <Phrases lines={[{ at: at("f-task", "Last"), text: "Our style: mullen-18-fast", tone: "blue" }]} />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 130 }}>
          <Terminals
            height={300}
            panes={[
              {
                title: "Terminal",
                at: at("f-plain") - 30,
                plays: [{ session: "plain", at: at("f-plain") - 24 }],
              },
            ]}
          />
        </div>
      </Layer>
      <Layer at={how} until={out}>
        <Demo
          filename="few_shot.py"
          from={8}
          to={18}
          focus={[
            { lines: [9, 10], at: how + 8, tone: "blue" },
            { lines: [16], at: at("f-how", "question"), tone: "violet" },
            { lines: [17], at: at("f-how", "answer"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={out}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "plain", at: -200 },
                { session: "examples", at: out - 24 },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const MistakeVague = () => {
  const { at } = useCues();
  return (
    <>
      <Terminals
        height={320}
        panes={[{ title: "Terminal", plays: [{ session: "vague", at: at("x-short", "But") - 20 }] }]}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 380 }}>
        <Phrases
          lines={[
            { at: at("x-rule"), text: "short, good, simple: a matter of opinion", tone: "red" },
            { at: at("x-rule", "Numbers,"), text: "at most 20 words, two sentences: a check", tone: "green" },
          ]}
        />
      </div>
    </>
  );
};

export const MistakeInjection = () => {
  const { at } = useCues();
  const one = at("y-one");
  return (
    <>
      <Layer at={4} until={one}>
        <Demo
          filename="injection.py"
          from={5}
          focus={[{ lines: [6], at: at("y-trick", "Somebody"), tone: "red" }]}
        />
      </Layer>
      <Layer at={one}>
        <Terminals
          height={400}
          panes={[{ title: "Terminal", plays: [{ session: "injection", at: one - 24 }] }]}
        />
        <div style={{ position: "absolute", left: 0, right: 0, top: 450 }}>
          <Phrases
            lines={[{ at: at("y-two", "tags"), text: "Tags help, but they're no guarantee", tone: "amber" }]}
          />
        </div>
      </Layer>
    </>
  );
};

export const MistakeEdit = () => {
  const { at } = useCues();
  return (
    <Rows
      split={560}
      rows={[
        {
          at: at("z-change", "Friday"),
          left: "Friday",
          right: "A quick change in production",
          tone: "amber",
        },
        { at: at("z-change", "Monday,"), left: "Monday", right: "All summaries look different", tone: "red" },
        { at: at("z-version"), left: "Like code", right: "Version, check, review", tone: "green" },
      ]}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-task", "Write"), text: "Version 3: describe the software in one sentence" },
        { at: at("e-rules"), text: "Start with its name, use at most 20 words" },
        { at: at("e-checks"), text: "Write the checks first, then try all three papers" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  const [out, fact] = [at("s-out"), at("s-fact")];
  return (
    <>
      <Layer at={4} until={out}>
        <Demo
          filename="prompts/summary.v3.txt"
          focus={[{ lines: [4, 5], at: at("s-prompt", "two"), tone: "blue" }]}
        />
      </Layer>
      <Layer at={out} until={fact}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "solution", at: out - 24 }] }]} />
      </Layer>
      <Layer at={fact}>
        <Terminals
          panes={[{ title: "Terminal", plays: [{ session: "solution", step: 1, at: at("s-fact", "send") }] }]}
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
        { at: at("u-one"), text: "Say who it's for, what's in it, and how long it is" },
        { at: at("u-two"), text: "Keep prompts in files, with a version" },
        { at: at("u-three"), text: "Test on several papers, and compare numbers" },
      ]}
      next="structured output"
      nextAt={at("u-next")}
    />
  );
};
