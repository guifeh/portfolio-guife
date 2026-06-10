export const TECH_GROUPS: Record<string, string[]> = {
  Frontend: [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "HTML/CSS",
    "Tailwind CSS",
    "Vue.js",
  ],
  Backend: ["Node.js", ".NET / C#", "Python", "FastAPI", "Express.js", "NestJS"],
  Database: ["PostgreSQL", "SQLite", "MySQL", "MongoDB", "Redis"],
  "Cloud & Infra": ["Azure", "AWS", "Docker", "Kubernetes", "Vercel", "Railway"],
  "AI & Integrations": [
    "OpenAI",
    "Azure OpenAI",
    "Gemini AI",
    "RAG",
    "MCP",
    "LangChain",
  ],
  Other: ["Chrome Extension API", "REST API", "GraphQL", "WebSockets"],
};

const GROUP_COLORS: Record<string, string> = {
  Frontend: "bg-blue-50 text-blue-700 border-blue-200",
  Backend: "bg-green-50 text-green-700 border-green-200",
  Database: "bg-amber-50 text-amber-700 border-amber-200",
  "Cloud & Infra": "bg-purple-50 text-purple-700 border-purple-200",
  "AI & Integrations": "bg-rose-50 text-rose-700 border-rose-200",
  Other: "bg-gray-100 text-gray-700 border-gray-200",
};

export function techTagColor(tag: string): string {
  for (const [group, tags] of Object.entries(TECH_GROUPS)) {
    if (tags.includes(tag)) return GROUP_COLORS[group];
  }
  return GROUP_COLORS.Other;
}
