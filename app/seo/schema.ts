export const PRIMARY_SITE_URL = "https://al9wel.netlify.app";
export const SECONDARY_SITE_URL = "https://al9wel.vercel.app";

/**
 * Resolves the active deployment origin for relative social-card assets
 * (supports both Netlify primary and Vercel mirror deployments seamlessly),
 * while keeping PRIMARY_SITE_URL as the single canonical authority.
 */
export function getDeploymentBaseUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, "");
  }
  if (process.env.VERCEL_ENV === "production") {
    return SECONDARY_SITE_URL;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return PRIMARY_SITE_URL;
}

export const PERSON_ALTERNATE_NAMES = [
  "Salem Ahmed Saeed Alswil",
  "Salem Ahmed Saeed Alsawil",
  "Salem Ahmed Alswil",
  "Salem Ahmed Alsawil",
  "Salem Alswil",
  "Salem Alsawil",
  "Salem Ahmed",
  "Alswil",
  "Alsawil",
  "al9wel",
  "AL9WEL",
  "سالم احمد سعيد الصويل",
  "سالم أحمد سعيد الصويل",
  "سالم احمد الصويل",
  "سالم أحمد الصويل",
  "سالم الصويل",
  "سالم احمد سعيد",
  "سالم أحمد سعيد",
  "سالم احمد",
  "سالم أحمد",
  "الصويل",
] as const;

export const SOCIAL_PROFILES = [
  "https://github.com/al9wel",
  "https://www.linkedin.com/in/al9wel/",
  "https://wa.me/967736584524",
  PRIMARY_SITE_URL,
  SECONDARY_SITE_URL,
] as const;

export const KNOWS_ABOUT_TOPICS = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "Frontend Development",
  "Web Development",
  "Software Engineering",
  "HTML5",
  "CSS3",
  "Framer Motion",
  "Shadcn UI",
  "Redux Toolkit",
  "TanStack React Query",
  "React Router",
  "Vite",
  "Supabase",
  "Clerk Authentication",
  "i18next Localization",
  "Responsive UI/UX Design",
  "Node.js",
  "Express.js",
  "Git & GitHub",
] as const;

