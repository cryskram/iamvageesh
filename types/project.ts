export interface Project {
  id: string;
  name: string;
  summary: string;
  details?: string[];
  tools: string[];
  repo?: string;
  live?: string;
}

export interface Job {
  id: string;
  org: string;
  role: string;
  when: string;
  points: string[];
  tools: string[];
}
