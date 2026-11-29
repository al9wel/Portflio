import { metadata } from "./metadata";
import { structuredDataGraph } from "./seo/schema";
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

export { metadata };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="geo.region" content="YE" />
        <meta name="geo.placename" content="Aden" />
        <meta name="geo.position" content="12.7855;45.0187" />
        <meta name="ICBM" content="12.7855,45.0187" />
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
      </body>
    </html>
  );
}
