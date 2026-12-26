import type { ReactNode } from "react";

const paths = {
  file: (
    <>
      <path d="M6 2.8h8l4.5 4.5v13.9H6z" />
      <path d="M14 2.8v4.5h4.5M9 12h6.5M9 15.5h6.5" />
    </>
  ),
  tree: (
    <>
      <circle cx="12" cy="5" r="2.2" />
      <circle cx="6" cy="18.5" r="2.2" />
      <circle cx="18" cy="18.5" r="2.2" />
      <path d="M12 7.2v4.3M6 16.3v-4.8h12v4.8" />
    </>
  ),
  list: <path d="M4 6h3M4 12h3M4 18h3M10.5 6H20M10.5 12H20M10.5 18H20" />,
  loop: <path d="M19.5 12a7.5 7.5 0 1 1-2.4-5.5M17.6 2.8v4.2h-4.2" />,
  screen: <path d="M3 4.5h18v12H3zM9 20.5h6M12 16.5v4M7 9l2.4 2L7 13M11.5 13H15" />,
  person: (
    <>
      <circle cx="12" cy="7.5" r="3.7" />
      <path d="M4.5 20.8c.6-4.4 3.5-6.8 7.5-6.8s6.900 2.400 7.500 6.800" />
    </>
  ),
  people: (
    <>
      <circle cx="8" cy="8.500" r="3" />
      <circle cx="16.500" cy="9.500" r="2.400" />
      <path d="M2.500 19.500c.4-3.600 2.400-5.500 5.500-5.500s5.100 1.900 5.500 5.500M15.500 14.200c3.200-.4 5.500 1.500 6 5.300" />
    </>
  ),
  book: (
    <path d="M12 6c-2-1.600-4.700-2-8.500-2v14.500c3.800 0 6.500.4 8.500 2 2-1.600 4.700-2 8.500-2V4C16.700 4 14 4.400 12 6zM12 6v14.500" />
  ),
  speech: <path d="M3.500 4.500h17v11.500h-9L7 20v-4H3.500zM7.500 8.500h9M7.500 12h6" />,
  stack: <path d="M4 17.5h16M4 13.5h16M4 9.500h16M4 5.500h16M4 5.500v12M20 5.500v12" />,
  receipt: (
    <path d="M6 3l2 1.500L10 3l2 1.500L14 3l2 1.500L18 3v18l-2-1.500L14 21l-2-1.500L10 21l-2-1.500L6 21zM9 9h6M9 13h6" />
  ),
  card: <path d="M3 5.500h18v13H3zM3 9.500h18M6 12.500h3M12 12.500h6M6 15.500h3M12 15.500h4" />,
  check: (
    <path d="M4 5h16v15H4zM7 10l1.500 1.500L11 9M7 15.500l1.500 1.500 2.500-2.500M14 10.500h3.500M14 16h3.500" />
  ),
  folder: <path d="M3 6.500h6.500l2 2.500H21v10.500H3z" />,
  chip: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="1.500" />
      <path d="M9.500 9.500h5v5h-5zM9 6V3M15 6V3M9 21v-3M15 21v-3M6 9H3M6 15H3M21 9h-3M21 15h-3" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5.500" rx="7.500" ry="2.700" />
      <path d="M4.500 5.500v13c0 1.500 3.400 2.700 7.500 2.700s7.500-1.200 7.500-2.700v-13M4.500 12c0 1.500 3.400 2.700 7.500 2.700s7.500-1.200 7.500-2.700" />
    </>
  ),
  cloud: <path d="M7 18.500a4.500 4.500 0 0 1-.5-9 6 6 0 0 1 11.500 1.300 3.900 3.900 0 0 1-.5 7.700z" />,
  gear: (
    <>
      <circle cx="12" cy="12" r="3.200" />
      <path d="M12 2.800v3M12 18.200v3M2.800 12h3M18.200 12h3M5.500 5.500l2.100 2.100M16.400 16.400l2.100 2.100M18.500 5.500l-2.100 2.100M7.600 16.400l-2.100 2.100" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof paths;

export const Icon = ({ name, size = 44, color }: { name: IconName; size?: number; color: string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ flex: "none" }}
  >
    {paths[name]}
  </svg>
);
