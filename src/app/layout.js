import { Geist_Mono, Inter, Libre_Caslon_Text, Manrope } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import SiteShell from "@/components/SiteShell";
import "./styles/globals.css";

const manrope = Manrope({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const geistMono = Geist_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const caslon = Libre_Caslon_Text({
  weight: ["400"],
  style: ["italic"],
  subsets: ["latin"],
  variable: "--font-caslon",
  display: "swap",
});

export const metadata = {
  title: "Astroclub AU — Astronomy & Planetary Science Club | CEG, Anna University",
  description:
    "Official website of Astroclub AU at College of Engineering, Guindy (Anna University). Stargazing nights, Spaceweek events, student projects, monthly newsletters, and NASA APOD.",
  icons: {
    icon: [{ url: "/images/astrologo-circle.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} ${geistMono.variable} ${caslon.variable}`}
    >
      <body className="antialiased selection:bg-[#98c0ef] selection:text-[#05060f]">
        <SiteShell>{children}</SiteShell>
        <Analytics />
      </body>
    </html>
  );
}
