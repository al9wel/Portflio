"use client";
import { Star } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import al9wel from "../assets/images/al9wel.png";
import {
  SiExpress,
  SiFlutter,
  SiGit,
  SiGithub,
  SiGmail,
  SiJavascript,
  SiLaravel,
  SiLinkedin,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
  SiWhatsapp,
} from "react-icons/si";
import LogoLoop from "./LogoLoop";
import { oswald } from "../fonts";

const VIEWPORT = { once: false, amount: 0.12 as const };
const EASE = [0.22, 1, 0.36, 1] as const;
const CARD_HOVER = {
  y: -6,
  transition: { duration: 0.3, ease: "easeOut" as const },
};

const techLogos = [
  { node: <SiTailwindcss color="#2d2d29" />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
  { node: <SiTypescript color="#2d2d29" />, title: "TypeScript", href: "https://www.typescriptlang.org" },
  { node: <SiRedux color="#2d2d29" />, title: "Redux Toolkit", href: "https://redux-toolkit.js.org" },
  { node: <SiExpress color="#2d2d29" />, title: "Express.js", href: "https://expressjs.com" },
  { node: <SiMongodb color="#2d2d29" />, title: "MongoDB", href: "https://www.mongodb.com" },
  { node: <SiLaravel color="#2d2d29" />, title: "Laravel", href: "https://laravel.com" },
  { node: <SiFlutter color="#2d2d29" />, title: "Flutter", href: "https://flutter.dev" },
];

const AboutContent = () => {
  return (
    <>
      <div className="grid grid-cols-5 gap-3 sm:gap-4">
        {/* Card 1: Photo — interlocks from LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          whileHover={CARD_HOVER}
          viewport={VIEWPORT}
          transition={{ delay: 0.15, duration: 2.1, ease: EASE }}
          className="bg-color8 min-h-60 sm:h-65 col-span-2 md:col-span-1 md:h-118 lg:h-82 xl:h-71 rounded-br-[30px] rounded-sm relative overflow-hidden"
        >
          <div className="noise opacity-20 z-[1]"></div>
          <Image
            src={al9wel}
            alt="Salem Ahmed Saeed Alsawil (al9wel) — Frontend Developer"
            fill
            sizes="(max-width: 768px) 42vw, 22vw"
            quality={80}
            className="object-cover object-top scale-98 grayscale-90 hover:grayscale-60 transition-[filter] duration-300 cursor-crosshair rounded-br-[120px]"
          />
        </motion.div>

        {/* Card 2: Education — interlocks from TOP */}
        <motion.div
          initial={{ opacity: 0, y: -60 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={CARD_HOVER}
          viewport={VIEWPORT}
          transition={{ delay: 0.25, duration: 2.2, ease: EASE }}
          className="bg-color8 min-h-60 sm:h-65 col-span-3 md:col-span-2 md:h-118 lg:h-82 xl:h-71 rounded-tl-[30px] p-2.5 sm:p-3 pr-2 text-black/80 rounded-sm relative overflow-hidden"
        >
          <div className="noise opacity-25 z-[1]"></div>
          <div className="flex justify-between items-center gap-1">
            <h3 className={`uppercase ${oswald.className} tracking-widest text-2xl sm:text-4xl`}>
              Education
            </h3>
            <div className="flex justify-center items-center flex-col md:flex-row gap-1.5 sm:gap-2 shrink-0">
              <div className="rounded-full w-2.5 h-2.5 sm:w-3 sm:h-3 border-2 border-black/70"></div>
              <div className="rounded-full w-2.5 h-2.5 sm:w-3 sm:h-3 bg-black/70"></div>
            </div>
          </div>
          <div className="mt-2 sm:mt-4">
            <span className="px-2 py-0.5 border text-[11px] sm:text-[15px] border-black/80 rounded-full">
              2022 - 2026
            </span>
          </div>
          <h4 className="text-sm sm:text-base md:text-xl mt-2 sm:mt-4 font-extrabold">
            Al-Rayan University
          </h4>
          <p className="text-xs sm:text-sm mt-1">Information Technology</p>
          <p className="text-[11px] sm:text-sm mt-2.5 sm:mt-4 leading-relaxed">
            Holder of a Bachelor&apos;s degree in IT, equipped with a solid foundation in software
            development, data analysis, and technical problem-solving.{" "}
            <span className="hidden lg:block">
              Proficient in applying theoretical concepts to real-world projects.
            </span>
          </p>
        </motion.div>

        <div className="col-span-5 md:col-span-2 relative">
          {/* Card 3: Skills — interlocks from LEFT (reversed) */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            whileHover={CARD_HOVER}
            viewport={VIEWPORT}
            transition={{ delay: 0.2, duration: 2.2, ease: EASE }}
            className="bg-color8 md:h-92 lg:h-55 xl:h-50 p-2 text-black/80 rounded-tr-[30px] rounded-sm relative overflow-hidden"
          >
            <div className="noise opacity-25 z-[1]"></div>
            <div className="flex justify-between items-center">
              <h3 className={`uppercase ${oswald.className} tracking-widest text-4xl`}>
                Skills
              </h3>
              <div className="flex xl:hidden justify-center items-center flex-col mr-6 gap-2">
                <div className="rounded-full w-3 h-3 border-2 border-black/70"></div>
                <div className="rounded-full w-3 h-3 bg-black/70"></div>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-2 mt-4">
              <div className="flex justify-start items-center gap-2">
                <SiJavascript color="#FDD835" className="bg-black/60 rounded-md p-[2px]" size={40} />
                <div className="flex justify-center items-center flex-col">
                  <span className="text-[16px] sm:text-xl uppercase">JS</span>
                  <div aria-hidden="true" className="flex justify-center items-center gap-2">
                    <Star size={15} fill="orange" />
                    <Star size={15} fill="orange" />
                    <Star size={15} fill="orange" />
                    <Star size={15} fill="orange" />
                    <Star size={15} fill="orange" />
                  </div>
                </div>
              </div>
              <div className="flex justify-start items-center gap-2">
                <SiReact
                  color="#397fc5"
                  className="bg-white/50 border-2 border-black/70 rounded-md p-[2px]"
                  size={40}
                />
                <div className="flex justify-center items-center flex-col">
                  <span className="text-[16px] sm:text-xl uppercase">react</span>
                  <div aria-hidden="true" className="flex justify-center items-center gap-2">
                    <Star size={15} fill="orange" />
                    <Star size={15} fill="orange" />
                    <Star size={15} fill="orange" />
                    <Star size={15} fill="orange" />
                    <Star size={15} fill="orange" />
                  </div>
                </div>
              </div>
              <div className="flex justify-start items-center gap-2">
                <SiNextdotjs
                  className="bg-white/50 border-2 border-black/70 rounded-md p-[2px]"
                  size={40}
                />
                <div className="flex justify-center items-center flex-col">
                  <span className="text-[16px] sm:text-xl uppercase">next.js</span>
                  <div aria-hidden="true" className="flex justify-center items-center gap-2">
                    <Star size={15} fill="orange" />
                    <Star size={15} fill="orange" />
                    <Star size={15} fill="orange" />
                    <Star size={15} fill="orange" />
                    <Star size={15} />
                  </div>
                </div>
              </div>
              <div className="flex justify-start items-center gap-2">
                <SiNodedotjs
                  color="#5fa014"
                  className="bg-white/50 border-2 border-black/70 rounded-md p-[2px]"
                  size={40}
                />
                <div className="flex justify-center items-center flex-col">
                  <span className="text-[16px] sm:text-xl uppercase">Node.js</span>
                  <div aria-hidden="true" className="flex justify-center items-center gap-2">
                    <Star size={15} fill="orange" />
                    <Star size={15} fill="orange" />
                    <Star size={15} fill="orange" />
                    <Star size={15} />
                    <Star size={15} />
                  </div>
                </div>
              </div>
              <div className="flex justify-start items-center gap-2">
                <SiGit
                  color="#d53526"
                  className="bg-white/50 border-2 border-black/70 rounded-md p-[2px]"
                  size={40}
                />
                <div className="flex justify-center items-center flex-col">
                  <span className="text-[16px] sm:text-xl uppercase">git</span>
                  <div aria-hidden="true" className="flex justify-center items-center gap-2">
                    <Star size={15} fill="orange" />
                    <Star size={15} fill="orange" />
                    <Star size={15} fill="orange" />
                    <Star size={15} />
                    <Star size={15} />
                  </div>
                </div>
              </div>
              <div className="flex justify-start items-center gap-2">
                <SiGithub
                  className="bg-white/50 border-2 border-black/70 rounded-md p-[2px]"
                  size={40}
                />
                <div className="flex justify-center items-center flex-col">
                  <span className="text-[16px] sm:text-xl uppercase">github</span>
                  <div aria-hidden="true" className="flex justify-center items-center gap-2">
                    <Star size={15} fill="orange" />
                    <Star size={15} fill="orange" />
                    <Star size={15} fill="orange" />
                    <Star size={15} />
                    <Star size={15} />
                  </div>
                </div>
              </div>
            </div>
            <div className="hidden xl:flex mt-4 justify-end items-center flex-col md:flex-row gap-2">
              <div className="rounded-full w-3 h-3 border-2 border-black/70"></div>
              <div className="rounded-full w-3 h-3 bg-black/70"></div>
            </div>
          </motion.div>

          {/* Card 4: LogoLoop strip — interlocks from RIGHT (reversed) */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT}
            transition={{ delay: 0.28, duration: 2.2, ease: EASE }}
            className="bg-[#b2b687] flex justify-center items-center mt-2 h-25 sm:h-15 md:h-25 overflow-hidden xl:h-20 rounded-bl-[30px] rounded-sm relative"
          >
            <LogoLoop
              logos={techLogos}
              speed={50}
              direction="left"
              logoHeight={48}
              gap={40}
              pauseOnHover
              scaleOnHover
              fadeOut
              fadeOutColor="#b2b687"
              ariaLabel="Frontend and backend technologies"
            />
          </motion.div>
        </div>
      </div>

      <div className="grid grid-cols-7 mt-2 gap-2">
        {/* Card 5: About me — interlocks from BOTTOM */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={CARD_HOVER}
          viewport={VIEWPORT}
          transition={{ delay: 0.18, duration: 2.2, ease: EASE }}
          className="bg-color8 md:bg-color9 text-black/80 p-2 rounded-sm rounded-bl-[30px] relative overflow-hidden col-span-7 md:col-span-4"
        >
          <div className="noise opacity-25 z-[1]"></div>
          <div className="flex justify-between items-center">
            <h3 className={`uppercase ${oswald.className} tracking-widest text-4xl`}>
              About me
            </h3>
            <div className="flex justify-center items-center gap-2 flex-col">
              <div className="rounded-full w-3 h-3 border-2 border-black/70"></div>
              <div className="rounded-full w-3 h-3 bg-black/70"></div>
            </div>
          </div>
          <p className="text-sm p-2 hidden md:block">
            I&apos;m Salem Ahmed Saeed Alsawil (al9wel), a Frontend Developer with an Information
            Technology degree and hands-on experience building responsive, dynamic web applications.
            <br />
            Skilled in modern web technologies including React, Next.js, TypeScript, and JavaScript
            with backend integration using Node.js and Express.
            <br />
            Passionate about crafting clean UI, efficient code, and continuous learning.
          </p>
          <p className="text-sm p-2 md:hidden">
            I&apos;m Salem Ahmed Saeed Alsawil (al9wel), a Frontend Developer with an Information
            Technology degree and hands-on experience building responsive, dynamic web applications.
            <br />
            Passionate about crafting clean UI, efficient code, and continuous learning.
          </p>
        </motion.div>

        {/* Card 6: Socials — interlocks from RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          whileHover={CARD_HOVER}
          viewport={VIEWPORT}
          transition={{ delay: 0.28, duration: 2.2, ease: EASE }}
          className="bg-[#b2b687] md:bg-color8 text-black/80 h-fit p-2 rounded-sm rounded-tr-[30px] relative overflow-hidden col-span-7 md:col-span-3"
        >
          <div className="noise opacity-25 z-[1]"></div>
          <h3 className={`uppercase ${oswald.className} tracking-widest text-4xl`}>
            Socials
          </h3>
          <div className="flex flex-wrap gap-6 mt-2">
            <div>
              <Link
                href="mailto:sa.al9wel@gmail.com"
                aria-label="Email Salem Ahmed Alsawil at sa.al9wel@gmail.com"
                className="hover:bg-black/80 hover:text-color8 p-[2px] rounded-md transition-colors duration-300 socials flex justify-start items-center gap-2 mb-2"
              >
                <div className="p-[3px] text-color8 bg-black/70 rounded-md">
                  <SiGmail size={20} />
                </div>
                <p>Gmail</p>
              </Link>
              <Link
                href="https://wa.me/+967736584524"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Salem Alsawil (al9wel) on WhatsApp"
                className="hover:bg-black/80 hover:text-color8 p-[2px] rounded-md transition-colors duration-300 socials flex justify-start items-center gap-2"
              >
                <div className="p-[3px] text-color8 bg-black/70 rounded-md">
                  <SiWhatsapp size={20} />
                </div>
                <p>Whatsapp</p>
              </Link>
            </div>
            <div>
              <Link
                href="https://github.com/al9wel"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Salem Ahmed Alsawil (@al9wel) on GitHub"
                className="hover:bg-black/80 hover:text-color8 p-[2px] rounded-md transition-colors duration-300 socials flex justify-start items-center gap-2 mb-2"
              >
                <div className="p-[3px] text-color8 bg-black/70 rounded-md">
                  <SiGithub size={20} />
                </div>
                <p>GitHub</p>
              </Link>
              <Link
                href="https://www.linkedin.com/in/al9wel/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Salem Ahmed Alsawil (al9wel) on LinkedIn"
                className="hover:bg-black/80 hover:text-color8 p-[2px] rounded-md transition-colors duration-300 socials flex justify-start items-center gap-2"
              >
                <div className="p-[3px] text-color8 bg-black/70 rounded-md">
                  <SiLinkedin size={20} />
                </div>
                <p>LinkedIn</p>
              </Link>
            </div>
            <Link
              href="/CV.pdf"
              aria-label="Download Salem Ahmed Alsawil CV (PDF)"
              className="bg-black/80 justify-center items-center mt-0 md:mt-2 lg:self-start hidden sm:flex rounded-md p-2 text-color8 hover:text-white cursor-pointer hover:bg-black/90 transition-colors duration-300"
            >
              Download CV
            </Link>
          </div>
          <Link
            href="/CV.pdf"
            aria-label="Download Salem Ahmed Alsawil CV (PDF)"
            className="bg-black/80 justify-center items-center mt-4 md:mt-2 lg:self-start flex sm:hidden w-fit rounded-md p-2 text-color8 hover:text-white cursor-pointer hover:bg-black/90 transition-colors duration-300"
          >
            Download CV
          </Link>
          <div className="flex justify-end items-end gap-2">
            <div className="rounded-full w-3 h-3 border-2 border-black/70"></div>
            <div className="rounded-full w-3 h-3 bg-black/70"></div>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default AboutContent;
