
"use client";

import { motion, type Transition } from "motion/react";
import { Oswald } from "next/font/google";

const oswald = Oswald({ subsets: ["latin"], weight: "600" });

const HeroText = () => {
    const wordsLarge = "Frontend Developer".split("");
    const wordsSmall1 = "Frontend".split("");
    const wordsSmall2 = "Developer".split("");

    const renderLetters = (letters: string[], transition: Transition) => {
        const middleIndex = Math.floor(letters.length / 2);
        return letters.map((char, i) => {
            const distanceFromCenter = Math.abs(i - middleIndex);
            const delay = distanceFromCenter * 0.055;
            return (
                <motion.span
                    key={i}
                    initial={{ opacity: 0, y: -90, rotateX: 45, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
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
            aria-label="Frontend Developer — Salem Ahmed Alswil (al9wel)"
            className={`uppercase mt-2 md:mt-0 ${oswald.className} text-center flex flex-col justify-center items-center text-color1 leading-[0.95]`}
        >
            <span
                aria-hidden="true"
                className="hidden md:flex text-[4.8rem] lg:text-[6.8rem] xl:text-[8.8rem] tracking-[0.02em]"
            >
                {renderLetters(wordsLarge, {
                    duration: 0.9,
                    type: "spring",
                    stiffness: 120,
                    damping: 18,
                })}
            </span>{" "}
            <span
                aria-hidden="true"
                className="flex flex-col md:hidden text-[3.5rem] sm:text-[5.25rem] tracking-[0.06em] gap-0.5"
            >
                <span className="flex justify-center">
                    {renderLetters(wordsSmall1, {
                        duration: 0.95,
                        ease: [0.23, 1, 0.32, 1],
                    })}
                </span>{" "}
                <span className="flex justify-center">
                    {renderLetters(wordsSmall2, {
                        duration: 1.05,
                        ease: [0.23, 1, 0.32, 1],
                    })}
                </span>
            </span>
        </h1>
    );
};

export default HeroText;
