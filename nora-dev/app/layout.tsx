import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Nora Development — Discord Bot & Web Development",
    template: "%s | Nora Development",
  },
  description:
    "Advanced Discord bot development and modern website development. Founded June 2025.",
  applicationName: "Nora Development",
  keywords: [
    "Discord Bots",
    "Bot Development",
    "Website Development",
    "Next.js",
    "Nora Development",
  ],
  authors: [{ name: "Nora Development" }],
  creator: "Nora Development",
  publisher: "Nora Development",
  metadataBase: new URL("https://nora-dev.example.com"),
  themeColor: "#0a0b0f",
  icons: { icon: "/favicon.ico" },
  openGraph: {
    title: "Nora Development — Discord Bot & Web Development",
    description:
      "Advanced Discord bot development and modern website development.",
    type: "website",
    url: "https://nora-dev.example.com",
    siteName: "Nora Development",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nora Development",
    description:
      "Advanced Discord bot development and modern website development.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}>
        <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-black/30 border-b border-[--border]">
          <nav className="container mx-auto flex items-center justify-between px-4 py-3">
            <Link href="/" className="font-semibold tracking-tight text-lg">
              <span className="text-[--color-accent]">Nora</span> Development
            </Link>
            <div className="hidden md:flex gap-6 text-sm">
              <Link href="/services" className="hover:text-[--color-accent]">Services</Link>
              <Link href="/portfolio" className="hover:text-[--color-accent]">Portfolio</Link>
              <Link href="/pricing" className="hover:text-[--color-accent]">Pricing</Link>
              <Link href="/about" className="hover:text-[--color-accent]">About</Link>
              <Link href="/contact" className="hover:text-[--color-accent]">Contact</Link>
            </div>
            <Link href="/contact" className="btn-primary px-4 py-2 text-sm font-medium shadow-md">Get a Quote</Link>
          </nav>
        </header>
        <main className="container mx-auto px-4">{children}</main>
        <footer className="border-t border-[--border] mt-16">
          <div className="container mx-auto px-4 py-10 text-sm text-white/70 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="font-semibold text-white">Nora Development</div>
              <p className="mt-2 max-w-sm">Discord Bot Development and Website Development. Est. June 2025.</p>
            </div>
            <div>
              <div className="font-semibold text-white">Services</div>
              <ul className="mt-2 space-y-2">
                <li><Link href="/services/discord-bots" className="hover:text-[--color-accent]">Discord Bot Development</Link></li>
                <li><Link href="/services/websites" className="hover:text-[--color-accent]">Website Development</Link></li>
              </ul>
            </div>
            <div>
              <div className="font-semibold text-white">Company</div>
              <ul className="mt-2 space-y-2">
                <li><Link href="/about" className="hover:text-[--color-accent]">About</Link></li>
                <li><Link href="/contact" className="hover:text-[--color-accent]">Contact</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-[--border] py-4 text-center text-xs text-white/50">
            © {new Date().getFullYear()} Nora Development. All rights reserved.
          </div>
        </footer>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
