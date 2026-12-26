/** One subtitle word. `spoken` differs from `shown` for things like main.py ("main dot pie"). */
export type Token = { shown: string; spoken: string };

const TOKEN = /(?:[^\s{}]|\{[^{}]*\})+/g;
const GROUP = /\{([^{}|]*)\|([^{}|]*)\}/g;

export const parseMarkup = (text: string): Token[] =>
  (text.match(TOKEN) ?? []).map((raw) => ({
    shown: raw.replace(GROUP, "$1"),
    spoken: raw.replace(GROUP, "$2"),
  }));

export const spokenText = (text: string) =>
  parseMarkup(text)
    .map((t) => t.spoken)
    .join(" ");
