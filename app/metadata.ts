import type { Metadata } from "next";
import {
  getDeploymentBaseUrl,
  PERSON_ALTERNATE_NAMES,
  PRIMARY_SITE_URL,
} from "./seo/schema";

const activeBaseUrl = getDeploymentBaseUrl();

export const metadata: Metadata = {
  metadataBase: new URL(activeBaseUrl),

  applicationName: "AL9WEL Portfolio",
  category: "technology",

  title: {
    default: "Salem Ahmed Alsawil (al9wel) | Frontend Developer",
    template: "%s | Salem Ahmed Alsawil (al9wel)",
  },

  description:
    "Salem Ahmed Saeed Alsawil (al9wel) is a Frontend Developer from Yemen specializing in React, Next.js, TypeScript, Tailwind CSS, and modern web applications.",

  keywords: [
    ...PERSON_ALTERNATE_NAMES,
    "مطور واجهات أمامية",
    "مطور فرونت اند",
    "Frontend Developer",
    "Frontend Developer Yemen",
    "React Developer",
    "React Developer Yemen",
    "Next.js Developer",
    "TypeScript Developer",
    "JavaScript Developer",
    "Web Developer",
    "Software Engineer",
    "Portfolio",
    "React",
    "Next.js",
    "Tailwind CSS",
    "Framer Motion",
  ],

  authors: [
    {
      name: "Salem Ahmed Saeed Alsawil",
      url: PRIMARY_SITE_URL,
    },
  ],

  creator: "Salem Ahmed Saeed Alsawil (al9wel)",
  publisher: "Salem Ahmed Alsawil",

  alternates: {
    canonical: PRIMARY_SITE_URL,
    languages: {
      "en-US": PRIMARY_SITE_URL,
      "x-default": PRIMARY_SITE_URL,
    },
  },

  openGraph: {
    title: "Salem Ahmed Alsawil (al9wel) | Frontend Developer",
    description:
      "Salem Ahmed Saeed Alsawil (al9wel) — Frontend Developer building fast, interactive web experiences with React, Next.js, TypeScript, and Tailwind CSS.",
    url: PRIMARY_SITE_URL,
    siteName: "Salem Ahmed Alsawil (al9wel) Portfolio",
    images: [
      {
        url: "/portflio.png",
        width: 1200,
        height: 630,
        alt: "Salem Ahmed Saeed Alsawil (al9wel) — Frontend Developer Portfolio",
      },
    ],
    locale: "en_US",
    alternateLocale: ["ar_YE"],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Salem Ahmed Alsawil (al9wel) | Frontend Developer",
    description:
      "Salem Ahmed Saeed Alsawil (al9wel) — Frontend Developer specializing in React, Next.js, TypeScript, and modern web applications.",
    images: [
      {
        url: "/portflio.png",
        alt: "Salem Ahmed Saeed Alsawil (al9wel) — Frontend Developer Portfolio",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};
