// Mirrors the roadmap in cryskram/orbit. Update both together.
export const roadmap: {
  id: string;
  title: string;
  status: "done" | "now" | "next";
}[] = [
  { id: "M0", title: "Repository, Nix shell, CLI skeleton", status: "done" },
  { id: "M1", title: "vageesh.in on Cloudflare, with DNSSEC", status: "done" },
  { id: "M1.5", title: "Cloudflare as code", status: "now" },
  { id: "M2", title: "The server: a VPS, in Terraform", status: "next" },
  { id: "M3", title: "Tunnel and Traefik ingress", status: "next" },
  { id: "M4", title: "orbit CLI: init, doctor, version", status: "next" },
  { id: "M5", title: "Container lifecycle and health checks", status: "next" },
  { id: "M6", title: "Hostnames and routes", status: "next" },
  { id: "M7", title: "Deploy from Git", status: "next" },
  { id: "M8", title: "Logs, history, rollback, volumes", status: "next" },
  { id: "M9", title: "First tagged release", status: "next" },
];
