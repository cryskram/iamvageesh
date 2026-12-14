import type { Metadata } from "next";
import { Archivo, Azeret_Mono } from "next/font/google";
import "./globals.css";
import CommandPalette from "@/components/CommandPalette";
import CursorReadout from "@/components/CursorReadout";
import ThemeToggle, { themeScript } from "@/components/ThemeToggle";
import { SITE_URL, links } from "@/data/site";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});
const azeret = Azeret_Mono({ subsets: ["latin"], variable: "--font-azeret" });

const description =
  "Backend and platform engineer in Bengaluru. Go services, deploy platforms, Terraform, Ansible and Nix.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Vageesh G N, backend and platform engineer",
    template: "%s | Vageesh G N",
  },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Vageesh G N",
    description,
    url: SITE_URL,
    siteName: "Vageesh G N",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vageesh G N",
    description,
  },
  verification: { google: "w5AEpKTK4j7WT2iTr-uW4B__Q29_Vxk27xneiA4XahY" },
  keywords: [
    "Vageesh G N",
    "backend engineer",
    "DevOps",
    "Go",
    "Terraform",
    "Ansible",
    "Kubernetes",
    "Nix",
  ],
  authors: [{ name: "Vageesh G N", url: SITE_URL }],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Vageesh G N",
  url: SITE_URL,
  jobTitle: "Backend and platform engineer",
  sameAs: links.map((l) => l.href),
  knowsAbout: [
    "Go",
    "Terraform",
    "Ansible",
    "Kubernetes",
    "Docker",
    "Nix",
    "PostgreSQL",
    "AWS",
    "GCP",
  ],
};

const rev = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? "local";
const drawn = new Date().toLocaleDateString("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${azeret.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="focus:bg-ink focus:text-paper sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        <div className="border-ink relative mx-auto min-h-screen max-w-6xl sm:border-x">
          {[
            "-top-[7px] -left-[7px]",
            "-top-[7px] -right-[7px]",
            "-bottom-[7px] -left-[7px]",
            "-bottom-[7px] -right-[7px]",
          ].map((c) => (
            <span
              key={c}
              aria-hidden="true"
              className={`reg hidden sm:block ${c}`}
            />
          ))}
          <header className="border-ink bg-paper/90 sticky top-0 z-30 flex items-center justify-between border-b px-5 py-3 backdrop-blur sm:px-8">
            <a href="#" className="semi-wide font-semibold">
              vageesh.in
            </a>
            <div className="flex items-center gap-3">
              <CursorReadout />
              <CommandPalette />
              <ThemeToggle />
            </div>
          </header>

          <main id="main">{children}</main>

          {/* Title block, as in the corner of a drawing sheet. */}
          <footer className="border-ink grid grid-cols-2 border-t text-sm md:grid-cols-4">
            {[
              ["Drawn by", "Vageesh G N"],
              ["Location", "Bengaluru, India"],
              ["Revision", rev],
              ["Built", drawn],
            ].map(([k, v], i) => (
              <div
                key={k}
                className={`px-5 py-3 sm:px-8 ${i % 2 ? "border-l" : ""} ${i >= 2 ? "border-t md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""} border-ink`}
              >
                <p className="text-ink-2 text-xs">{k}</p>
                <p className={k === "Revision" ? "font-mono" : ""}>{v}</p>
              </div>
            ))}
          </footer>
        </div>
      </body>
    </html>
  );
}
