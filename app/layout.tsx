import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Luvia | Know Your Soil",
  description: "AI-driven Agriculture Innovation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="bg-gray-100 min-h-screen flex items-center justify-center antialiased">
        
        {/* Mobile App Wrapper: This makes it look like a phone on desktop screens */}
        <main className="w-full sm:max-w-[400px] h-[100dvh] sm:h-[850px] bg-white sm:rounded-[3rem] sm:shadow-2xl sm:border-[8px] sm:border-gray-800 overflow-hidden relative flex flex-col">
          {children}
        </main>

      </body>
    </html>
  );
}