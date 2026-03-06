import type { Metadata } from "next";
import { Noto_Serif_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ExperienceProvider } from "@/components/providers/ExperienceProvider";
import { SmoothScroll } from "@/components/SmoothScroll";

const display = Noto_Serif_Display({
  variable: "--font-display",
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  weight: ["400", "500", "600", "700"],
});

const sans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin", "latin-ext", "cyrillic-ext"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Albina Center",
  description:
    "A cinematic, multi-language booking experience for Perron Rigot waxing studios in Astana and Pavlodar.",
  icons: {
    icon: "/albina_logo_traced_v2.svg",
    shortcut: "/albina_logo_traced_v2.svg",
    apple: "/Logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${sans.variable} antialiased`}>
        <SmoothScroll />
        <ExperienceProvider>{children}</ExperienceProvider>
      </body>
    </html>
  );
}
