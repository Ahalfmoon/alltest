export interface ResultTheme {
  id: string;
  label: string;
  bg: string;
  cardColors: [string, string];
  text: string;
  subtext: string;
  accent: string;
}

export const RESULT_THEMES: ResultTheme[] = [
  {
    id: "midnight",
    label: "Midnight",
    bg: "#0F0F11",
    cardColors: ["#1c1524", "#121218"],
    text: "#F8F8F8",
    subtext: "rgba(248,248,248,0.65)",
    accent: "#EC4899",
  },
  {
    id: "cream",
    label: "Cream",
    bg: "#F5EFE6",
    cardColors: ["#fffaf2", "#f7ecdd"],
    text: "#33261E",
    subtext: "rgba(51,38,30,0.6)",
    accent: "#C2603E",
  },
  {
    id: "lavender",
    label: "Lavender",
    bg: "#E6E0F2",
    cardColors: ["#f3effc", "#e2d9f5"],
    text: "#372A4E",
    subtext: "rgba(55,42,78,0.6)",
    accent: "#7C5CBF",
  },
  {
    id: "matcha",
    label: "Retro Green",
    bg: "#1E2B23",
    cardColors: ["#2a3d31", "#1c2b22"],
    text: "#EDF3E6",
    subtext: "rgba(237,243,230,0.6)",
    accent: "#A8C686",
  },
];
