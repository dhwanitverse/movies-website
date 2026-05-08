import type { Metadata } from "next";
import { Inter, Bebas_Neue } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

export const metadata: Metadata = {
  title: "StreamVault – Unlimited Movies, Shows & More",
  description:
    "Watch thousands of movies and TV shows online. Stream on any device. Cancel anytime.",
  keywords: ["streaming", "movies", "TV shows", "online video", "StreamVault"],
  openGraph: {
    title: "StreamVault",
    description: "Unlimited movies, shows, and more.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${bebasNeue.variable} h-full antialiased`}
    >
      <body
        style={{ fontFamily: "var(--font-inter, Inter, 'Helvetica Neue', Arial, sans-serif)" }}
        className="min-h-full flex flex-col"
      >
        {children}
      </body>
    </html>
  );
}
