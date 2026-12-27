import { AbsoluteFill } from "remotion";
import { font } from "../../theme/tokens";
import {
  Cards,
  Demo,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
  Layer,
  Recap,
  Reveal,
  Rows,
  Terminals,
} from "../../components";
import { useCues } from "../../lib/scene";
import { STAGE } from "../../theme/tokens";

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 7, episode 2" title="Cloud hosting" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            { at: at("i-box", "image."), left: "The image", right: "Everybody can run it", tone: "green" },
            {
              at: at("i-laptop", "laptop."),
              left: "On my laptop",
              right: "Lid closed, assistant gone",
              tone: "red",
            },
            { at: at("i-plan", "place"), left: "Today", right: "A place, and an address", tone: "blue" },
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
          at: at("c-provider", "provider"),
          name: "Cloud provider",
          example: "AWS, Google Cloud, Azure",
          meaning: "Rents computers to you",
          tone: "blue",
        },
        {
          at: at("c-vm", "virtual"),
          name: "Virtual machine",
          example: "4 processors, 8 GB",
          meaning: "One part of a big computer, like your own server",
          tone: "violet",
        },
        {
          at: at("c-managed", "managed"),
          name: "Managed service",
          example: "PostgreSQL, ready to use",
          meaning: "Backups and updates are included",
          tone: "green",
        },
        {
          at: at("c-region", "region"),
          name: "Region",
          example: "Frankfurt, Mumbai",
          meaning: "The place where the computers stand",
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
          at: at("w-own", "buy"),
          left: "Your own server",
          right: "Electricity, connection, night shifts",
          tone: "red",
        },
        {
          at: at("w-rent", "minute,"),
          left: "A rented one",
          right: "Ready in a minute, paid by the hour",
          tone: "green",
        },
        { at: at("w-cost", "forget"), left: "Forgotten", right: "Costs money every day", tone: "amber" },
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
          at: at("a-empty", "empty"),
          left: "Virtual machine",
          right: "An empty flat: you clean, you repair",
          tone: "violet",
        },
        {
          at: at("a-hotel", "hotel."),
          left: "Managed service",
          right: "A hotel: more expensive, less work",
          tone: "green",
        },
        {
          at: at("a-place", "city."),
          left: "Region",
          right: "The city: near your friends, with its own laws",
          tone: "amber",
        },
      ]}
    />
  );
};
export const Architecture = () => {
  const { at, end } = useCues();
  return (
    <>
      <Reveal at={at("r-server", "server.")}>
        <div
          style={{
            position: "absolute",
            left: 780,
            top: 130,
            width: 900,
            height: 410,
            borderRadius: 18,
            fontFamily: font.sans,
            border: "2px dashed #3a4256",
            color: "#9aa4b8",
            fontSize: 28,
            padding: "18px 26px",
          }}
        >
          Our server
        </div>
      </Reveal>
      <Diagram
        width={STAGE.width}
        height={530}
        nodes={[
          {
            id: "b",
            x: 0,
            y: 270,
            w: 320,
            h: 130,
            title: "Browser",
            detail: "assistant.example.com",
            tone: "blue",
            at: at("r-name", "visitor"),
          },
          {
            id: "d",
            x: 0,
            y: 0,
            w: 320,
            h: 130,
            title: "DNS",
            detail: "name to number",
            tone: "amber",
            at: at("r-dns", "DNS,"),
            active: [[at("r-dns", "address"), end("r-dns")]],
          },
          {
            id: "api",
            x: 830,
            y: 270,
            w: 320,
            h: 130,
            title: "api",
            detail: "port 80",
            tone: "green",
            at: at("r-server", "API."),
          },
          {
            id: "db",
            x: 1300,
            y: 220,
            w: 320,
            h: 110,
            title: "db",
            tone: "violet",
            at: at("r-inside", "database"),
          },
          {
            id: "w",
            x: 1300,
            y: 390,
            w: 320,
            h: 110,
            title: "worker",
            tone: "violet",
            at: at("r-inside", "worker"),
          },
        ]}
        edges={[
          { from: "b", to: "d", at: at("r-dns", "asks"), tone: "amber", exit: "top", enter: "bottom" },
          {
            from: "b",
            to: "api",
            at: at("r-server", "API."),
            tone: "green",
            label: "IP address",
            exit: "right",
            enter: "left",
          },
          {
            from: "api",
            to: "db",
            at: at("r-inside", "database"),
            tone: "violet",
            exit: "right",
            enter: "left",
          },
          {
            from: "w",
            to: "db",
            at: at("r-inside", "database"),
            tone: "violet",
            exit: "top",
            enter: "bottom",
          },
        ]}
      />
    </>
  );
};
export const CodeCompose = () => {
  const { at } = useCues();
  const port = at("b-port");
  return (
    <>
      <Layer at={4} until={port}>
        <Demo
          filename="compose.yaml"
          from={1}
          to={8}
          focus={[
            { lines: [2], at: at("b-image", "finished"), tone: "blue" },
            { lines: [3], at: at("b-restart"), tone: "green" },
            { lines: [5], at: at("b-secret"), tone: "amber" },
          ]}
        />
      </Layer>
      <Layer at={port}>
        <Demo
          filename="compose.yaml"
          from={31}
          to={40}
          focus={[{ lines: [33, 34], at: port + 6, tone: "blue" }]}
        />
      </Layer>
    </>
  );
};
export const LinesDeploy = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="deploy.sh"
      from={1}
      to={6}
      focus={[
        { lines: [3, 4, 5, 6], at: at("l-word", "ours"), tone: "violet" },
        { lines: [3], at: at("l-build"), tone: "blue" },
        { lines: [4], at: at("l-send"), tone: "amber" },
        { lines: [5], at: at("l-compose"), tone: "violet" },
        { lines: [6], at: at("l-compose", "last"), tone: "green" },
      ]}
    />
  );
};
export const TerminalServer = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={420}
      panes={[
        {
          title: "Terminal",
          plays: [
            { session: "server", at: at("t-practice", "SSH.") },
            { session: "deploy", at: at("t-deploy") },
          ],
        },
      ]}
    />
  );
};
export const TerminalVisit = () => {
  const { at } = useCues();
  const ask = at("u-ask");
  const boot = at("u-reboot");
  return (
    <>
      <Layer at={4} until={ask}>
        <Terminals
          height={330}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "dns", step: 0, at: at("u-dns") },
                { session: "dns", step: 1, at: at("u-health") - 30 },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={ask} until={boot}>
        <Terminals
          height={480}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "use", step: 0, at: ask + 4 },
                { session: "use", step: 1, at: at("u-ask", "question.") - 40 },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={boot}>
        <Terminals
          height={520}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "reboot", step: 0, at: boot + 20 },
                { session: "reboot", step: 1, at: at("u-reboot", "half") },
                { session: "reboot", step: 2, at: at("u-back") + 20 },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};
