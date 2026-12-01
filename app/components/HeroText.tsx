"use client";

import { motion, useReducedMotion } from "motion/react";
import { oswald } from "../fonts";

const LINE_ONE = "Frontend".split("");
const LINE_TWO = "Developer".split("");
const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

const HeroText = () => {
  const shouldReduceMotion = useReducedMotion() ?? false;

  const renderMaskedLine = (
    letters: string[],
    baseDelay: number,
    reverseStagger = false
  ) =>
    letters.map((char, index) => {
      const order = reverseStagger ? letters.length - 1 - index : index;
      const delay = baseDelay + order * 0.038;

      return (
        <span key={index} className="inline-block overflow-hidden py-[0.04em]">
          {shouldReduceMotion ? (
            <span className="inline-block">{char}</span>
          ) : (
            <motion.span
              initial={{ y: "108%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{
                delay,
                duration: 0.92,
                ease: EDITORIAL_EASE,
              }}
              whileHover={{
                y: -6,
                color: "#d7bd78",
                transition: { type: "spring", stiffness: 340, damping: 18 },
              }}
              className="inline-block cursor-crosshair"
            >
              {char}
            </motion.span>
          )}
        </span>
      );
    });

  return (
    <h1
      aria-label="Frontend Developer — Salem Ahmed Alsawil (al9wel)"
      className={`${oswald.className} w-full uppercase font-bold text-color1 flex flex-col gap-1 sm:gap-2 leading-[0.86] tracking-[-0.015em] text-[clamp(3.15rem,13.4vw,4.75rem)] sm:text-[5rem] md:text-[5.8rem] lg:text-[7.6rem] xl:text-[9.2rem]`}
    >
      {/* Row 1: Flush-left monumental anchor */}
      <span aria-hidden="true" className="flex self-start">
        {renderMaskedLine(LINE_ONE, 0.06, false)}
      </span>{" "}
      {/* Row 2: Stepped flush-right editorial counterpoint */}
      <span aria-hidden="true" className="flex self-end">
        {renderMaskedLine(LINE_TWO, 0.16, true)}
      </span>
    </h1>
  );
};

export default HeroText;
