import type { Project } from "@/types/project";

const gh = (repo: string) => `https://github.com/cryskram/${repo}`;

export const projects: Project[] = [
  {
    id: "commitfm",
    name: "CommitFM",
    summary:
      "Turns a year on GitHub into a vinyl record you can play, scratch and share.",
    details: [
      "The song is generated in the browser from your commit history, so the same year always plays the same track.",
      "It has a terminal too: type commitfm spin @username.",
    ],
    tools: ["Next.js", "TypeScript", "Redis", "MongoDB"],
    repo: gh("commitfm"),
    live: "https://commitfm.vageesh.in",
  },
  {
    id: "nightjar",
    name: "Nightjar",
    summary:
      "A public status page for my websites, this one included, and the uptime monitor behind it.",
    details: [
      "It began as an experiment: 32 AI models, one feature each. The repo has the leaderboard, including the one that never wrote a line.",
      "I then moved the backend from Python to Go so it fits a small server: about 4 MB of memory per process when idle.",
      "It runs on its own VPS behind a Cloudflare Tunnel, apart from the sites it watches.",
    ],
    tools: ["Go", "PostgreSQL", "Docker", "Terraform", "Cloudflare"],
    repo: gh("nightjar"),
    live: "https://nightjar.vageesh.in",
  },
  {
    id: "orbit",
    name: "Orbit",
    summary:
      "My own small Heroku, still in progress: push from Git, get a container at <service>.vageesh.in.",
    details: [
      "The plan for a request: Cloudflare edge, Cloudflare Tunnel, Traefik, container. No inbound ports on the server.",
      "vageesh.in already runs on Cloudflare with DNSSEC, managed from Terraform.",
    ],
    tools: ["Go", "Terraform", "Docker", "Traefik", "Cloudflare", "NixOS"],
    repo: gh("orbit"),
  },
  {
    id: "veridb",
    name: "VeriDB",
    summary:
      "Lets AI coding agents query a real PostgreSQL database, within limits set in one YAML file.",
    details: [
      "The file sets which databases and tools are available, what gets redacted and where calls are logged.",
      "Speaks the Model Context Protocol, so any agent can use it. A new engine only implements a driver interface.",
    ],
    tools: ["Go", "PostgreSQL", "MCP"],
    repo: gh("veridb"),
  },
  {
    id: "relith",
    name: "Relith",
    summary:
      "One local index of your code that every AI tool can query: search, symbols, references, dependency graph.",
    details: ["One self-contained binary. Your code never leaves the machine."],
    tools: ["Go", "MCP"],
    repo: gh("relith"),
  },
  {
    id: "kiln-nix",
    name: "kiln-nix",
    summary:
      "My workstation as code. Clone the repo, rebuild, and get the same machine back.",
    details: [
      "Theme tokens live in one Nix file, so the palette changes across every app at once.",
    ],
    tools: ["NixOS", "Linux"],
    repo: gh("kiln-nix"),
  },
  {
    id: "echoself",
    name: "EchoSelf",
    summary:
      "Containerised FastAPI services for AI image and audio generation.",
    details: [
      "Faster inference and CDN-backed delivery cut end-to-end generation time by 30%.",
    ],
    tools: ["Python", "FastAPI", "Docker", "Next.js"],
    repo: gh("echoself"),
  },
  {
    id: "circulet",
    name: "Circulet",
    summary:
      "A campus marketplace for buying, selling and renting used things, with Google sign-in, roles and moderation.",
    details: [
      "Trimmed over-fetching GraphQL resolvers and added composite indexes: queries 40% faster.",
    ],
    tools: ["Next.js", "TypeScript", "GraphQL", "PostgreSQL"],
    repo: gh("circulet"),
    live: "https://circulet.vercel.app/",
  },
  {
    id: "campuswave",
    name: "CampusWave",
    summary:
      "Clubs and departments post events and announcements; 1,000+ students read them.",
    tools: ["Flutter", "Dart", "Firebase"],
  },
  {
    id: "bastionzero",
    name: "bastionZero",
    summary:
      "Where I learn Terraform, Ansible and Kubernetes on a small Go service.",
    tools: ["Terraform", "Ansible", "Kubernetes", "AWS", "GCP", "Go"],
    repo: gh("bastionzero"),
  },
  {
    id: "discogen",
    name: "DiscoGen",
    summary: "An npm package that generates Discord bots from a few prompts.",
    tools: [],
    repo: "https://github.com/Discogen/discogen",
    live: "https://www.npmjs.com/package/discogen",
  },
  {
    id: "bilobe",
    name: "Bilobe",
    summary: "A toy programming language, in C++.",
    tools: [],
    repo: gh("bilobe"),
  },
  {
    id: "ieeecs",
    name: "BMSCE IEEE CS",
    summary: "The chapter's website, with event management.",
    tools: ["Next.js", "GraphQL", "MongoDB"],
    repo: "https://github.com/BMSCE-IEEE-CS/bmsceieeecs",
    live: "https://www.bmsceieeecs.in/",
  },
];
