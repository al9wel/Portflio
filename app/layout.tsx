import { metadata } from "./metadata";
import { structuredDataGraph } from "./seo/schema";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export { metadata };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="geo.region" content="YE-HD" />
        <meta name="geo.placename" content="Al-Mukalla, Hadramout" />
        <meta name="geo.position" content="14.5425;49.1242" />
        <meta name="ICBM" content="14.5425, 49.1242" />
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="LLM-readable developer profile and project index"
        />

        <script
          id="ld-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredDataGraph),
          }}
        />
      </head>

      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
