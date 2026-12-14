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
  { label: "X", handle: "gn_vageesh", href: "https://x.com/gn_vageesh" },
];

export const experience = [
  {
    org: "TapInvest",
    role: "Backend engineering intern",
    when: "Jul 2026 – now",
    points: [
      "Go services behind investments, payments and portfolio management: REST APIs and the business workflows behind them.",
      "Integrations with external financial systems, asynchronous event processing and service authentication across microservices.",
    ],
  },
  {
    org: "Samsung R&D Institute Bangalore",
    role: "Research intern",
    when: "Jan 2026 – now",
    points: [
      "Named entity recognition models that find and anonymise personal data in enterprise-scale datasets.",
      "Ingestion pipelines rebuilt for throughput: 40% more data per run, and far fewer failed runs through better error handling.",
    ],
  },
  {
    org: "B.M.S. College of Engineering",
    role: "B.E., Artificial Intelligence and Machine Learning",
    when: "2023 – 2027",
    points: ["CGPA 9.09 / 10."],
  },
];

export const stack: { area: string; tools: string }[] = [
  { area: "Infrastructure as code", tools: "Terraform, Ansible, Nix flakes" },
  { area: "Containers", tools: "Docker, Kubernetes (kind, Kustomize)" },
  {
    area: "Cloud and edge",
    tools: "AWS, GCP, Cloudflare (DNS, Tunnel), Vercel",
  },
  { area: "Checks", tools: "trivy, kubeconform, golangci-lint, just" },
  { area: "Languages", tools: "Go, Python, TypeScript, C++" },
  { area: "Services", tools: "Gin, GORM, FastAPI, GraphQL, Node.js, MCP" },
  { area: "Data", tools: "PostgreSQL, SQLite, Redis, MongoDB" },
  { area: "Daily driver", tools: "NixOS, Linux, Git" },
];

export const leadership = [
  {
    what: "Chairperson, IEEE Computer Society, BMSCE",
    when: "2025 – 26",
    note: "A 700-member chapter: hackathons, workshops, industry talks.",
  },
  {
    what: "Student core coordinator, Phase Shift",
    when: "2025",
    note: "Technical operations for a symposium of 10,000+ attendees.",
  },
  {
    what: "Web lead and AI co-lead, GDG BMSCE",
    when: "2024 – 25",
    note: "Sessions for 500+ students.",
  },
  {
    what: "Student leader, IEEE Signal Processing Society Bangalore",
    when: "2024 – now",
    note: "",
  },
];
