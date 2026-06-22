import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Financial Jack | CPA Firm — Corporate Tax, SALT & Nexus Advisory",
  description:
    "U.S. CPA firm specializing in corporate tax, individual tax, multi-state sales tax compliance (SALT), economic nexus analysis, and bookkeeping. Free consultation.",
  keywords: [
    "CPA firm USA",
    "corporate tax preparation",
    "individual tax return filing",
    "sales tax compliance services",
    "economic nexus analysis",
    "SALT compliance",
    "multi-state tax filing",
    "tax advisory services USA",
    "bookkeeping services USA",
    "business tax planning",
  ],
  openGraph: {
    title: "Financial Jack | CPA Firm — Corporate Tax, SALT & Nexus Advisory",
    description:
      "Strategic tax advisory for businesses and high-income individuals. Free consultation available.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
