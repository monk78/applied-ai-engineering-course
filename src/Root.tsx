import { Composition, Folder } from "remotion";
import { Episode } from "./components/Episode";
import { phases } from "./course/roadmap";
import { episodes } from "./episodes/registry.generated";
import { buildTimeline } from "./lib/timeline";
import { loadFonts } from "./theme/fonts";
import { VIDEO } from "./theme/tokens";

loadFonts();

/** Built once, so the Studio does not remount an episode on every render. */
const compositions = Object.fromEntries(
  Object.entries(episodes).map(([id, episode]) => {
    const timeline = buildTimeline(episode.script, episode.narration);
    return [id, { timeline, component: () => <Episode episode={episode} timeline={timeline} /> }];
  }),
);

export const Root = () => (
  <>
    {phases.map((phase) => {
      const built = phase.episodes.filter((e) => compositions[e.id]);
      if (!built.length) return null;
      return (
        <Folder key={phase.number} name={`phase-${String(phase.number).padStart(2, "0")}`}>
          {built.map(({ id }) => (
            <Composition
              key={id}
              id={id}
              component={compositions[id]!.component}
              durationInFrames={compositions[id]!.timeline.durationInFrames}
              {...VIDEO}
            />
          ))}
        </Folder>
      );
    })}
  </>
);
