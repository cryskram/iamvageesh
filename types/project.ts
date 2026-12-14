export type Area = "Infrastructure" | "Backend" | "Web";

export interface Project {
  name: string;
  area: Area;
  summary: string;
  details?: string[];
  stack: string[];
  repo?: string;
  live?: string;
  inProgress?: boolean;
}

export interface ArchivedProject {
  name: string;
  summary: string;
  stack: string;
  repo?: string;
  live?: string;
}
