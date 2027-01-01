/**
 * Skills. `pillars` are the main areas with the apps behind them;
 * `toolbox` is the full stack by category.
 */
export type Level = "core" | "working" | "familiar";

export interface Pillar {
  id: string;
  title: string;
  blurb: string;
  /** `match` is what we search projects.ts tech for ("shipped with this"). */
  skills: { name: string; match?: string; hint?: string }[];
}

export const pillars: Pillar[] = [
  {
    id: "mobile",
    title: "Mobile Engineering",
    blurb: "Where I spend most of my time: apps people can actually use.",
    skills: [
      { name: "React Native" },
      { name: "Expo" },
      { name: "TypeScript" },
      { name: "Android", hint: "Android builds & Play Store delivery for Hagah and Kairos" },
      { name: "Flutter", hint: "Ajo, a savings app" },
    ],
  },
  {
    id: "ai",
    title: "AI & Machine Vision",
    blurb: "The difficult space where software meets messy real-world problems.",
    skills: [
      { name: "On-device ML", match: "onnx" },
      { name: "LLM integration", hint: "OpenAI API, in my own app experiments" },
      { name: "Speaker diarization", hint: "My final-year project in Computer Science" },
    ],
  },
  {
    id: "backend",
    title: "Backend & Systems",
    blurb: "The part users never see: APIs, data and the machine underneath.",
    skills: [
      { name: "Firebase", match: "firebase" },
      { name: "Laravel", match: "laravel" },
      { name: "Node", match: "node" },
      { name: "Linux", hint: "What I work in every day, and what ShellDeck teaches" },
      { name: "SQLite", match: "sqlite" },
    ],
  },
];

export const toolboxCategories = [
  { id: "mobile", label: "Mobile" },
  { id: "web", label: "Web" },
  { id: "backend", label: "Backend" },
  { id: "tools", label: "Tools" },
] as const;

export type ToolboxId = (typeof toolboxCategories)[number]["id"];

export const toolbox: Record<ToolboxId, { name: string; level: Level }[]> = {
  mobile: [
    { name: "React Native", level: "core" }, { name: "Expo", level: "core" }, { name: "TypeScript", level: "core" }, { name: "NativeWind", level: "core" }, { name: "React Navigation", level: "working" }, { name: "Android", level: "working" }, { name: "Kotlin", level: "working" }, { name: "Mobile UI/UX", level: "core" }, { name: "App Performance", level: "working" }, { name: "Firebase", level: "working" },
  ],
  web: [
    { name: "React", level: "core" }, { name: "Next.js", level: "working" }, { name: "TypeScript", level: "core" }, { name: "JavaScript", level: "core" }, { name: "Tailwind CSS", level: "core" }, { name: "HTML / CSS", level: "core" }, { name: "Laravel", level: "working" }, { name: "PHP", level: "working" },
  ],
  backend: [
    { name: "Node.js", level: "working" }, { name: "REST APIs", level: "core" }, { name: "Laravel", level: "working" }, { name: "FastAPI", level: "working" }, { name: "Python", level: "working" }, { name: "MySQL", level: "working" }, { name: "SQLite", level: "core" }, { name: "Firebase", level: "working" }, { name: "Supabase", level: "working" },
  ],
  tools: [
    { name: "Git", level: "core" }, { name: "GitHub", level: "core" }, { name: "Linux", level: "core" }, { name: "Docker", level: "working" }, { name: "VS Code", level: "core" }, { name: "Postman", level: "core" }, { name: "Figma", level: "working" }, { name: "NPM", level: "core" }, { name: "Bash", level: "working" }, { name: "Android Studio", level: "working" },
  ],
};
