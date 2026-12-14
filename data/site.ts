import type { Job } from "@/types/project";

export const SITE_URL = "https://www.vageesh.in";
export const EMAIL = "vageeshgn2005@gmail.com";
export const RESUME = "/files/Resume.pdf";

export const links = [
  { label: "GitHub", handle: "cryskram", href: "https://github.com/cryskram" },
  {
    label: "LinkedIn",
    handle: "vageeshgn",
    href: "https://linkedin.com/in/vageeshgn",
  },
];

// Each section is a room on the floor plan (data/plan.ts holds the geometry).
export const sections = [
  {
    id: "about",
    title: "About",
    room: "Study",
    caption: "Who I am, in a few paragraphs.",
  },
  {
    id: "orbit",
    title: "What's next",
    room: "Drafting room",
    caption: "Orbit is on the table, half drawn.",
  },
  {
    id: "work",
    title: "Work",
    room: "Workshop",
    caption: "CommitFM on the bench, and everything else I've built.",
  },
  {
    id: "stack",
    title: "Stack",
    room: "Plant room",
    caption: "Every tool, and what it powers.",
  },
  {
    id: "experience",
    title: "Experience",
    room: "Archive",
    caption: "Where I've worked and studied.",
  },
  {
    id: "contact",
    title: "Contact",
    room: "Entrance",
    caption: "Come in, or leave a note.",
  },
] as const;

export type SectionId = (typeof sections)[number]["id"];

export const jobs: Job[] = [
  {
    id: "tapinvest",
    org: "TapInvest",
    role: "Backend engineering intern",
    when: "Jul 2026 – now",
    points: [
      "Go services behind investments, payments and portfolio management, and the integrations with external financial systems.",
      "Internal deploy tooling: a Go CLI and Ansible-built VMs that give each developer a full staging copy of the product.",
    ],
    tools: ["Go", "Kafka", "Docker", "Ansible", "Linux"],
  },
  {
    id: "samsung",
    org: "Samsung R&D Institute Bangalore",
    role: "Research intern",
    when: "Jan – Jul 2026",
    points: [
      "Trained named entity recognition models that find and anonymise personal data in enterprise datasets.",
      "Rebuilt the ingestion pipelines around them: 40% more throughput and far fewer failed runs.",
    ],
    tools: ["Python", "Transformers"],
  },
];

export const education = {
  org: "B.M.S. College of Engineering, Bengaluru",
  role: "B.E. in Artificial Intelligence and Machine Learning, CGPA 9.09",
  when: "2023 – 2027",
};