export const MistakeDoor = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        { at: at("x-door", "port"), left: 'db: ports "5432:5432"', right: "Found within hours", tone: "red" },
        { at: at("x-fire", "Only"), left: "Only port 80", right: "What visitors need", tone: "green" },
        {
          at: at("x-fire", "firewall"),
          left: "The provider's firewall",
          right: "Closes all the others",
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
        { at: at("y-disk", "broken"), left: "One broken disk", right: "All your data is gone", tone: "red" },
        {
          at: at("y-managed", "managed"),
          left: "A managed database",
          right: "Backups are included",
          tone: "green",
        },
        { at: at("y-managed", "restore"), left: "Try it once", right: "Can you restore it?", tone: "amber" },
      ]}
    />
  );
};
export const MistakeRegion = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("z-far", "first"),
          left: "The first in the list",
          right: "Every request travels far",
          tone: "red",
        },
        { at: at("z-law", "close"), left: "Close to your users", right: "Fast", tone: "green" },
        {
          at: at("z-law", "allowed"),
          left: "Where data is allowed",
          right: "A question of law",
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
        { at: at("e-task", "managed"), text: "Use a managed database instead of our container" },
        { at: at("e-hint"), text: "Hint: the services, and the address" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};
export const Solution = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="compose.managed.yaml"
      from={1}
      to={13}
      focus={[
        { lines: [10, 11, 12, 13], at: at("o-gone"), tone: "amber" },
        { lines: [5], at: at("o-url"), tone: "green" },
      ]}
    />
  );
};
export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("v-one"), text: "Virtual machine: a flat. Managed service: a hotel" },
        { at: at("v-two"), text: "DNS makes a number out of a name" },
        { at: at("v-two", "deployment"), text: "A deployment brings the new version to the server" },
      ]}
      next="Nginx and reverse proxying"
      nextAt={at("v-next", "Nginx")}
    />
  );
};
