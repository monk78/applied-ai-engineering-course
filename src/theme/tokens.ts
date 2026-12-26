/** Every colour, size and duration the course uses. Components never hard-code their own. */
export const VIDEO = { width: 1920, height: 1080, fps: 30 } as const;

export const color = {
  bg: "#07080B",
  panel: "#0E1015",
  panelRaised: "#151821",
  line: "#2F3546",
  lineSoft: "#1F232F",
  text: "#ECEEF3",
  textSoft: "#B4BAC8",
  muted: "#858C9D",
  blue: "#6AA5FF",
  violet: "#A48BFF",
  green: "#6FD8A8",
  red: "#FF7A85",
  amber: "#F0C274",
} as const;

export type Tone = "neutral" | "blue" | "violet" | "green" | "red" | "amber";

export const toneColor: Record<Tone, string> = {
  neutral: color.muted,
  blue: color.blue,
  violet: color.violet,
  green: color.green,
  red: color.red,
  amber: color.amber,
};

export const font = {
  sans: "Geist, system-ui, sans-serif",
  mono: "'JetBrains Mono', ui-monospace, monospace",
} as const;

/** Scenes draw inside STAGE. Everything below it belongs to the subtitles. */
export const STAGE = { left: 120, top: 220, width: 1680, height: 676 } as const;
