import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Shell from "@/components/Shell";
import { event } from "@/data/event";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(event.site),
  title: {
    default: `${event.name} · Make What's Next · 29–30 January 2027`,
    template: `%s | ${event.name}`,
  },
  description: `${event.name} (${event.displayDate}) is a 24-hour engineering hackathon at ${event.college}, Surat. Student squads build working prototypes for real-world challenge tracks.`,
  keywords: [
    "SCETATHON",
    "SCETATHON 2.0",
    "SCET Surat Hackathon",
    "Sarvajanik University",
    "24 hour hackathon",
    "student hackathon 2027",
    "Gujarat engineering hackathon",
    "SCET",
  ],
  authors: [{ name: event.college, url: "https://scet.ac.in" }],
  openGraph: {
    type: "website",
    title: `${event.name} · Make What's Next · ${event.displayDate}`,
    description: event.hero,
    url: event.site,
    siteName: event.name,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${event.name} · ${event.displayDate}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${event.name} · Make What's Next · ${event.displayDate}`,
    description: event.hero,
    images: ["/opengraph-image"],
  },
  icons: {
    icon: [
      { url: "/favicon-96x96.png?v=202702", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png?v=202702", sizes: "192x192", type: "image/png" },
      { url: "/favicon.ico?v=202702", sizes: "any" },
    ],
    shortcut: "/favicon.ico?v=202702",
    apple: [
      { url: "/apple-touch-icon.png?v=202702", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest?v=202702",
  appleWebApp: {
    title: "SCETATHON 2.0",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#111210" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('scet_theme');
                  var theme = stored || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
                  document.documentElement.classList.remove('light', 'dark');
                  document.documentElement.classList.add(theme);
                  document.documentElement.setAttribute('data-theme', theme);
                  var themeColor = document.querySelector('meta[name="theme-color"]');
                  if (themeColor) themeColor.setAttribute('content', theme === 'dark' ? '#111210' : '#f4f1e7');
                } catch (e) {}
              })();
            `,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-ink text-paper font-body antialiased selection:bg-lime selection:text-[#171915]">
        <Shell>{children}</Shell>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
