import { AbsoluteFill } from "remotion";
import {
  Browser,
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
      <EpisodeTitle kicker="Phase 9, episode 1" title="Single sign-on" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            { at: at("i-hook", "eighty"), left: "80 people", right: "80 new passwords?", tone: "amber" },
            {
              at: at("i-no", "leaves"),
              left: "Somebody leaves",
              right: "Who deletes the account at our place?",
              tone: "red",
            },
            {
              at: at("i-today", "place"),
              left: "Today",
              right: "They sign in at their own company",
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
          at: at("c-sso", "Single"),
          name: "Single sign-on",
          example: "sign in once",
          meaning: "All programs of the company know you",
          tone: "green",
        },
        {
          at: at("c-oauth", "OAuth"),
          name: "OAuth 2.0",
          example: "may this program ...?",
          meaning: "Permission, without the password",
          tone: "blue",
        },
        {
          at: at("c-oidc", "OpenID"),
          name: "OpenID Connect",
          example: "who is this?",
          meaning: "Built on top of OAuth",
          tone: "violet",
        },
        {
          at: at("c-token", "ID"),
          name: "ID token",
          example: "a signed JSON web token",
          meaning: "The answer, like a badge",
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
          at: at("w-one", "One"),
          left: "One place for passwords",
          right: "Second factor, strange sign-ins",
          tone: "blue",
        },
        { at: at("w-leave", "closes"), left: "Tom leaves", right: "Priya closes one account", tone: "green" },
        {
          at: at("w-us", "steal"),
          left: "What we don't have",
          right: "Nobody can steal from us",
          tone: "violet",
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
          at: at("a-desk", "passport"),
          left: "The passport, once",
          right: "At the front desk",
          tone: "blue",
        },
        { at: at("a-door", "badge."), left: "The badge", right: "On every other floor", tone: "green" },
        {
          at: at("a-badge", "says"),
          left: "It says",
          right: "Who made it, for whom, how long",
          tone: "amber",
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
      height={600}
      nodes={[
        {
          id: "b",
          x: 620,
          y: 0,
          w: 440,
          h: 130,
          tone: "blue",
          at: at("d-parties", "browser,"),
          title: "The browser",
          detail: "Jonas",
        },
        {
          id: "a",
          x: 0,
          y: 430,
          w: 480,
          h: 130,
          tone: "violet",
          at: at("d-parties", "assistant,"),
          title: "Our assistant",
          detail: "knows only its own secret",
        },
        {
          id: "c",
          x: 1200,
          y: 430,
          w: 480,
          h: 130,
          tone: "green",
          at: at("d-parties", "sign-in"),
          title: "The company",
          detail: "knows the password",
        },
      ]}
      edges={[
        {
          from: "a",
          to: "b",
          at: at("d-send", "away,"),
          tone: "blue",
          exit: "top",
          enter: "left",
          label: "go there",
        },
        {
          from: "b",
          to: "c",
          at: at("d-send", "password"),
          tone: "blue",
          exit: "right",
          enter: "top",
          label: "password, then a code",
        },
        {
          from: "c",
          to: "a",
          at: at("d-swap", "swaps"),
          tone: "green",
          exit: "left",
          enter: "right",
          label: "the code for the ID token",
        },
      ]}
    />
  );
};

