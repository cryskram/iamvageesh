// The career as `git log --graph`, newest first. Subjects are mine; SHAs and `first` are each repo's real first commit,
// fetched once on 2026-12-15; dates are when the work started. Jobs and private work have no SHA.
export type Lane = 0 | 1 | 2;

export interface Commit {
  id: string;
  lane: Lane;
  date: string;
  subject: string;
  refs?: string[];
  sha?: string;
  first?: string; // the repo's real first commit message, shown with its SHA
  repo?: string;
  project?: string; // id in data/projects.ts, for summary, tools and links
  job?: string; // id in data/site.ts jobs
  added?: string[];
  open?: boolean;
  kind?: "merge" | "head";
}

export const LANES = ["main", "work", "projects"] as const;

// Graph drawing, shared by the hero and the log so their lanes line up.
export const NODE_Y = 25; // px from the top of a row to its node, level with the first text line
export const BEND = 26; // px a fork or merge curve takes to reach main
export const laneX = (l: number) => 11 + l * 20;
export const LANE_COLOR = ["bg-ink-2", "bg-link", "bg-done"]; // main, work, projects
export const LANE_STROKE = ["stroke-ink-2", "stroke-link", "stroke-done"];

export const log: Commit[] = [
  {
    id: "site",
    lane: 0,
    date: "Dec 2026",
    subject: "docs: rewrite vageesh.in as a git log",
    refs: ["HEAD -> main"],
    kind: "head",
    added: [
      "Commit subjects are my summaries. Each SHA is the repo's real first commit.",
      "No analytics, no cookies.",
    ],
  },
  {
    id: "nightjar",
    lane: 2,
    date: "Dec 2026",
    subject: "feat(nightjar): keep a night watch over my websites",
    refs: ["tag: on-watch"],
    sha: "82efb1d",
    first: "chore: scaffold compose stack, justfile and agent house rules",
    repo: "cryskram/nightjar",
    project: "nightjar",
  },
  {
    id: "orbit",
    lane: 2,
    date: "Dec 2026",
    subject: "feat(orbit): start a self-hosted personal cloud",
    refs: ["orbit", "draft"],
    sha: "e4e071d",
    first: "chore: initialize repository foundation",
    repo: "cryskram/orbit",
    project: "orbit",
  },
  {
    id: "commitfm",
    lane: 2,
    date: "Dec 2026",
    subject: "feat(commitfm): turn a year of commits into a record",
    refs: ["tag: now-playing"],
    sha: "c15126c",
    first: "chore: begin of project",
    repo: "cryskram/commitfm",
    project: "commitfm",
    open: true,
  },
  {
    id: "bastionzero",
    lane: 2,
    date: "Nov 2026",
    subject:
      "chore(lab): learn Terraform, Ansible and Kubernetes on a small Go service",
    sha: "c732886",
    first: "chore: initialize bastionzero",
    repo: "cryskram/bastionzero",
    project: "bastionzero",
  },
  {
    id: "veridb",
    lane: 2,
    date: "Oct 2026",
    subject: "feat(veridb): give AI agents a database with house rules",
    sha: "979cd8f",
    first: "feat: policy-controlled PostgreSQL MCP server with audit viewer",
    repo: "cryskram/veridb",
    project: "veridb",
  },
  {
    id: "tapinvest-sre",
    lane: 1,
    date: "Oct 2026",
    subject: "refactor(work): move to site reliability at TapInvest",
    refs: ["tapinvest"],
    added: ["Moved from backend to SRE after three months."],
  },
  {
    id: "kiln-nix",
    lane: 2,
    date: "Sep 2026",
    subject: "chore(nix): make my workstation reproducible",
    sha: "d3ade72",
    first: "chore: establish nix foundation",
    repo: "cryskram/kiln-nix",
    project: "kiln-nix",
  },
  {
    id: "relith",
    lane: 2,
    date: "Jul 2026",
    subject: "feat(relith): one code index for every AI tool",
    sha: "1c32514",
    first: "docs: add initial architecture idea",
    repo: "cryskram/relith",
    project: "relith",
  },
  {
    id: "tapinvest",
    lane: 1,
    date: "Jul 2026",
    subject: "feat(work): join TapInvest as a backend engineering intern",
    job: "tapinvest",
  },
  {
    id: "samsung-merge",
    lane: 0,
    date: "Jul 2026",
    subject: "Merge branch 'samsung-rnd'",
    kind: "merge",
    added: ["Six months of research, wrapped up in July 2026."],
  },
  {
    id: "echoself",
    lane: 2,
    date: "Jan 2026",
    subject: "feat(echoself): serve image and audio models behind FastAPI",
    sha: "4ef3be0",
    first: "begin: new project",
    repo: "cryskram/echoself",
    project: "echoself",
  },
  {
    id: "circulet",
    lane: 2,
    date: "Jan 2026",
    subject: "feat(circulet): a marketplace for campus hand-me-downs",
    sha: "50505df",
    first: "begin: start of project circulet",
    repo: "cryskram/circulet",
    project: "circulet",
  },
  {
    id: "samsung",
    lane: 1,
    date: "Jan 2026",
    subject:
      "feat(work): join Samsung R&D Institute Bangalore as a research intern",
    job: "samsung",
  },
  {
    id: "ieeecs",
    lane: 2,
    date: "Jun 2025",
    subject: "feat(ieee): build the chapter's website",
    sha: "a71262e",
    first: "Initial commit from Create Next App",
    repo: "BMSCE-IEEE-CS/bmsceieeecs",
    project: "ieeecs",
  },
  {
    id: "campuswave",
    lane: 2,
    date: "Feb 2024",
    subject: "feat(campuswave): events and announcements for 1,000+ students",
    project: "campuswave",
  },
  {
    id: "bmsce",
    lane: 0,
    date: "Aug 2023",
    subject: "feat: start a B.E. in AI and ML at BMSCE, Bengaluru",
    added: ["CGPA 9.02 / 10, graduating 2027."],
  },
  {
    id: "discogen",
    lane: 0,
    date: "Aug 2021",
    subject: "feat: publish DiscoGen, a Discord bot generator, to npm",
    sha: "dce3e08",
    first: "Initial commit",
    repo: "Discogen/discogen",
    project: "discogen",
  },
  {
    id: "bilobe",
    lane: 0,
    date: "Jun 2021",
    subject: "feat: write a toy programming language",
    sha: "26bf775",
    first: "Init Commit",
    repo: "cryskram/bilobe",
    project: "bilobe",
  },
];

/** Branch spans on the side lanes, as row indices: `tip` is the newest row, `base` the row it forked from main. */
export const branches = [
  { lane: 1 as Lane, tip: "tapinvest-sre", base: "tapinvest", merged: false },
  { lane: 1 as Lane, tip: "samsung-merge", base: "samsung", merged: true },
  { lane: 2 as Lane, tip: "nightjar", base: "campuswave", merged: false },
];
