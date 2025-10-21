import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Inter } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Chibi-Chitra - Image to Anime 3D CAD Model",
  description: "Transform your photos into anime-styled 3D CAD models ready for 3D printing. AI-powered character generation and additive manufacturing.",
  keywords: ["Chibi-Chitra", "anime", "3D model", "CAD", "AI", "3D printing", "additive manufacturing", "character generation"],
  authors: [{ name: "Divyanshu Dev Awasthi & Khushi" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Chibi-Chitra - Image to Anime 3D CAD Model",
    description: "Transform your photos into anime-styled 3D CAD models ready for 3D printing",
    url: "https://chibi-chitra.com",
    siteName: "Chibi-Chitra",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chibi-Chitra - Image to Anime 3D CAD Model",
    description: "Transform your photos into anime-styled 3D CAD models ready for 3D printing",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
