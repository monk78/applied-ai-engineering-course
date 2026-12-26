import type { CSSProperties, ReactNode } from "react";
import { color, font } from "../theme/tokens";

type Props = { title?: string; right?: ReactNode; style?: CSSProperties; children: ReactNode };

/** The window frame shared by the editor and the terminal. */
export const Panel = ({ title, right, style, children }: Props) => (
  <div
    style={{
      background: color.panel,
      border: `1px solid ${color.line}`,
      borderRadius: 14,
      overflow: "hidden",
      boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
      display: "flex",
      flexDirection: "column",
      ...style,
    }}
  >
    {title ? (
      <div
        style={{
          flex: "none",
          height: 54,
          padding: "0 26px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: `1px solid ${color.lineSoft}`,
          background: color.panelRaised,
          fontFamily: font.mono,
          fontSize: 21,
          color: color.textSoft,
        }}
      >
        <span>{title}</span>
        <span style={{ color: color.muted }}>{right}</span>
      </div>
    ) : null}
    <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>{children}</div>
  </div>
);
