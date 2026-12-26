import { AbsoluteFill } from "remotion";
import {
  type Play,
  Cards,
  Demo,
  Diagram,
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

const APP = "src/research_assistant/";

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 3, episode 9" title="Authentication and authorisation" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            { at: at("i-hook", "everyone"), left: "Today", right: "Everyone reads everything", tone: "red" },
            { at: at("i-plan", "sign"), left: "Sign in", right: "Who are you?", tone: "blue" },
            {
              at: at("i-plan", "private"),
              left: "A private library",
              right: "What may you do?",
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
          at: at("c-authn"),
          name: "Authentication",
          example: "email and password",
          meaning: "Who are you?",
          tone: "blue",
        },
        {
          at: at("c-authz"),
          name: "Authorisation",
          example: "owner_id == user.id",
          meaning: "What may you do?",
          tone: "violet",
        },
        {
          at: at("c-hash"),
          name: "Password hash",
          example: "$argon2id$v=19$...",
          meaning: "A fingerprint. No way back",
          tone: "amber",
        },
        {
          at: at("c-token"),
          name: "Access token",
          example: "Authorization: Bearer ...",
          meaning: "A ticket for every request",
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
          at: at("w-stolen", "passwords"),
          left: "Passwords in the database",
          right: "The thief has them all",
          tone: "red",
        },
        { at: at("w-hash"), left: "Hashes in the database", right: "Only fingerprints", tone: "amber" },
        { at: at("w-slow", "slow,"), left: "Slow hashes", right: "Guessing takes too long", tone: "green" },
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
          at: at("a-gate", "gate,"),
          left: "ID card at the gate",
          right: "Signing in",
          body: "Slow, and only once",
          tone: "blue",
        },
        {
          at: at("a-band", "wristband."),
          left: "The wristband",
          right: "The token",
          body: "A short look. Not valid tomorrow",
          tone: "violet",
        },
        {
          at: at("a-area", "stage,"),
          left: "Behind the stage",
          right: "Authorisation",
          body: "Are you allowed in here?",
          tone: "amber",
        },
      ]}
    />
  );
};

export const Flow = () => {
  const { at, end } = useCues();
  const node = { w: 400, h: 190 } as const;
  const [send, check, token, use, own] = [
    at("f-signin", "sends"),
    at("f-check"),
    at("f-token"),
    at("f-use"),
    at("f-own"),
  ];
  return (
    <>
      <Diagram
        width={STAGE.width}
        height={330}
        nodes={[
          {
            ...node,
            id: "anna",
            x: 0,
            y: 60,
            title: "Anna",
            detail: "browser",
            tone: "blue",
            at: at("f-signin", "Anna"),
          },
          {
            ...node,
            id: "api",
            x: 640,
            y: 60,
            title: "API",
            detail: "checks everything",
            tone: "violet",
            at: send,
          },
          {
            ...node,
            id: "db",
            x: 1280,
            y: 60,
            title: "PostgreSQL",
            detail: "users, papers",
            icon: "database",
            tone: "green",
            at: check,
          },
        ]}
        edges={[
          { from: "anna", to: "api", at: send + 6, shift: -40, flow: [send + 12, check] },
          { from: "api", to: "db", at: check + 6, shift: -40, flow: [check + 12, token] },
          {
            from: "api",
            to: "anna",
            at: token + 6,
            exit: "left",
            enter: "right",
            shift: 40,
            label: "token",
            tone: "amber",
            flow: [token + 12, use],
          },
          {
            from: "db",
            to: "api",
            at: own + 10,
            exit: "left",
            enter: "right",
            shift: 40,
            label: "only hers",
            tone: "green",
            flow: [own + 16, end("f-own")],
          },
        ]}
      />
      <Phrases
        lines={[
          { at: send, text: "Once: email and password. The answer is a token", tone: "amber" },
          { at: use, text: "Every request: the token. The API knows, this is user 1", tone: "violet" },
          { at: own, text: "The query: WHERE owner_id = 1", tone: "green" },
        ]}
      />
    </>
  );
};

