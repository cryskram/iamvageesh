import type { Metadata } from "next";
import { Hubot_Sans } from "next/font/google";
import "./globals.css";
import CommandPalette from "@/components/CommandPalette";
import ThemeToggle, {
  splashScript,
  themeScript,
} from "@/components/ThemeToggle";
import { SITE_URL, links } from "@/data/site";

const hubot = Hubot_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-hubot",
});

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
      className={`${hubot.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: splashScript }} />
      </head>
      <body className="font-sans antialiased">
        <div className="splash" aria-hidden="true">
          <div className="text-ink-2 w-[min(34rem,calc(100vw-2.5rem))] font-mono text-xs leading-6 sm:text-sm">
            <p className="text-ink flex items-center gap-3">
              <span className="bg-accent ring-accent/25 h-2.5 w-2.5 shrink-0 rounded-full ring-4" />
              <span>
                <span className="text-ink-2">$ </span>
                <span className="splash-type">git clone vageesh.in</span>
              </span>
            </p>
            <div className="mt-2 pl-[1.375rem]">
              <p
                className="splash-line"
                style={{ "--d": "1.15s" } as React.CSSProperties}
              >
                Cloning into &apos;vageesh&apos;...
              </p>
              <p
                className="splash-line"
                style={{ "--d": "1.45s" } as React.CSSProperties}
              >
                remote: Enumerating objects: 2021, done.
              </p>
              <p
                className="splash-line"
                style={{ "--d": "1.75s" } as React.CSSProperties}
              >
                Receiving objects: <span className="splash-pct" />{" "}
                <span className="splash-bar" />
              </p>
              <p
                className="splash-line"
                style={{ "--d": "2.75s" } as React.CSSProperties}
              >
                Resolving deltas: 100% (bugs → features), done.
              </p>
              <p
                className="splash-line text-accent"
                style={{ "--d": "3.05s" } as React.CSSProperties}
              >
                HEAD is now at main. Everything is boring, as intended.
              </p>
            </div>
          </div>
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="focus:bg-paper focus:box sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        <header className="border-rule bg-paper-2/95 sticky top-0 z-30 border-b backdrop-blur">
          <div className="scroll-progress" aria-hidden="true" />
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
            <a href="#" className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="bg-accent ring-accent/25 h-2.5 w-2.5 rounded-full ring-4"
              />
              <span className="semi-wide font-semibold">vageesh.in</span>
            </a>
            <div className="flex shrink-0 items-center gap-2">
              <CommandPalette />
              <ThemeToggle />
            </div>
          </div>
        </header>

        <main id="main" className="mx-auto min-h-screen max-w-5xl">
          {children}
        </main>

        <footer className="border-rule text-ink-2 border-t">
          <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-x-6 gap-y-1 px-5 py-6 font-mono text-xs sm:px-8">
            <span>Vageesh G N, Bengaluru</span>
            <span>
              rev {rev}, built {drawn}
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
