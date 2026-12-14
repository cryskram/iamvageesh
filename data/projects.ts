import type { Project } from "@/types/project";

const gh = (repo: string) => `https://github.com/cryskram/${repo}`;

export const projects: Project[] = [
  {
    id: "commitfm",
    name: "CommitFM",
    tier: "headline",
    summary:
      "Turns a year on GitHub into a vinyl record you can play, scratch and share.",
    details: [
      "The song is generated in the browser from your commit history, so the same year always plays the same track.",
      "The whole site is a workstation: type commitfm spin @username in its terminal, or open the command palette.",
      "Built to survive a launch: Redis calls time out in 1.5 s instead of hanging, like counts are atomic, and builds take a lock.",
    ],
    tools: ["Next.js", "React", "TypeScript", "Redis", "MongoDB"],
    repo: gh("commitfm"),
    live: "https://commitfm.vercel.app",
  },
  {
    id: "phoenix",
    name: "Phoenix",
    tier: "selected",
    summary:
      "An internal staging platform: every developer deploys a full copy of the product with one command.",
    tools: ["Go", "Ansible", "Docker", "Traefik", "Kafka", "Linux"],
    note: "Private, built at work. Play with it above.",
  },
  {
    id: "orbit",
    name: "Orbit",
    tier: "vision",
    summary:
      "A self-hosted deployment platform: push from Git, get a container at <service>.vageesh.in on my own VM.",
    details: [
      "Requests go Cloudflare edge, Cloudflare Tunnel, Traefik, container. The VM keeps no inbound ports open.",
      "vageesh.in already runs on Cloudflare with DNSSEC; the VM is described in Terraform.",
    ],
    tools: ["Go", "Terraform", "Docker", "Traefik", "Cloudflare", "NixOS"],
    repo: gh("orbit"),
    note: "In progress",
  },
  {
    id: "veridb",
    name: "VeriDB",
    tier: "selected",
    summary:
      "Gives AI coding agents real PostgreSQL access while one YAML file stays in charge.",
    details: [
      "The file decides which databases are reachable, which tools exist, what each database permits, what gets redacted and where every call is audited.",
      "Speaks the Model Context Protocol, so any agent can use it. A new engine only implements a driver interface.",
    ],
    tools: ["Go", "PostgreSQL", "MCP"],
    repo: gh("veridb"),
  },
  {
    id: "relith",
    name: "Relith",
    tier: "selected",
    summary:
      "One local index of your code that every AI tool can query: search, symbols, references, dependency graph.",
    details: ["One self-contained binary. Your code never leaves the machine."],
    tools: ["Go", "MCP"],
    repo: gh("relith"),
  },
  {
    id: "kiln-nix",
    name: "kiln-nix",
    tier: "selected",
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
    tier: "selected",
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
    tier: "selected",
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
    tier: "selected",
    summary:
      "Clubs and departments post events and announcements; 1,000+ students read them.",
    tools: ["Flutter", "Dart", "Firebase"],
    note: "Private",
  },
  {
    id: "bastionzero",
    name: "bastionZero",
    tier: "small",
    summary:
      "Where I learn Terraform, Ansible and Kubernetes on a small Go service.",
    tools: ["Terraform", "Ansible", "Kubernetes", "AWS", "GCP", "Go"],
    repo: gh("bastionzero"),
  },
  {
    id: "discogen",
    name: "DiscoGen",
    tier: "small",
    summary: "An npm package that generates Discord bots from a few prompts.",
    tools: [],
    repo: "https://github.com/Discogen/discogen",
    live: "https://www.npmjs.com/package/discogen",
  },
  {
    id: "bilobe",
    name: "Bilobe",
    tier: "small",
    summary: "A toy programming language, in C++.",
    tools: [],
    repo: gh("bilobe"),
  },
  {
    id: "ieeecs",
    name: "BMSCE IEEE CS",
    tier: "small",
    summary: "The chapter's website, with event management.",
    tools: ["Next.js", "GraphQL", "MongoDB"],
    repo: "https://github.com/BMSCE-IEEE-CS/bmsceieeecs",
    live: "https://www.bmsceieeecs.in/",
  },
];
