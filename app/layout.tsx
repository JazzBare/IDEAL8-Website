import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { LangProvider } from "@/lib/lang-context";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "IDEAL8 Group — Technology × Creative Solutions",
  description:
    "IDEAL8 Group — บริษัทชั้นนำด้าน System Integration, Studio Production และ Creative Content",
  metadataBase: new URL("https://ideal8.co.th"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" data-lang="th" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body>
        <LangProvider>
          <div className="page-frame">{children}</div>
        </LangProvider>
      </body>
    </html>
  );
}
