"use client";

import { motion, type Transition } from "motion/react";
import { oswald } from "../fonts";

const wordsLarge = "Frontend Developer".split("");
const wordsSmall1 = "Frontend".split("");
const wordsSmall2 = "Developer".split("");

const HeroText = () => {
  const renderLetters = (letters: string[], transition: Transition) => {
    const middleIndex = Math.floor(letters.length / 2);
    return letters.map((char, i) => {
      const distanceFromCenter = Math.abs(i - middleIndex);
      const delay = 0.08 + distanceFromCenter * 0.055;
      return (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: -75, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ ...transition, delay }}
          whileHover={{
            y: -6,
            color: "#d7bd78",
            transition: { type: "spring", stiffness: 320, damping: 18 },
          }}
          className="inline-block mx-[1px] cursor-crosshair"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      );
    });
  };

  return (
    <h1
      aria-label="Frontend Developer — Salem Ahmed Alsawil (al9wel)"
      className={`uppercase mt-2 md:mt-0 ${oswald.className} text-center flex flex-col justify-center items-center text-color1 leading-[0.95]`}
    >
      <span
        aria-hidden="true"
        className="hidden md:flex text-[4.8rem] lg:text-[6.8rem] xl:text-[8.8rem] tracking-[0.02em]"
      >
        {renderLetters(wordsLarge, {
          duration: 0.95,
          type: "spring",
          stiffness: 115,
          damping: 19,
        })}
      </span>{" "}
      <span
        aria-hidden="true"
        className="flex flex-col md:hidden text-[3.5rem] sm:text-[5.25rem] tracking-[0.06em] gap-0.5"
      >
        <span className="flex justify-center">
          {renderLetters(wordsSmall1, {
            duration: 1.0,
            ease: [0.22, 1, 0.36, 1],
          })}
        </span>{" "}
        <span className="flex justify-center">
          {renderLetters(wordsSmall2, {
            duration: 1.15,
            ease: [0.22, 1, 0.36, 1],
          })}
        </span>
      </span>
    </h1>
  );
};

export default HeroText;
