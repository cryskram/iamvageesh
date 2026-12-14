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

export const sections = [
  { id: "about", title: "About" },
  { id: "phoenix", title: "Phoenix" },
  { id: "orbit", title: "Where this is going" },
  { id: "work", title: "Work" },
  { id: "stack", title: "Stack" },
  { id: "experience", title: "Experience" },
  { id: "contact", title: "Contact" },
] as const;

export const jobs: Job[] = [
  {
    id: "tapinvest",
    org: "TapInvest",
    role: "Backend engineering intern",
    when: "Jul 2026 – now",
    points: [
      "Go services behind investments, payments and portfolio management, and the integrations with external financial systems.",
      "Built Phoenix, the team's staging platform: one command gives a developer a full copy of the product to test against.",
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
