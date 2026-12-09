export const categories = ["AI & Data", "Automation", "Web Tool", "Service Innovation", "Process Improvement"] as const;
export type Category = typeof categories[number];
export const statuses = ["พร้อมใช้งาน", "ต้นแบบ / Beta"] as const;
export type Status = typeof statuses[number];

export type Demo =
  | { kind: "classifier"; example: string; rules: { label: string; keywords: string[] }[] }
  | { kind: "calculator"; defaults: [number, number, number] }
  | { kind: "scenario"; options: { label: string; steps: string[] }[] }
  | { kind: "external"; url: string; instructions: string; actionLabel?: string }
  | { kind: "checklist"; items: string[] };

export interface Innovation {
  slug: string;
  title: string;
  category: Category;
  status: Status;
  year?: number;
  description: string;
  problem: string;
  audience: string;
  outcome: string;
  team?: string;
  technologies: string[];
  resources?: { label: string; href: string }[];
  keywords: string[];
  demo: Demo;
}