export const FEATURED_PROJECTS_SCHEMA = [
  {
    name: "Wadi Al-Ain Organization",
    url: "https://github.com/al9wel/wadi-alain-organization",
    codeRepository: "https://github.com/al9wel/wadi-alain-organization",
    description:
      "Internal Arabic RTL archiving and organizational management SPA built for Wadi Al-Ain Organization for Community Development using React, TypeScript, Vite, Shadcn UI, TanStack Query, and Zustand.",
    programmingLanguage: ["TypeScript", "React"],
  },
  {
    name: "Files Archive & Tax Services System",
    url: "https://file-archiving-and-taxpayer-service.vercel.app",
    codeRepository:
      "https://github.com/al9wel/File-Archiving-and-Taxpayer-Services-System",
    description:
      "Enterprise document archiving and taxpayer workflow web application developed for the Hadramout Coast Tax Office using React, Vite, Shadcn UI, React Router, and TanStack Query.",
    programmingLanguage: ["JavaScript", "React"],
  },
  {
    name: "AL9WEL Creative Developer Portfolio",
    url: PRIMARY_SITE_URL,
    codeRepository: "https://github.com/al9wel/Portflio",
    description:
      "Editorial kinetic portfolio website built with Next.js, TypeScript, Tailwind CSS, and Motion, deployed on Netlify and Vercel.",
    programmingLanguage: ["TypeScript", "Next.js", "React"],
  },
  {
    name: "Midad Platform",
    url: "https://tech-speakers-learning-platform.vercel.app",
    codeRepository:
      "https://github.com/al9wel/Tech-Speakers-Learning-Platform",
    description:
      "Yemeni Arabic RTL educational platform connecting students, teachers, supervisors, counselors, and admins with AI-powered study assistants built using Next.js, TypeScript, Supabase, Tailwind CSS, and Google Gemini.",
    programmingLanguage: ["TypeScript", "Next.js", "React"],
  },
  {
    name: "Wasl - EvanCode Task",
    url: "https://evan-code-task-56-al9wel.vercel.app/",
    codeRepository: "https://github.com/al9wel/EvanCode-Task-56-al9wel",
    description:
      "Modern Arabic RTL delivery order tracking dashboard built with React, TypeScript, Vite, Tailwind CSS, Shadcn UI, TanStack Query, TanStack Table, and Recharts.",
    programmingLanguage: ["TypeScript", "React"],
  },
  {
    name: "Alkhair Retail Management System",
    url: "https://al9wel-8.vercel.app/",
    codeRepository: "https://github.com/al9wel/alkhair",
    description:
      "Modern retail management dashboard built with Next.js, Shadcn UI, Clerk role-based authentication, and Redux Toolkit for tracking sales, expenses, debts, and reports.",
    programmingLanguage: ["JavaScript", "Next.js", "React"],
  },
  {
    name: "Hadramedia News Platform",
    url: "https://hadramedia.vercel.app",
    codeRepository: "https://github.com/al9wel/Hadramedia",
    description:
      "Dynamic digital news platform and content management dashboard built with React, Vite, Tailwind CSS, and Supabase.",
    programmingLanguage: ["JavaScript", "React"],
  },
  {
    name: "Multilingual Weather App",
    url: "https://al9wel-7.vercel.app/",
    codeRepository: "https://github.com/al9wel/WeatherApp",
    description:
      "Responsive Arabic/English weather application built with React, Redux Toolkit, Tailwind CSS, and i18next powered by the OpenWeather API.",
    programmingLanguage: ["JavaScript", "React"],
  },
  {
    name: "Animated Landing Page",
    url: "https://al9wel-6.vercel.app/",
    codeRepository: "https://github.com/al9wel/Animated-Landing-Page",
    description:
      "Interactive React landing page exploring motion choreography with Framer Motion, Tailwind CSS, and Vite.",
    programmingLanguage: ["JavaScript", "React"],
  },
  {
    name: "Tawasol Social Media Web App",
    url: "https://al9wel-4.vercel.app/",
    codeRepository: "https://github.com/al9wel/Tawasol",
    description:
      "Interactive social feed application supporting authentication, live post publishing, and comments using JavaScript, HTML5, and Tailwind CSS.",
    programmingLanguage: ["JavaScript", "HTML5", "Tailwind CSS"],
  },
  {
    name: "Yemen Prayer Times Web App",
    url: "https://al9wel-3.vercel.app/",
    codeRepository: "https://github.com/al9wel/Parayer-Times",
    description:
      "Daily prayer timings web application covering Yemeni governorates including Aden, Hadhramaut, Sana'a, and Taiz.",
    programmingLanguage: ["JavaScript", "HTML5", "CSS3"],
  },
] as const;

