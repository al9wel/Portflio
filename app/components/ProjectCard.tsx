"use client";
import { ArrowBigRight } from "lucide-react";
import { motion } from "motion/react";
import dynamic from "next/dynamic";
import { useState } from "react";
import Link from "next/link";
import { SiGithub } from "react-icons/si";
import { BiWorld } from "react-icons/bi";
import type { ProjectImageKey } from "./ProjectDetails";

const ProjectDetails = dynamic(() => import("./ProjectDetails"), {
  ssr: false,
});

const VIEWPORT = { once: false, amount: 0.15 as const };
const EASE = [0.22, 1, 0.36, 1] as const;

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.4, ease: EASE },
  },
};

const clipRevealVariants = {
  hidden: { clipPath: "inset(0 100% 0 0)" },
  visible: {
    clipPath: "inset(0 0% 0 0)",
    transition: { duration: 1.6, ease: EASE },
  },
};

const titleRevealVariants = {
  hidden: { clipPath: "inset(0 100% 0 0)" },
  visible: {
    clipPath: "inset(0 0% 0 0)",
    transition: { duration: 1.9, delay: 0.08, ease: EASE },
  },
};

const techRevealVariants = {
  hidden: { clipPath: "inset(0 100% 0 0)", opacity: 0 },
  visible: {
    clipPath: "inset(0 0% 0 0)",
    opacity: 1,
    transition: { duration: 1.6, delay: 0.16, ease: EASE },
  },
};

const slideLeftVariants = {
  hidden: { opacity: 0, x: -35 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1.5, ease: EASE },
  },
};

const linksSlideVariants = {
  hidden: { opacity: 0, x: -35 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1.6, delay: 0.12, ease: EASE },
  },
};

type ComponentProps = {
  title: string;
  tech: React.ReactNode[];
  color: string;
  description: string;
  features: string[];
  githup: string;
  preview?: string;
  imageKey?: ProjectImageKey;
};

const ProjectCard = ({
  title,
  tech,
  color,
  description,
  features,
  githup,
  preview,
  imageKey,
}: ComponentProps) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.div
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        whileHover={{ y: -6, transition: { duration: 0.3, ease: "easeOut" } }}
        viewport={VIEWPORT}
        className="flex flex-col justify-center items-start gap-4 sm:gap-6 sm:flex-row sm:justify-between sm:items-center py-3 px-3 bg-color8/10 rounded-sm md:px-20 text-color1"
      >
        <div className="w-full min-w-0 sm:flex-1">
          <motion.div
            variants={clipRevealVariants}
            className="bg-color9/20 text-xl w-fit max-w-full"
          >
            <motion.h3
              variants={titleRevealVariants}
              className={`text-color1 ${color} px-2 uppercase mt-2 w-fit max-w-full break-words`}
            >
              {title}
            </motion.h3>
          </motion.div>

          <motion.div
            variants={techRevealVariants}
            className="flex flex-wrap items-center justify-start mt-4 text-sm gap-2"
          >
            {tech.map((icon, index) => (
              <p
                key={index}
                className="text-color9 rounded-full border border-color9 w-fit p-2"
              >
                {icon}
              </p>
            ))}
          </motion.div>
        </div>

        <div className="flex flex-wrap gap-3 sm:gap-4 w-full sm:w-fit! shrink-0 justify-between sm:justify-center items-center sm:items-end sm:flex-col">
          <motion.button
            variants={slideLeftVariants}
            whileHover="hover"
            onClick={() => setOpen(true)}
            aria-label={`See more details about ${title}`}
            className="flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <motion.div
              variants={{
                hover: {
                  rotate: -5,
                  color: "#d7bd78",
                },
              }}
              transition={{ type: "spring", stiffness: 200, damping: 10 }}
              className="text-xl md:text-2xl font-semibold text-color1"
            >
              See More
            </motion.div>
            <motion.div
              variants={{
                hover: {
                  rotate: 5,
                  x: 5,
                  color: "#d7bd78",
                },
              }}
              transition={{ type: "spring", stiffness: 200, damping: 10 }}
            >
              <ArrowBigRight className="size-7 md:size-8" />
            </motion.div>
          </motion.button>

          <motion.div
            variants={linksSlideVariants}
            className="flex flex-row flex-wrap items-center justify-center gap-2 cursor-pointer"
          >
            <Link
              href={githup}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${title} source code on GitHub`}
              className="bg-color8/70 text-black/70 hover:bg-color2 p-[2px] pr-2 hover:scale-95 rounded-md transition-all duration-300 socials flex justify-center items-center gap-1.5"
            >
              <div className="p-[3px] rounded-md">
                <SiGithub size={20} />
              </div>
              <p>GitHub</p>
            </Link>
            {preview && (
              <Link
                href={preview}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open live preview of ${title}`}
                className="bg-color8/70 text-black/70 hover:bg-color2 p-[2px] pr-2 hover:scale-95 rounded-md transition-all duration-300 socials flex justify-center items-center gap-1"
              >
                <div className="p-[3px] rounded-md">
                  <BiWorld size={20} />
                </div>
                <p>Preview</p>
              </Link>
            )}
          </motion.div>
        </div>
      </motion.div>

      <div className="relative my-6 h-[1px] w-full bg-gradient-to-r from-transparent via-gray-400 to-transparent dark:via-gray-600"></div>

      {open && (
        <ProjectDetails
          title={title}
          color={color}
          tech={tech}
          description={description}
          features={features}
          githup={githup}
          preview={preview}
          imageKey={imageKey}
          closeModal={() => setOpen(false)}
        />
      )}
    </>
  );
};

export default ProjectCard;
