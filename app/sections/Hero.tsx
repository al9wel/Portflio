"use client";

import HeroText from "../components/HeroText";
import HeroArtwork from "../components/HeroArtwork";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

const ROLES = [
  { label: "/developer", className: "text-color2/85" },
  { label: "/coder", className: "text-color4/85" },
  { label: "/designer", className: "text-color2/85" },
] as const;

const Hero = () => {
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <section
      id="home"
      className="mx-auto flex min-h-[calc(100svh-80px)] max-w-6xl flex-col justify-start pt-10 pb-12 sm:pt-14 md:justify-center md:py-10 px-5 sm:px-6 lg:px-10"
    >
      {/* ACT 1: Asymmetric Swiss Editorial Headline Stage */}
      <div className="relative w-full">
        <HeroText />

        {/* Top-right counterpoint: BASED IN YEMEN anchored opposite FRONTEND */}
        <div className="pointer-events-none absolute top-0.5 right-0 sm:top-1 md:top-2 flex flex-col items-end text-right uppercase">
          {/* Mobile & small tablet compact 2-line lockup */}
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.38, duration: 0.85, ease: EDITORIAL_EASE }}
            className="md:hidden text-[9.5px] sm:text-xs text-color1/80 tracking-[0.22em] sm:tracking-[0.34em] leading-relaxed"
          >
            based in
          </motion.p>
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.52, duration: 0.85, ease: EDITORIAL_EASE }}
            className="md:hidden text-[10.5px] sm:text-xs text-color3 font-extrabold tracking-[0.26em] sm:tracking-[0.38em] leading-relaxed"
          >
            yemen
          </motion.p>

          {/* Desktop 3-line editorial lockup */}
          <div className="hidden md:flex flex-col items-end gap-1.5 lg:gap-2.5">
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.38, duration: 0.9, ease: EDITORIAL_EASE }}
              className="text-[11px] lg:text-xs text-color1/85 tracking-[0.42em] lg:tracking-[0.55em]"
            >
              based
            </motion.p>
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.9, ease: EDITORIAL_EASE }}
              className="text-[11px] lg:text-xs text-color1/85 tracking-[0.42em] lg:tracking-[0.55em]"
            >
              in
            </motion.p>
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.62, duration: 0.9, ease: EDITORIAL_EASE }}
              className="text-xs lg:text-sm text-color3/95 font-extrabold tracking-[0.42em] lg:tracking-[0.55em]"
            >
              yemen
            </motion.p>
          </div>
        </div>

        {/* Bottom-left counterpoint (Desktop): Roles tucked cleanly under FRONTEND opposite DEVELOPER */}
        <div className="hidden md:flex absolute bottom-1.5 lg:bottom-2.5 left-0 flex-col items-start gap-1.5 lg:gap-2">
          {ROLES.map((role, idx) => (
            <motion.p
              key={role.label}
              initial={
                shouldReduceMotion
                  ? false
                  : { clipPath: "inset(0 0 100% 0)", opacity: 0 }
              }
              animate={{ clipPath: "inset(0 0 0% 0)", opacity: 1 }}
              transition={{
                delay: 0.44 + idx * 0.12,
                duration: 0.95,
                ease: EDITORIAL_EASE,
              }}
              className={`${role.className} text-xs lg:text-sm tracking-[0.12em] transition-transform duration-300 hover:translate-x-1.5 hover:text-color1 cursor-default`}
            >
              {role.label}
            </motion.p>
          ))}
        </div>
      </div>

      {/* Mobile role strip: left-aligned along the exact left architectural margin */}
      <div className="mt-5 flex md:hidden flex-wrap items-center justify-start gap-x-5 gap-y-1.5 text-[11px] sm:text-xs tracking-[0.12em]">
        {ROLES.map((role, idx) => (
          <motion.span
            key={role.label}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.45 + idx * 0.1,
              duration: 0.85,
              ease: EDITORIAL_EASE,
            }}
            className={role.className}
          >
            {role.label}
          </motion.span>
        ))}
      </div>

      {/* Hairline architectural separator */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? false : { scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1.05, ease: EDITORIAL_EASE }}
        style={{ originX: 0 }}
        className="mt-7 md:mt-10 lg:mt-12 h-px w-full bg-color1/15"
      />

      {/* ACT 2: Signature & Action Split Band */}
      <div className="mt-6 md:mt-8 lg:mt-9 flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
        {/* Left: Pure AL9WEL signature (shell + solid only) */}
        <div className="flex justify-start">
          <HeroArtwork />
        </div>

        {/* Right: Direct-answer intro copy + editorial action controls */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.62, duration: 0.95, ease: EDITORIAL_EASE }}
          className="flex flex-col items-start md:items-end gap-5 md:pb-2"
        >
          <p className="text-[11px] sm:text-xs leading-relaxed text-color1/70 text-balance max-w-xs sm:max-w-sm md:max-w-md text-left md:text-right">
            <strong className="font-normal text-color1">
              Salem Alsawil (al9wel)
            </strong>{" "}
            — building modern web experiences.
          </p>

          <div className="flex w-full md:w-auto items-center justify-between md:justify-end gap-6">
            <a
              href="#projects"
              aria-label="Explore featured frontend projects"
              className="group inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-color1/55 transition-colors duration-300 hover:text-color1"
            >
              <span>Work</span>
              <ArrowDown
                size={14}
                className="transition-transform duration-300 group-hover:translate-y-0.5"
              />
            </a>

            <a
              href="https://wa.me/+967736584524"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact Salem Alsawil (al9wel) via WhatsApp"
              className="group inline-flex items-center gap-2.5 rounded-sm border border-color1/30 bg-color1/[0.04] px-5 py-2.5 text-xs sm:text-sm uppercase tracking-[0.16em] text-color1 transition-all duration-300 hover:border-color2 hover:bg-color2 hover:text-[#101010]"
            >
              <span>Contact Me</span>
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
