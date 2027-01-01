import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Providers } from "@/components/site/providers";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { PageTransition } from "@/components/site/page-transition";
import { CommandPalette } from "@/components/site/command-palette";
import { site } from "@/data/site";
import "./globals.css";

// The Vietnamese subset carries the dotted letters Yoruba uses (ẹ, ọ).
const hanken = Hanken_Grotesk({ subsets: ["latin", "latin-ext", "vietnamese"], variable: "--font-hanken", display: "swap" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin", "latin-ext", "vietnamese"], variable: "--font-bricolage", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.role}`, template: `%s · ${site.name}` },
  description: site.description,
  keywords: ["Mobile engineer", "React Native", "Expo", "TypeScript", "On-device machine learning", "Nigeria"],
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: `${site.name} | ${site.role}`,
    description: site.statement,
  },
  twitter: { card: "summary_large_image", creator: "@OlatejuOlamid10", title: `${site.name} | ${site.role}`, description: site.statement },
  icons: { apple: "/apple-icon.png" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F5F7" },
    { media: "(prefers-color-scheme: dark)", color: "#111014" },
  ],
  width: "device-width",
  initialScale: 1,
  // Draw edge-to-edge on notch / Dynamic Island iPhones; the header pads itself
  // with env(safe-area-inset-*) so nothing sits under the island or camera.
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${hanken.variable} ${bricolage.variable}`} suppressHydrationWarning>
      <body className="min-h-dvh overflow-x-clip pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
        <Providers>
          <CommandPalette />
          <Navbar />
          <main id="main" className="relative">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </Providers>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
