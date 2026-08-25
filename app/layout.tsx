import "./globals.css";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Radius — The AI-native workspace and chat assistant",
  description: "Context-aware chats, automated workflows, and frontier model integration in one unified workspace.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`h-full antialiased ${inter.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen bg-white font-sans">{children}</body>
    </html>
  );
}
