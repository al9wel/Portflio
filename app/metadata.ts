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
    default: "Salem Ahmed Alswil (al9wel) | Frontend Developer",
    template: "%s | Salem Ahmed Alswil (al9wel)",
  },

  description:
    "Salem Ahmed Saeed Alswil (al9wel) is a Frontend Developer from Yemen specializing in React, Next.js, TypeScript, Tailwind CSS, and modern web applications.",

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
      name: "Salem Ahmed Saeed Alswil",
      url: PRIMARY_SITE_URL,
    },
  ],

  creator: "Salem Ahmed Saeed Alswil (al9wel)",
  publisher: "Salem Ahmed Alswil",

  alternates: {
    canonical: PRIMARY_SITE_URL,
    languages: {
      "en-US": PRIMARY_SITE_URL,
      "x-default": PRIMARY_SITE_URL,
    },
  },

  openGraph: {
    title: "Salem Ahmed Alswil (al9wel) | Frontend Developer",
    description:
      "Salem Ahmed Saeed Alswil (al9wel) — Frontend Developer building fast, interactive web experiences with React, Next.js, TypeScript, and Tailwind CSS.",
    url: PRIMARY_SITE_URL,
    siteName: "Salem Ahmed Alswil (al9wel) Portfolio",
    images: [
      {
        url: "/portflio.png",
        width: 1200,
        height: 630,
        alt: "Salem Ahmed Saeed Alswil (al9wel) — Frontend Developer Portfolio",
      },
    ],
    locale: "en_US",
    alternateLocale: ["ar_YE"],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Salem Ahmed Alswil (al9wel) | Frontend Developer",
    description:
      "Salem Ahmed Saeed Alswil (al9wel) — Frontend Developer specializing in React, Next.js, TypeScript, and modern web applications.",
    creator: "@al9wel1",
    site: "@al9wel1",
    images: [
      {
        url: "/portflio.png",
        alt: "Salem Ahmed Saeed Alswil (al9wel) — Frontend Developer Portfolio",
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
    apple: "/favicon.ico",
  },
};
