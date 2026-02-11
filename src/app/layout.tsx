import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fetisha12.com"),
  title: "Engineer. Designer. Builder. | Portfolio",
  description: "Multidisciplinary engineer and designer specializing in construction engineering and modern web development. Building structures, brands, and digital products.",
  keywords: ["Engineer", "Designer", "Builder", "Construction Engineering", "Web Development", "3D Portfolio", "React", "Next.js"],
  authors: [{ name: "Bon" }],
  openGraph: {
    title: "Engineer. Designer. Builder. | Portfolio",
    description: "Portfolio of a multidisciplinary engineer and designer bridging physical construction with digital experiences.",
    url: "https://fetisha12.com",
    siteName: "Bon's Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Engineer. Designer. Builder. | Portfolio",
    description: "Multidisciplinary engineer and designer bridging physical construction with digital experiences.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} antialiased bg-black text-white min-h-screen`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
