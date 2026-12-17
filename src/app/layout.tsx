import type { Metadata } from "next";
import {
  Caveat,
  Great_Vibes,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { birthdayConfig } from "@/data/birthday";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

const greatVibes = Great_Vibes({
  weight: "400",
  variable: "--font-great-vibes",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `Happy Birthday, ${birthdayConfig.recipientName}! 🎂`,
  description:
    "A special romantic pastel birthday website made with love.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${playfair.variable} ${caveat.variable} ${greatVibes.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FFF9F5] text-[#3D2430] selection:bg-rose-200 selection:text-rose-950">
        {children}
      </body>
    </html>
  );
}
