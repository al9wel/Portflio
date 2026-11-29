import SectionTitle from "../components/SectionTitle";
import {
  SiClerk,
  SiCss3,
  SiHtml5,
  SiI18Next,
  SiJavascript,
  SiNextdotjs,
  SiReact,
  SiReactquery,
  SiReactrouter,
  SiRedux,
  SiShadcnui,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import ProjectCard from "../components/ProjectCard";
import type { ProjectImageKey } from "../components/ProjectDetails";

type ProjectItem = {
  id: number;
  title: string;
  tech: React.ReactNode[];
  description: string;
  features: string[];
  color: string;
  githup: string;
  preview?: string;
  imageKey: ProjectImageKey;
};

const projects: ProjectItem[] = [
  {
    id: 11,
    title: "Wadi Al-Ain Organization",
    tech: [
      <SiReact key={1} className="size-6 sm:size-7" />,
      <SiTypescript key={2} className="size-6 sm:size-7" />,
      <SiVite key={3} className="size-6 sm:size-7" />,
      <SiShadcnui key={4} className="size-6 sm:size-7" />,
      <SiReactquery key={5} className="size-6 sm:size-7" />,
    ],
    description: `An internal archiving and organizational management SPA built for Wadi Al-Ain Organization for Community Development, featuring a full Arabic RTL interface for departments, employee lifecycle management, document attachments, and audit trails.`,
    features: [
      "Organizational & Employee Management – Manage administrative departments, user accounts, activation states, and first-login password onboarding.",
      "Document Attachments & Signed URLs – Upload, preview, and download official employee documents via secure temporary signed URLs.",
      "Centralized Activity & Audit Logs – Track create, update, and status-change operations with before-and-after field diffs.",
      "Scalable Feature-Based Architecture – Built with React 19, TypeScript, TanStack Query & Table, Zustand, React Hook Form, Zod, and Shadcn UI.",
    ],
    color: "bg-blue-900/40",
    githup: "https://github.com/al9wel/wadi-alain-organization",
    imageKey: "wadi-alain-org",
  },
  {
    id: 0,
    title: "Files Archive & Tax Services",
    tech: [
      <SiReact key={1} className="size-6 sm:size-7" />,
      <SiVite key={2} className="size-6 sm:size-7" />,
      <SiShadcnui key={3} className="size-6 sm:size-7" />,
      <SiReactrouter key={5} className="size-6 sm:size-7" />,
      <SiReactquery key={6} className="size-6 sm:size-7" />,
    ],
    description: `A document archiving system developed for the Hadramout Coast Tax Office, featuring role-based access, secure retrieval, and automated workflows.`,
    features: [
      "Role-Based Authentication – Secure authentication flow with protected routes and session management.",
      "Clean & Scalable Feature-Based Architecture – Independent features with API, hooks, components, and pages for easy maintenance.",
      "Performance Optimization – Lazy loading, route-based code splitting, and smart caching for faster load times.",
      "Modern UI/UX – Shadcn UI, Tailwind CSS, responsive design, loading skeletons, error boundaries.",
    ],
    color: "bg-amber-800/40",
    githup: "https://github.com/al9wel/File-Archiving-and-Taxpayer-Services-System",
    preview: "https://file-archiving-and-taxpayer-service.vercel.app",
    imageKey: "files",
  },
  {
    id: 1,
    title: "Portfolio",
    tech: [
      <SiNextdotjs key={1} className="size-6 sm:size-7" />,
      <SiTypescript key={2} className="size-6 sm:size-7" />,
      <SiTailwindcss key={3} className="size-6 sm:size-7" />,
    ],
    description: `A modern and minimal portfolio website built using Next.js, Tailwind CSS, and Framer Motion.
        Designed to showcase creative work with smooth animations, responsive layouts, and clean design principles`,
    features: [
      "Creative Animations – Built with Framer Motion for page transitions, hover effects, and element entrances.",
      "Responsive UI – Styled with Tailwind CSS to look great on any device",
      "Project Showcase – Clean layout to highlight your featured works and skills.",
    ],
    color: "bg-pink-800/40",
    githup: "https://github.com/al9wel/Portflio",
    preview: "https://al9wel.vercel.app/",
    imageKey: "portflio",
  },
  {
    id: 13,
    title: "Midad Platform",
    tech: [
      <SiNextdotjs key={1} className="size-6 sm:size-7" />,
      <SiTypescript key={2} className="size-6 sm:size-7" />,
      <SiTailwindcss key={3} className="size-6 sm:size-7" />,
      <SiSupabase key={4} className="size-6 sm:size-7" />,
      <SiShadcnui key={5} className="size-6 sm:size-7" />,
    ],
    description: `A Yemeni Arabic RTL educational platform connecting students, teachers, educational supervisors, counselors, and system administrators with structured lessons, Q&A, articles, guidance channels, and AI-powered study assistants.`,
    features: [
      "Multi-Role Portals – Dedicated dashboards for Students, Teachers, Educational Supervisors, Counselors, and System Admins.",
      "AI-Powered Learning Assistance – Built-in platform copilot, lesson assistant, and student insights powered by Google Gemini.",
      "Content & Guidance Management – Structured subjects, lessons with attachments, Q&A, articles, and counseling workflows.",
      "Modern Full-Stack Architecture – Built with Next.js 16 App Router, React 19, TypeScript, Supabase, Tailwind CSS v4, Radix UI, and Zod.",
    ],
    color: "bg-emerald-800/40",
    githup: "https://github.com/al9wel/Tech-Speakers-Learning-Platform",
    preview: "https://tech-speakers-learning-platform.vercel.app",
    imageKey: "midad",
  },
  {
    id: 12,
    title: "Wasl - EvanCode Task",
    tech: [
      <SiReact key={1} className="size-6 sm:size-7" />,
      <SiTypescript key={2} className="size-6 sm:size-7" />,
      <SiVite key={3} className="size-6 sm:size-7" />,
      <SiShadcnui key={4} className="size-6 sm:size-7" />,
      <SiReactquery key={5} className="size-6 sm:size-7" />,
    ],
    description: `A modern Arabic RTL delivery order tracking dashboard (Wasl) built for EvanCode Task #56, featuring interactive analytics charts, real-time search, sorting, filtering, and complete loading, error, and empty UI states.`,
    features: [
      "Interactive Analytics Dashboard – Daily KPIs, delivery movement charts, order status distribution, and recent incoming orders.",
      "Orders Management & Filtering – Instant customer search, sorting by date or amount, status filters, pagination, and full CRUD modals.",
      "Complete UI States & Responsive RTL – Skeleton loaders, error recovery with retry, empty states, light/dark mode, and mobile card views.",
      "Modern Stack – Built with React 19, TypeScript, Vite, Tailwind CSS v4, Shadcn UI, TanStack Query & Table, Recharts, and Motion.",
    ],
    color: "bg-lime-800/40",
    githup: "https://github.com/al9wel/EvanCode-Task-56-al9wel",
    preview: "https://evan-code-task-56-al9wel.vercel.app/",
    imageKey: "wasl-evancode",
  },
  {
    id: 2,
    title: "Alkhair System",
    tech: [
      <SiNextdotjs key={1} className="size-6 sm:size-7" />,
      <SiShadcnui key={3} className="size-6 sm:size-7" />,
      <SiClerk key={2} className="size-6 sm:size-7" />,
      <SiRedux key={4} className="size-6 sm:size-7" />,
    ],
    description: `A modern retail management dashboard built with Next.js.
        It provides tools for sales, expenses, debts...etc tracking with role-based access control and a clean, scalable UI.`,
    features: [
      "Sales, expenses, debts, customers, employee, reports, products management",
      "Role-based authentication and authorization",
      "Real-time calculations and data handling",
      "Clean and scalable dashboard UI using shadcn/ui",
    ],
    color: "bg-cyan-800/40",
    githup: "https://github.com/al9wel/alkhair",
    preview: "https://al9wel-8.vercel.app/",
    imageKey: "alkhair",
  },
  {
    id: 3,
    title: "Hadramedia",
    tech: [
      <SiReact key={1} className="size-6 sm:size-7" />,
      <SiVite key={2} className="size-6 sm:size-7" />,
      <SiTailwindcss key={3} className="size-6 sm:size-7" />,
      <SiSupabase key={4} className="size-6 sm:size-7" />,
    ],
    description: `A modern news platform built with React and Supabase, featuring a powerful admin dashboard for managing news, articles, and published content.`,
    features: [
      "Powerful admin dashboard for news and article management",
      "Dynamic content management with real-time updates",
      "Smooth and responsive user experience",
      "Clean modern interface design",
    ],
    color: "bg-slate-800/40",
    githup: "https://github.com/al9wel/Hadramedia",
    preview: "https://hadramedia.vercel.app",
    imageKey: "hadramedia",
  },
  {
    id: 4,
    title: "Weather App",
    tech: [
      <SiReact key={1} className="size-6 sm:size-7" />,
      <SiRedux key={2} className="size-6 sm:size-7" />,
      <SiTailwindcss key={3} className="size-6 sm:size-7" />,
      <SiI18Next key={4} className="size-6 sm:size-7" />,
    ],
    description: `A simple and responsive Weather Application built using React, Vite, Redux Toolkit, and Tailwind CSS, leveraging the OpenWeather API.
Users can search for any city and instantly get current weather data, with language support in English and Arabic via i18next (i18n).`,
    features: [
      "Current Weather Data – Displays temperature, weather description, humidity, wind speed, and more.",
      "State Management with Redux – Uses Redux Toolkit for global state handling and cleaner logic.",
      "Multilingual Support – Switch between English and Arabic using i18next.",
    ],
    color: "bg-green-800/40",
    githup: "https://github.com/al9wel/WeatherApp",
    preview: "https://al9wel-7.vercel.app/",
    imageKey: "weather",
  },
  {
    id: 5,
    title: "Animated Page",
    tech: [
      <SiReact key={1} className="size-6 sm:size-7" />,
      <SiVite key={2} className="size-6 sm:size-7" />,
      <SiTailwindcss key={3} className="size-6 sm:size-7" />,
    ],
    description: `A creative and minimal React website built to learn and experiment with animations and modern styling.
The project includes two sections — Home and About — where different animation techniques are applied using Framer Motion , Tailwind CSS and Third-Party Libraries`,
    features: [
      "Smooth Animations – Explore transitions, motion effects, and element entrances using Framer Motion",
      "Modern Styling – Built with Tailwind CSS for a clean and responsive design",
      "Experiment With Third-Party Libraries – Like ogl,gsap etc...",
    ],
    color: "bg-blue-800/40",
    githup: "https://github.com/al9wel/Animated-Landing-Page",
    preview: "https://al9wel-6.vercel.app/",
    imageKey: "animated",
  },
  {
    id: 6,
    title: "TodoList",
    tech: [
      <SiReact key={1} className="size-6 sm:size-7" />,
      <SiVite key={2} className="size-6 sm:size-7" />,
      <SiTailwindcss key={3} className="size-6 sm:size-7" />,
    ],
    description: `A simple and elegant To-Do List application built with React, powered by Vite for lightning-fast development, and styled using Tailwind CSS.
This project helps users organize their daily tasks efficiently and sort the task with a clean and responsive interface`,
    features: [
      "Add, Edit, and Delete Tasks – Manage your daily tasks easily.",
      "Mark Tasks as Complete – Keep track of progress",
      "Persistent Storage – Uses Local Storage to save tasks between sessions",
    ],
    color: "bg-red-800/40",
    githup: "https://github.com/al9wel/React-To-Do-List",
    preview: "https://al9wel-5.vercel.app/",
    imageKey: "todolist",
  },
  {
    id: 7,
    title: "Tawasol Media",
    tech: [
      <SiHtml5 key={2} className="size-6 sm:size-7" />,
      <SiJavascript key={1} className="size-6 sm:size-7" />,
      <SiTailwindcss key={3} className="size-6 sm:size-7" />,
    ],
    description: `Tawasol is a simple and interactive social media web application.
The app allows users to create accounts, log in, post content, view others’ posts, and interact with a dynamic feed — all through live API integration.`,
    features: [
      "User Authentication – Register, log in, and log out using the Tarmeez Academy API.",
      "Post Creation – Users can create and publish new posts instantly",
      "Post Details & Comments – View post details and read/write comments.",
    ],
    color: "bg-cyan-800/40",
    githup: "https://github.com/al9wel/Tawasol",
    preview: "https://al9wel-4.vercel.app/",
    imageKey: "tawasol",
  },
  {
    id: 8,
    title: "Prayer Times",
    tech: [
      <SiHtml5 key={2} className="size-6 sm:size-7" />,
      <SiCss3 key={3} className="size-6 sm:size-7" />,
      <SiJavascript key={1} className="size-6 sm:size-7" />,
    ],
    description: `A simple and modern Prayer Times Web App that displays accurate daily prayer times for all Yemeni governorates using a public Prayer Times API.
The project focuses on simplicity, accuracy, and responsiveness — making it easy for users across Yemen to view local prayer times.`,
    features: [
      "Accurate Prayer Times – Fetches real-time prayer timings via API for all Yemeni cities",
      "Governorate Selection – View times for Sana’a, Aden, Hadhramaut, Taiz, Ibb, and more.",
      "Automatic Update – Prayer times update daily from the API.",
    ],
    color: "bg-indigo-800/40",
    githup: "https://github.com/al9wel/Parayer-Times",
    preview: "https://al9wel-3.vercel.app/",
    imageKey: "prayer",
  },
  {
    id: 9,
    title: "X-O Game",
    tech: [
      <SiHtml5 key={2} className="size-6 sm:size-7" />,
      <SiCss3 key={3} className="size-6 sm:size-7" />,
      <SiJavascript key={1} className="size-6 sm:size-7" />,
    ],
    description: `A modern and fun Tic Tac Toe Game built with HTML, CSS, and JavaScript.
This project supports both Single Player (vs Computer) and Two Player modes, providing an enjoyable and responsive gaming experience right in your browser.`,
    features: [
      "Two Game Modes – Play solo against an AI or challenge a friend locally.",
      "Win Detection System – Automatically identifies winning combinations and draws.",
      "Game Reset – Restart quickly with a single click.",
    ],
    color: "bg-pink-800/40",
    githup: "https://github.com/al9wel/TIC-TAC-TOE",
    preview: "https://al9wel-2.vercel.app/",
    imageKey: "xo",
  },
  {
    id: 10,
    title: "Skills Landing Page",
    tech: [
      <SiHtml5 key={2} className="size-6 sm:size-7" />,
      <SiCss3 key={3} className="size-6 sm:size-7" />,
    ],
    description: `A clean and responsive landing page built using HTML and CSS to demonstrate front-end design and layout skills.
This project focuses on creating a modern, visually appealing webpage that adapts to different screen sizes and highlights the power of CSS styling.`,
    features: [
      "Modern UI Design – Smooth, clean, and minimal interface.",
      "Responsive Layout – Works seamlessly on desktop, tablet, and mobile",
      "CSS Effects – Includes hover animations, transitions, and gradients.",
    ],
    color: "bg-purple-800/40",
    githup: "https://github.com/al9wel/Skills",
    preview: "https://al9wel-1.vercel.app/",
    imageKey: "skills",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="p-2 min-h-screen overflow-hidden">
      <div className="relative">
        <SectionTitle title={"Projects"} />
      </div>
      <div className="mt-12">
        <div className="relative my-6 h-[1px] w-full bg-gradient-to-r from-transparent via-gray-400 to-transparent dark:via-gray-600"></div>
        {projects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