export const Hash = () => {
  const { at } = useCues();
  const speed = at("h-speed");
  const twice = at("h-two") - 10;
  return (
    <>
      <Layer at={4} until={twice}>
        <Demo filename="hashing.py" focus={[{ lines: [3], at: at("h-code", "library"), tone: "blue" }]} />
      </Layer>
      <Layer at={twice} until={speed}>
        <Terminals
          height={470}
          panes={[{ title: "Terminal", plays: [{ session: "hashing", at: twice + 4 }] }]}
        />
        <Phrases
          lines={[
            { at: at("h-two", "salt,"), text: "The same password, two hashes: the salt", tone: "violet" },
            {
              at: at("h-verify", "Verify"),
              text: "verify: True for the right one, False for the wrong one",
              tone: "green",
            },
          ]}
        />
      </Layer>
      <Layer at={speed}>
        <Terminals
          height={330}
          panes={[{ title: "Tries per second", plays: [{ session: "fast", at: speed + 6 }] }]}
        />
        <Phrases
          lines={[
            {
              at: at("h-speed", "made"),
              text: "Fast is good for files, and bad for passwords",
              tone: "amber",
            },
            { at: at("h-speed", "With"), text: "Slow on purpose: guessing doesn't pay", tone: "green" },
          ]}
        />
      </Layer>
    </>
  );
};

export const Token = () => {
  const { at } = useCues();
  const look = at("t-look");
  return (
    <>
      <Layer at={4} until={look}>
        <Phrases lines={[{ at: at("t-jwt", "parts,"), text: <Mono>header.content.signature</Mono> }]} />
        <div style={{ height: 30 }} />
        <Demo
          filename={`${APP}security.py`}
          title="security.py"
          from={13}
          to={20}
          height={480}
          focus={[
            { lines: [15], at: at("t-create"), tone: "blue" },
            { lines: [14], at: at("t-create", "thirty"), tone: "amber" },
            { lines: [15], at: at("t-sign"), tone: "violet" },
          ]}
        />
      </Layer>
      <Layer at={look}>
        <Demo
          filename="look_inside.py"
          from={6}
          layout="stack"
          focus={[{ lines: [8, 9], at: at("t-look", "opens"), tone: "amber" }]}
          plays={[{ session: "look", at: look + 6 }]}
        />
      </Layer>
    </>
  );
};

