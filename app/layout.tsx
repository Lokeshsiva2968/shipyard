import type { Metadata } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const bodyFont = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const displayFont = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ShipYard — Gear for the get-out-there",
  description: "Thoughtful outdoor essentials for open water, open trails, and open weekends.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bodyFont.variable} ${displayFont.variable}`}>
      <body>
        <header className="site-header">
          <div className="site-header__inner">
            <Link className="brand" href="/">
              <span className="brand__mark" aria-hidden="true">S</span>
              <span className="brand__name">ShipYard<span className="brand__period">.</span></span>
            </Link>
            <nav className="site-nav" aria-label="Main navigation">
              <Link href="/#collection">Shop</Link>
              <Link href="/#collection">Our picks</Link>
            </nav>
            <Link className="site-header__cta" href="/#collection">
              Explore gear <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="site-footer__inner">
            <Link className="brand brand--footer" href="/">
              <span className="brand__mark" aria-hidden="true">S</span>
              <span className="brand__name">ShipYard<span className="brand__period">.</span></span>
            </Link>
            <p>For wherever the weekend takes you.</p>
            <span>© ShipYard Supply Co.</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