export const Code = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("k-meta") - 8}>
        <Demo
          filename="dex.yaml"
          from={1}
          to={17}
          focus={[
            { lines: [1, 2, 3], at: at("k-dex", "Dex,"), tone: "blue" },
            { lines: [6, 7, 8], at: at("k-client", "name,"), tone: "violet" },
            { lines: [9], at: at("k-client", "address"), tone: "amber" },
          ]}
        />
      </Layer>
      <Layer at={at("k-meta") - 8}>
        <Demo
          filename="main.py"
          from={11}
          to={17}
          focus={[
            { lines: [13], at: at("k-meta", "address."), tone: "blue" },
            { lines: [16], at: at("k-scope", "know:"), tone: "green" },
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
      <Layer at={0} until={at("l-user") - 8}>
        <Demo
          filename="main.py"
          from={20}
          to={32}
          focus={[
            { lines: [20, 21, 22], at: at("l-login", "Login"), tone: "blue" },
            { lines: [25, 26, 27], at: at("l-callback", "back."), tone: "violet" },
            { lines: [28], at: at("l-callback", "token."), tone: "violet" },
            { lines: [31], at: at("l-session", "three"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={at("l-user") - 8}>
        <Demo
          filename="main.py"
          from={35}
          to={43}
          focus={[
            { lines: [35, 36, 37, 38], at: at("l-user", "function"), tone: "blue" },
            { lines: [42], at: at("l-user", "route"), tone: "green" },
          ]}
        />
      </Layer>
    </>
  );
};

export const TerminalNo = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("t-page") - 8}>
        <Terminals
          height={480}
          panes={[{ title: "Terminal", plays: [{ session: "no", step: 0, at: at("t-no") }] }]}
        />
      </Layer>
      <Layer at={at("t-page") - 8}>
        <Browser
          height={540}
          pages={[{ image: "images/p09e01/login.png", url: "localhost:5556/auth/local/login", at: 0 }]}
        />
      </Layer>
    </>
  );
};

export const TerminalFollow = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={676}
      panes={[{ title: "Terminal", plays: [{ session: "follow", step: 0, at: at("t-follow") }] }]}
    />
  );
};

export const TerminalClaims = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("t-sub") - 8}>
        <Terminals
          height={440}
          panes={[{ title: "Terminal", plays: [{ session: "claims", step: 0, at: at("t-claims") }] }]}
        />
      </Layer>
      <Layer at={at("t-sub") - 8}>
        <Rows
          split={620}
          rows={[
            { at: at("t-sub", "never"), left: "sub", right: "Never changes: save this one", tone: "green" },
            { at: at("t-sub", "marry,"), left: "email", right: "Can change", tone: "amber" },
          ]}
        />
      </Layer>
    </>
  );
};

export const MistakeClaims = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-read", "read"),
          left: "Read the token, don't check it",
          right: "Anybody can write “I'm the boss”",
          tone: "red",
        },
        {
          at: at("m-read", "library"),
          left: "A library that checks it",
          right: "Never by hand",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeRedirect = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-redirect", "every"),
          left: "Every address is allowed",
          right: "The code goes to an attacker",
          tone: "red",
        },
        { at: at("m-redirect", "exactly"), left: "Exactly one address", right: "Your own", tone: "green" },
      ]}
    />
  );
};

export const MistakeRoles = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        { at: at("m-roles", "signed"), left: "“Signed in”", right: "We know who it is", tone: "blue" },
        {
          at: at("m-roles", "different"),
          left: "“Allowed”",
          right: "What may they see? Another question",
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
        { at: at("e-task", "closed"), text: "Tom's account at the company is closed" },
        { at: at("e-task", "still"), text: "This morning, he can still ask questions" },
        { at: at("e-task", "How"), text: "How can that be? What do you change?" },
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
          at: at("o-session", "session,"),
          left: "Our own session",
          right: "We only checked the badge once, at the door",
          tone: "amber",
        },
        {
          at: at("o-short", "eight"),
          left: "Let it end after 8 hours",
          right: "Then he has to go to the company again",
          tone: "blue",
        },
        {
          at: at("o-now", "end"),
          left: "End all sessions of one person",
          right: "Save them in the database",
          tone: "green",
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
        { at: at("s-one"), text: "The company checks the password" },
        { at: at("s-two"), text: "The code through the browser, the token directly" },
        { at: at("s-three"), text: "Who made it, for whom, how long?" },
      ]}
      next="Permissions-aware retrieval"
      nextAt={at("s-next", "papers")}
    />
  );
};
