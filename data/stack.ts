import { projects } from "./projects";
import { jobs } from "./site";

// Ordered from what users touch down to the metal.
export const layers = [
  { name: "Product", tools: ["Next.js", "React", "Flutter"] },
  {
    name: "Services",
    tools: ["Go", "Python", "TypeScript", "Dart", "FastAPI", "GraphQL", "MCP"],
  },
  { name: "Models", tools: ["Transformers"] },
  {
    name: "Data",
    tools: ["PostgreSQL", "Redis", "MongoDB", "Kafka", "Firebase"],
  },
  { name: "Delivery", tools: ["Docker", "Kubernetes", "Traefik"] },
  {
    name: "Infrastructure",
    tools: ["Terraform", "Ansible", "AWS", "GCP", "Cloudflare"],
  },
  { name: "Machine", tools: ["Linux", "NixOS"] },
];

/** Anything that can vouch for a tool: a project or a job. */
export const evidence = [
  ...jobs.map((j) => ({
    id: j.id,
    name: j.org,
    kind: "job" as const,
    tools: j.tools,
  })),
  ...projects.map((p) => ({
    id: p.id,
    name: p.name,
    kind: "project" as const,
    tools: p.tools,
  })),
];

/** Fails the build if the stack claims a tool nothing uses, or a project names a tool the stack lacks. */
export function assertStackIsBacked() {
  const listed = new Set(layers.flatMap((l) => l.tools));
  const used = new Set(evidence.flatMap((e) => e.tools));
  const unbacked = [...listed].filter((t) => !used.has(t));
  const unlisted = [...used].filter((t) => !listed.has(t));
  if (unbacked.length || unlisted.length) {
    throw new Error(
      `Stack and evidence disagree. No evidence: ${unbacked.join(", ") || "none"}. Not in stack: ${unlisted.join(", ") || "none"}.`,
    );
  }
}
