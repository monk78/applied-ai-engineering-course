import type { CSSProperties } from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { ramp } from "../lib/scene";
import { Panel } from "./Panel";

export type BrowserPage = {
  /** A real screenshot under `public/`, taken with `scripts/browser-shot.mjs`. */
  image: string;
  url: string;
  at: number;
};

/** A browser window that shows one screenshot after another. */
export const Browser = ({
  pages,
  height,
  style,
}: {
  pages: BrowserPage[];
  height: number;
  style?: CSSProperties;
}) => {
  const frame = useCurrentFrame();
  const current = pages.findLast((page) => frame >= page.at) ?? pages[0]!;
  return (
    <Panel title={current.url} right="Browser" style={{ height, position: "relative", ...style }}>
      <div style={{ position: "relative", height: height - 56, overflow: "hidden" }}>
        {pages.map((page, i) => (
          <Img
            key={page.image + i}
            src={staticFile(page.image)}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              opacity: i === 0 ? 1 : ramp(frame, page.at, 8),
            }}
          />
        ))}
      </div>
    </Panel>
  );
};
