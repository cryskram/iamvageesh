export interface Project {
  id: string;
  name: string;
  tier: "headline" | "selected" | "small" | "vision";
  summary: string;
  details?: string[];
  tools: string[];
  repo?: string;
  live?: string;
  note?: string;
}

export interface Job {
  id: string;
  org: string;
  role: string;
  when: string;
  points: string[];
  tools: string[];
}
