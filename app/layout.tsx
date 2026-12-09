import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Pinyon_Script,
  Plus_Jakarta_Sans,
  Cinzel,
} from "next/font/google";
import "./globals.css";
import { WEDDING_DATA } from "../utils/weddingData";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const pinyonScript = Pinyon_Script({
  variable: "--font-pinyon",
  weight: ["400"],
  subsets: ["latin"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://meliwedding.vercel.app"
  ),
  title: `The Wedding of ${WEDDING_DATA.coupleShort}`,
  description: `Undangan Pernikahan ${WEDDING_DATA.coupleShort} — Save the Date, ${WEDDING_DATA.events.akad.dayDate}`,
  openGraph: {
    title: `The Wedding of ${WEDDING_DATA.coupleShort}`,
    description: `Undangan Pernikahan ${WEDDING_DATA.coupleShort} — Save the Date, ${WEDDING_DATA.events.akad.dayDate}`,
    type: "website",
  },
  icons: {
    icon: [
      { url: "/icon.png?v=4", sizes: "192x192", type: "image/png" },
      { url: "/favicon.ico?v=4", sizes: "any" },
    ],
    shortcut: ["/favicon.ico?v=4"],
    apple: [{ url: "/apple-icon.png?v=4", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${cormorant.variable} ${pinyonScript.variable} ${plusJakarta.variable} ${cinzel.variable} antialiased overflow-x-clip scroll-smooth`}
    >
      <body className="min-h-dvh bg-[#edece5] text-[#3a1f24] flex flex-col font-jakarta overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