export const structuredDataGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ImageObject",
      "@id": `${PRIMARY_SITE_URL}/#primaryimage`,
      url: `${PRIMARY_SITE_URL}/portflio.png`,
      contentUrl: `${PRIMARY_SITE_URL}/portflio.png`,
      width: 1200,
      height: 630,
      caption:
        "Salem Ahmed Saeed Alsawil (al9wel) — Frontend Developer Portfolio",
    },
    {
      "@type": "Person",
      "@id": `${PRIMARY_SITE_URL}/#person`,
      name: "Salem Ahmed Alsawil",
      givenName: "Salem",
      additionalName: "Ahmed Saeed",
      familyName: "Alsawil",
      identifier: "al9wel",
      alternateName: [...PERSON_ALTERNATE_NAMES],
      jobTitle: ["Frontend Developer", "مطور واجهات أمامية"],
      description:
        "Salem Ahmed Saeed Alsawil (also spelled Salem Ahmed Saeed Alswil, known online as al9wel / سالم احمد سعيد الصويل) is a Yemeni Frontend Developer specializing in React, Next.js, TypeScript, Tailwind CSS, interactive motion design, and modern web applications.",
      nationality: {
        "@type": "Country",
        name: "Yemen",
      },
      address: {
        "@type": "PostalAddress",
        addressCountry: "YE",
        addressRegion: "Hadramout",
        addressLocality: "Al-Mukalla",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Al-Rayan University",
        alternateName: ["Alryan University", "جامعة الريان"],
        address: {
          "@type": "PostalAddress",
          addressCountry: "YE",
        },
      },
      hasOccupation: {
        "@type": "Occupation",
        name: "Frontend Developer",
        occupationalCategory: "15-1254.00",
        skills:
          "React, Next.js, TypeScript, JavaScript, Tailwind CSS, Framer Motion, Redux Toolkit, TanStack React Query, Shadcn UI",
      },
      knowsLanguage: ["en", "ar"],
      email: "mailto:sa.al9wel@gmail.com",
      telephone: "+967736584524",
      url: PRIMARY_SITE_URL,
      image: {
        "@id": `${PRIMARY_SITE_URL}/#primaryimage`,
      },
      mainEntityOfPage: {
        "@id": `${PRIMARY_SITE_URL}/#webpage`,
      },
      sameAs: [...SOCIAL_PROFILES],
      knowsAbout: [...KNOWS_ABOUT_TOPICS],
    },
    {
      "@type": "WebSite",
      "@id": `${PRIMARY_SITE_URL}/#website`,
      url: PRIMARY_SITE_URL,
      sameAs: [SECONDARY_SITE_URL],
      name: "Salem Ahmed Alsawil (al9wel) | Frontend Developer",
      alternateName: [
        "Salem Ahmed Alsawil Portfolio",
        "Salem Ahmed Alswil Portfolio",
        "AL9WEL Portfolio",
        "al9wel",
        "سالم احمد سعيد الصويل - مطور واجهات أمامية",
        "سالم الصويل",
      ],
      description:
        "Official portfolio of Salem Ahmed Saeed Alsawil (al9wel), Frontend Developer specializing in React, Next.js, TypeScript, and Tailwind CSS.",
      publisher: {
        "@id": `${PRIMARY_SITE_URL}/#person`,
      },
      author: {
        "@id": `${PRIMARY_SITE_URL}/#person`,
      },
      inLanguage: ["en", "ar"],
    },
    {
      "@type": ["ProfilePage", "WebPage"],
      "@id": `${PRIMARY_SITE_URL}/#webpage`,
      url: PRIMARY_SITE_URL,
      name: "Salem Ahmed Alsawil (al9wel) | Frontend Developer",
      description:
        "Portfolio, skills, and frontend engineering projects of Salem Ahmed Saeed Alsawil (Salem Alswil / al9wel / سالم احمد سعيد الصويل), Frontend Developer from Yemen.",
      isPartOf: {
        "@id": `${PRIMARY_SITE_URL}/#website`,
      },
      mainEntity: {
        "@id": `${PRIMARY_SITE_URL}/#person`,
      },
      about: {
        "@id": `${PRIMARY_SITE_URL}/#person`,
      },
      primaryImageOfPage: {
        "@id": `${PRIMARY_SITE_URL}/#primaryimage`,
      },
      hasPart: {
        "@id": `${PRIMARY_SITE_URL}/#projects`,
      },
      inLanguage: "en",
    },
    {
      "@type": "ItemList",
      "@id": `${PRIMARY_SITE_URL}/#projects`,
      name: "Featured Frontend Development Projects by Salem Ahmed Alsawil (al9wel)",
      numberOfItems: FEATURED_PROJECTS_SCHEMA.length,
      itemListElement: FEATURED_PROJECTS_SCHEMA.map((project, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "SoftwareSourceCode",
          name: project.name,
          url: project.url,
          codeRepository: project.codeRepository,
          description: project.description,
          programmingLanguage: [...project.programmingLanguage],
          author: {
            "@id": `${PRIMARY_SITE_URL}/#person`,
          },
        },
      })),
    },
  ],
};
