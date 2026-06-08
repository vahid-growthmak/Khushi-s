import type { Metadata } from "next";
import { Forum } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const forum = Forum({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-forum",
  display: "swap",
});

const satoshi = localFont({
  src: [
    { path: "../fonts/Satoshi-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/Satoshi-Medium.woff2", weight: "500", style: "normal" },
    { path: "../fonts/Satoshi-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-satoshi",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.khushis.com"),
  title: "Khushi's — Scotland's Oldest Indian Restaurant | Edinburgh, Old Town",
  description:
    "Family-run since 1947, Khushi's is Scotland's oldest Indian restaurant — now back in Edinburgh's Old Town on Forrest Road. Reserve a table for tandoor, slow-cooked curries and a spice-led bar.",
  keywords: [
    "Khushi's",
    "Indian restaurant Edinburgh",
    "Scotland's oldest Indian restaurant",
    "Old Town Edinburgh dining",
    "Forrest Road restaurant",
    "book Indian restaurant Edinburgh",
  ],
  openGraph: {
    title: "Khushi's — Scotland's Oldest Indian Restaurant",
    description:
      "Family-run since 1947. Back near where it began, in Edinburgh's Old Town. Come hungry, leave happy.",
    type: "website",
    locale: "en_GB",
    siteName: "Khushi's Edinburgh",
  },
  icons: { icon: "/logo/khushis-circle-badge.png" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB" className={`${forum.variable} ${satoshi.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[var(--color-cream)] focus:px-5 focus:py-2 focus:text-[var(--color-ink)]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
