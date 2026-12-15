import type { Job } from "@/types/project";

export const SITE_URL = "https://www.vageesh.in";
// Stored reversed and assembled on click, so the address never appears whole in the HTML or JS.
const MAILBOX = "moc.liamg@5002nghseegav";
export const email = () => [...MAILBOX].reverse().join("");
export const RESUME = "/files/Resume.pdf";

export const links = [
  { label: "GitHub", handle: "cryskram", href: "https://github.com/cryskram" },
  {
    label: "LinkedIn",
    handle: "vageeshgn",
    href: "https://linkedin.com/in/vageeshgn",
  },
];

export const sections = [
  { id: "log", title: "Log" },
  { id: "about", title: "About" },
  { id: "orbit", title: "Orbit" },
  { id: "stack", title: "Stack" },
  { id: "contact", title: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

export const jobs: Job[] = [
  {
    id: "tapinvest",
    org: "TapInvest",
    role: "Backend engineering intern, then SRE intern",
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
