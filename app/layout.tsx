import { metadata } from "./metadata";
import { structuredDataGraph } from "./seo/schema";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

export { metadata };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="msvalidate.01" content="64A0DC2D9C282F67E60F21D87AB1D37A" />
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

      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
