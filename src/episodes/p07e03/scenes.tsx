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
      <EpisodeTitle kicker="Phase 7, episode 3" title="Nginx and reverse proxying" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            { at: at("i-open", "not"), left: "http://", right: "Not secure", tone: "red" },
            { at: at("i-read", "read"), left: "On the way", right: "Everything can be read", tone: "amber" },
            {
              at: at("i-plan", "lock"),
              left: "Today",
              right: "A lock, and one address for everything",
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
          at: at("c-proxy", "reverse"),
          name: "Reverse proxy",
          example: "internet → proxy → our programs",
          meaning: "Takes every request, and passes it on",
          tone: "blue",
        },
        {
          at: at("c-nginx", "Nginx."),
          name: "Nginx",
          example: "nginx.conf",
          meaning: "A fast and popular proxy",
          tone: "green",
        },
        {
          at: at("c-https", "HTTPS"),
          name: "HTTPS",
          example: "https://",
          meaning: "HTTP with encryption",
          tone: "violet",
        },
        {
          at: at("c-cert", "certificate."),
          name: "Certificate",
          example: "site.crt",
          meaning: "A passport for a server",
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
          at: at("w-uvicorn", "every"),
          left: "HTTPS in every program",
          right: "Certificates everywhere",
          tone: "red",
        },
        {
          at: at("w-one", "one"),
          left: "HTTPS in the proxy",
          right: "One place, for all programs",
          tone: "green",
        },
        { at: at("w-inside", "inside,"), left: "Our API", right: "No door to the internet", tone: "blue" },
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
          at: at("a-desk", "reception"),
          left: "The reception",
          right: "The proxy: checks, and shows the way",
          tone: "blue",
        },
        {
          at: at("a-badge", "note:"),
          left: "The note",
          right: "Headers: who came, through which door",
          tone: "amber",
        },
        {
          at: at("a-note", "Without"),
          left: "No note",
          right: "Everybody looks like the receptionist",
          tone: "red",
        },
      ]}
    />
  );
};
export const Architecture = () => {
  const { at, end } = useCues();
  return (
    <Diagram
      width={STAGE.width}
      height={500}
      nodes={[
        {
          id: "b",
          x: 0,
          y: 180,
          w: 320,
          h: 130,
          title: "Browser",
          tone: "blue",
          at: at("r-browser", "browser"),
        },
        {
          id: "n",
          x: 640,
          y: 180,
          w: 360,
          h: 130,
          title: "Nginx",
          detail: "ends TLS",
          tone: "green",
          at: at("r-tls"),
          active: [[at("r-tls", "termination,"), end("r-tls")]],
        },
        {
          id: "p",
          x: 1320,
          y: 20,
          w: 360,
          h: 130,
          title: "Web page",
          detail: "index.html",
          tone: "amber",
          at: at("r-page", "page,"),
        },
        {
          id: "a",
          x: 1320,
          y: 340,
          w: 360,
          h: 130,
          title: "api",
          detail: "port 8000, inside",
          tone: "violet",
          at: at("r-api", "program."),
        },
      ]}
      edges={[
        { from: "b", to: "n", at: at("r-tls"), tone: "green", label: "HTTPS, 443" },
        {
          from: "n",
          to: "p",
          at: at("r-page", "sends"),
          tone: "amber",
          label: "/",
          exit: "right",
          enter: "left",
        },
        {
          from: "n",
          to: "a",
          at: at("r-api", "program."),
          tone: "violet",
          label: "/api/",
          exit: "right",
          enter: "left",
        },
      ]}
    />
  );
};
export const CodeNginx = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="nginx.conf"
      from={1}
      to={15}
      focus={[
        { lines: [1, 2, 3, 4, 5], at: at("b-eighty", "first"), tone: "amber" },
        { lines: [8, 9, 10, 11], at: at("b-secure"), tone: "green" },
        { lines: [13, 14, 15], at: at("b-root"), tone: "blue" },
      ]}
    />
  );
};
export const LinesProxy = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="nginx.conf"
      from={17}
      to={25}
      focus={[
        { lines: [17, 18], at: at("l-pass"), tone: "blue" },
        { lines: [18], at: at("l-slash"), tone: "violet" },
        { lines: [19, 20, 21], at: at("l-headers"), tone: "amber" },
        { lines: [22], at: at("l-time"), tone: "blue" },
        { lines: [23], at: at("l-buffer"), tone: "green" },
      ]}
    />
  );
};
export const TerminalHttps = () => {
  const { at } = useCues();
  const cert = at("t-cert");
  return (
    <>
      <Layer at={4} until={cert}>
        <Terminals
          height={540}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "deploy", at: at("t-deploy") },
                { session: "http", at: at("t-deploy", "old") },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={cert}>
        <Terminals
          height={430}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "https", step: 0, at: cert + 4 },
                { session: "https", step: 1, at: at("t-cert", "certificate") - 20 },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};
export const TerminalStream = () => {
  const { at } = useCues();
  const measure = at("u-measure");
  return (
    <>
      <Layer at={4} until={measure}>
        <Browser
          height={500}
          pages={[
            { image: "images/p07e03/part.png", url: "https://assistant.example.com", at: 0 },
            {
              image: "images/p07e03/full.png",
              url: "https://assistant.example.com",
              at: at("u-page", "piece."),
            },
          ]}
        />
      </Layer>
      <Layer at={measure}>
        <Terminals
          height={480}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "stream", at: measure + 4 },
                { session: "buffer", step: 0, at: at("u-off") },
                { session: "buffer", step: 1, at: at("u-off", "collects") },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};
export const MistakeAddress = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        { at: at("x-same", "forget"), left: "No headers", right: "Every visitor is Nginx", tone: "red" },
        {
          at: at("x-same", "block"),
          left: "A limit per visitor",
          right: "Blocks everybody at once",
          tone: "red",
        },
        {
          at: at("x-trust", "only"),
          left: "Trust the headers",
          right: "Only from your own proxy",
          tone: "green",
        },
      ]}
    />
  );
};
export const MistakeCert = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("y-out", "Sunday,"),
          left: "Expired on a Sunday",
          right: "The browser warns everybody",
          tone: "red",
        },
        {
          at: at("y-renew", "automatically."),
          left: "Renew automatically",
          right: "And watch if it works",
          tone: "green",
        },
      ]}
    />
  );
};
export const MistakeBig = () => {
  const { at } = useCues();
  return (
    <Rows
      split={760}
      rows={[
        { at: at("z-big", "five"), left: "Upload: 5 MB", right: "413, too large", tone: "red" },
        { at: at("z-big", "default,"), left: "client_max_body_size 1m", right: "The default", tone: "amber" },
        {
          at: at("z-fix", "limit"),
          left: "client_max_body_size 20m",
          right: "Fits our papers",
          tone: "green",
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
        { at: at("e-task", "container,"), text: "A new container: stats, port 9000" },
        { at: at("e-want"), text: "Reachable under /stats/" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};
export const Solution = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="stats.conf"
      from={1}
      to={6}
      focus={[
        { lines: [1, 2], at: at("o-location"), tone: "green" },
        { lines: [1], at: at("o-order"), tone: "blue" },
      ]}
    />
  );
};
export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("v-one"), text: "A reverse proxy stands in front of your programs" },
        { at: at("v-one", "encryption,"), text: "It ends the encryption, and passes requests on" },
        { at: at("v-two"), text: "Headers, enough time, and no buffering for streams" },
      ]}
      next="Secrets management"
      nextAt={at("v-next", "better")}
    />
  );
};
