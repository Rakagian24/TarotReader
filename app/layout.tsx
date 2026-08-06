import type { Metadata } from "next";
import { Cinzel, Inter } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Tarot Reader Bandung — Konsultasi Tarot Online",
    template: "%s | Tarot Reader Bandung",
  },
  description:
    "Platform konsultasi dan pembacaan tarot online profesional. Temukan reader terpercaya, booking sesi, dan dapatkan insight mendalam untuk perjalanan hidup Anda.",
  keywords: ["tarot", "tarot reader", "konsultasi tarot", "tarot online", "bandung", "ramalan"],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Tarot Reader Bandung",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${cinzel.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
