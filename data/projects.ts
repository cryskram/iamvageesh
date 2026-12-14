import type { ArchivedProject, Project } from "@/types/project";

const gh = (repo: string) => `https://github.com/cryskram/${repo}`;

export const projects: Project[] = [
  {
    name: "bastionZero",
    area: "Infrastructure",
    summary:
      "A DevOps lab: one small Go service taken from commit to production with Terraform, Ansible and Kubernetes.",
    details: [
      "opsbeacon, a Go uptime monitor backed by SQLite, is the workload.",
      "Terraform modules for the network, a locked remote state backend and the app stack (SQS with a dead-letter queue, Secrets Manager, SSM, IAM), aimed at a local AWS emulator for staging and production.",
      "Staging and production run side by side; every production recipe asks you to type the environment name first.",
    ],
    stack: ["Terraform", "Ansible", "Kubernetes", "Go", "Docker", "Nix"],
    repo: gh("bastionzero"),
    inProgress: true,
  },
  {
    name: "Orbit",
    area: "Infrastructure",
    summary:
      "A self-hosted deployment platform: push from Git, get a container at <service>.vageesh.in on my own VM.",
    details: [
      "Request path: Cloudflare edge, Cloudflare Tunnel, Traefik, then the container. No open inbound ports on the VM.",
      "vageesh.in already runs on Cloudflare with DNSSEC; the VM is defined in Terraform and waiting on its first plan.",
    ],
    stack: ["Go", "Terraform", "Docker", "Traefik", "Cloudflare"],
    repo: gh("orbit"),
    inProgress: true,
  },
  {
    name: "kiln-nix",
    area: "Infrastructure",
    summary:
      "My workstation as code: a reproducible NixOS desktop and developer environment, rebuilt from one Git repo.",
    details: [
      "Clone and rebuild on compatible hardware to get the same machine back, down to wallpapers pinned by hash.",
      "Theme tokens live in one Nix file, so the palette is swappable across every app at once.",
    ],
    stack: ["Nix", "NixOS", "devenv"],
    repo: gh("kiln-nix"),
  },
  {
    name: "VeriDB",
    area: "Backend",
    summary:
      "A policy-controlled PostgreSQL server for AI coding agents, speaking the Model Context Protocol.",
    details: [
      "One YAML file decides which databases an agent can reach, which tools exist, what each database permits, what gets redacted and where every call is audited.",
      "New engines only implement a driver interface.",
    ],
    stack: ["Go", "PostgreSQL", "MCP"],
    repo: gh("veridb"),
  },
  {
    name: "Relith",
    area: "Backend",
    summary:
      "A local-first context engine: one SQLite index serves code search, symbols, references and a dependency graph to every AI coding tool.",
    details: [
      "Ships as a single self-contained binary; Docker is optional and your code never leaves the machine.",
    ],
    stack: ["Go", "SQLite", "MCP"],
    repo: gh("relith"),
  },
  {
    name: "Hercules",
    area: "Backend",
    summary:
      "A REST API for corporate bond listings and wishlists, in layered Go: handlers, services, repositories.",
    stack: ["Go", "Gin", "GORM", "PostgreSQL", "golang-migrate"],
    repo: gh("hercules"),
  },
  {
    name: "EchoSelf",
    area: "Backend",
    summary:
      "FastAPI services for AI image and audio generation, containerised with Docker.",
    details: [
      "Faster inference and CDN-backed asset delivery cut end-to-end generation time by 30%.",
    ],
    stack: ["Python", "FastAPI", "Docker", "Next.js"],
    repo: gh("echoself"),
  },
  {
    name: "Circulet",
    area: "Web",
    summary:
      "A campus marketplace for buying, selling and renting used items, with Google sign-in, roles and moderation.",
    details: [
      "Trimmed over-fetching GraphQL resolvers and added composite indexes, cutting query time by 40%.",
    ],
    stack: ["Next.js", "GraphQL", "PostgreSQL", "Cloudinary"],
    repo: gh("circulet"),
    live: "https://circulet.vercel.app/",
  },
  {
    name: "CommitFM",
    area: "Web",
    summary:
      "Turns a year of GitHub commits into a song, and the year itself into a vinyl you can scratch.",
    stack: ["TypeScript", "Web Audio"],
    repo: gh("commitfm"),
  },
];

export const archive: ArchivedProject[] = [
  {
    name: "CampusWave",
    summary: "Club and event platform used by 1,000+ students",
    stack: "Flutter, Firestore",
  },
  {
    name: "BMSCE IEEE CS",
    summary: "Chapter website with event management",
    stack: "Next.js, GraphQL, MongoDB",
    repo: "https://github.com/BMSCE-IEEE-CS/bmsceieeecs",
    live: "https://www.bmsceieeecs.in/",
  },
  {
    name: "TechX Bangalore 2024",
    summary: "Event website",
    stack: "Next.js",
    live: "https://techx-website-new.vercel.app/",
  },
  {
    name: "DiscoGen",
    summary: "Generates Discord bots from a few prompts",
    stack: "JavaScript, npm",
    repo: "https://github.com/Discogen/discogen",
    live: "https://www.npmjs.com/package/discogen",
  },
  {
    name: "Bilobe",
    summary: "A toy programming language",
    stack: "C++, CMake",
    repo: gh("bilobe"),
  },
];