export const Lines = () => {
  const { at } = useCues();
  const own = at("l-own");
  return (
    <>
      <Layer at={4} until={own}>
        <Demo
          filename={`${APP}users.py`}
          title="users.py"
          from={11}
          to={26}
          focus={[
            { lines: [11], at: at("l-bearer", "Line"), tone: "blue" },
            { lines: [18], at: at("l-read"), tone: "violet" },
            { lines: [19, 20, 21, 22], at: at("l-wrong"), tone: "amber" },
            { lines: [26], at: at("l-dep"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={own}>
        <Demo
          filename={`${APP}routers/papers.py`}
          title="routers/papers.py"
          from={12}
          to={14}
          focus={[
            { lines: [13], at: at("l-own", "user"), tone: "blue" },
            { lines: [14], at: at("l-own", "query"), tone: "green" },
          ]}
        />
      </Layer>
    </>
  );
};

export const Run = () => {
  const { at } = useCues();
  const [stored, wrong, mine] = [at("r-stored"), at("r-wrong"), at("r-private")];
  const ben = at("r-private", "Ben") - 6;
  const one = (from: number, until: number | undefined, plays: Play[]) => (
    <Layer at={from} until={until}>
      <Terminals panes={[{ title: "Terminal", plays }]} />
    </Layer>
  );
  return (
    <>
      {one(4, stored, [
        { session: "register", at: 8 },
        { session: "register", step: 1, at: at("r-none", "Anna") - 60 },
      ])}
      {one(stored, wrong, [{ session: "stored", at: stored - 4 }])}
      {one(wrong, mine, [
        { session: "token", at: wrong - 4 },
        { session: "token", step: 1, at: at("r-token") - 20 },
      ])}
      {one(mine, ben, [
        { session: "papers", at: mine - 6 },
        { session: "papers", step: 1, at: mine },
      ])}
      {one(ben, undefined, [{ session: "papers", step: 2, at: ben }])}
    </>
  );
};

export const Forged = () => {
  const { at } = useCues();
  return (
    <Terminals
      panes={[
        {
          title: "Terminal",
          plays: [
            { session: "forged", at: at("g-try", "script") - 20 },
            { session: "forged", step: 1, at: at("g-try", "two,") },
            { session: "forged", step: 2, at: at("g-no") },
          ],
        },
      ]}
    />
  );
};

export const MistakeOwner = () => {
  const { at } = useCues();
  const fix = at("m1-fix");
  return (
    <>
      <Layer at={4} until={fix}>
        <Demo
          filename="mistakes/papers.py"
          title="routers/papers.py"
          from={25}
          to={30}
          layout="stack"
          focus={[{ lines: [28], at: at("m1-code", "load"), tone: "red" }]}
          plays={[{ session: "idor", at: at("m1-ben") - 30 }]}
        />
      </Layer>
      <Layer at={fix}>
        <Demo
          filename={`${APP}routers/papers.py`}
          title="routers/papers.py"
          from={25}
          to={30}
          focus={[
            { lines: [28], at: fix + 6, tone: "green" },
            { lines: [29], at: at("m1-fix", "404."), tone: "green" },
          ]}
        />
      </Layer>
    </>
  );
};

export const MistakeKey = () => {
  const { at } = useCues();
  const fix = at("m2-fix");
  return (
    <>
      <Layer at={4} until={fix}>
        <Demo
          filename="mistakes/key.py"
          title="security.py"
          focus={[{ lines: [1], at: at("m2-code", "secret"), tone: "red" }]}
        />
        <Phrases
          lines={[{ at: at("m2-all"), text: "With this key: a valid token for every user", tone: "red" }]}
        />
      </Layer>
      <Layer at={fix}>
        <Terminals
          panes={[{ title: "Terminal", plays: [{ session: "key", at: at("m2-fix", "different") }] }]}
        />
        <Phrases
          lines={[
            { at: at("m2-fix", "settings,"), text: <Mono>ASSISTANT_SECRET_KEY=...</Mono>, tone: "green" },
          ]}
        />
      </Layer>
    </>
  );
};

export const MistakeForever = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m3-lost", "without"),
          left: "A token without an end",
          right: "Stolen once, open forever",
          tone: "red",
        },
        { at: at("m3-why"), left: "Taking it back", right: "Not possible: there is no list", tone: "amber" },
        { at: at("m3-fix"), left: "exp: 30 minutes", right: "The damage ends by itself", tone: "green" },
      ]}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        {
          at: at("x-task", "Write"),
          text: (
            <>
              A new endpoint: <Mono>DELETE /papers/1</Mono>
            </>
          ),
        },
        { at: at("x-own"), text: "Anna deletes her own paper: 204" },
        { at: at("x-other"), text: "Ben tries it: 404, and the paper stays" },
      ]}
      pauseAt={at("x-pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  const run = at("z-run");
  return (
    <>
      <Layer at={4} until={run}>
        <Demo
          filename="solution.py"
          title="routers/papers.py"
          from={3}
          to={9}
          focus={[
            { lines: [5, 6, 7], at: at("z-code", "first"), tone: "blue" },
            { lines: [8, 9], at: at("z-code", "Then"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={run}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "solution", at: run - 6 },
                { session: "solution", step: 1, at: at("z-run", "Anna") - 20 },
                { session: "solution", step: 2, at: at("z-run", "library") - 30 },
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
        { at: at("s-one"), text: "Who are you? What may you do? Ask both, everywhere" },
        { at: at("s-two"), text: "Store a slow hash, never the password" },
        { at: at("s-three"), text: "A token is signed, but not secret, and it ends soon" },
      ]}
      next="what a language model does"
      nextAt={at("s-next", "Now")}
    />
  );
};
