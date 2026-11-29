"use client";

import HeroText from "../components/HeroText";
import HeroArtwork from "../components/HeroArtwork";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

const ROLES = [
    { label: "/developer", className: "text-color2/80" },
    { label: "/coder", className: "text-color4/85" },
    { label: "/designer", className: "text-color2/80" },
] as const;

const Hero = () => {
    return (
        <section
            id="home"
            className="mx-auto flex min-h-[calc(100svh-80px)] max-w-6xl flex-col justify-center px-4 sm:px-6 lg:px-10 py-6 md:py-10"
        >
            <HeroText />

            {/* Mobile location eyebrow */}
            <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.9, ease: EDITORIAL_EASE }}
                className="md:hidden mt-6 text-center text-xs sm:text-sm uppercase text-color1/90 tracking-[0.45em] sm:tracking-[0.65em]"
            >
                based{" "}
                <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.75, duration: 0.8, ease: EDITORIAL_EASE }}
                >
                    in
                </motion.span>{" "}
                <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9, duration: 0.8, ease: EDITORIAL_EASE }}
                    className="text-color3/90 font-extrabold"
                >
                    yemen
                </motion.span>
            </motion.p>

            {/* Focal 3-column editorial composition */}
            <div className="mt-5 md:mt-8 flex flex-col items-center md:grid md:grid-cols-[1fr_auto_1fr] md:items-stretch gap-5 md:gap-7 lg:gap-10">
                {/* Left column (Desktop): Role stack aligned to bottom edge of plate */}
                <div className="hidden md:flex flex-col justify-end items-end gap-2 pb-1">
                    {ROLES.map((role, idx) => (
                        <motion.p
                            key={role.label}
                            initial={{ clipPath: "inset(0 0 100% 0)", opacity: 0 }}
                            animate={{ clipPath: "inset(0 0 0% 0)", opacity: 1 }}
                            transition={{
                                delay: 0.45 + idx * 0.14,
                                duration: 1.1,
                                ease: EDITORIAL_EASE,
                            }}
                            className={`${role.className} text-xs lg:text-sm tracking-[0.12em] transition-transform duration-300 hover:-translate-x-1 hover:text-color1 cursor-default`}
                        >
                            {role.label}
                        </motion.p>
                    ))}
                </div>

                {/* Center focal plate: Monochrome Grainy Kinetic AL9WEL Specimen */}
                <motion.div
                    initial={{ clipPath: "inset(0 0 100% 0)" }}
                    animate={{ clipPath: "inset(0 0 0% 0)" }}
                    transition={{ delay: 0.25, duration: 1.5, ease: EDITORIAL_EASE }}
                    className="relative w-full max-w-[360px] sm:max-w-[460px] md:w-[450px] lg:w-[560px] xl:w-[610px] h-[195px] sm:h-[225px] md:h-[250px] lg:h-[270px]"
                >
                    <HeroArtwork />
                </motion.div>

                {/* Right column (Desktop): Location stack aligned to top edge of plate */}
                <div className="hidden md:flex flex-col justify-start items-start pt-1">
                    <div className="flex flex-col gap-3">
                        <motion.p
                            initial={{ opacity: 0, x: -12 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.55, duration: 0.9, ease: EDITORIAL_EASE }}
                            className="text-xs lg:text-sm uppercase text-color1/90 tracking-[0.42em] lg:tracking-[0.65em]"
                        >
                            based
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0, x: -12 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.72, duration: 0.9, ease: EDITORIAL_EASE }}
                            className="text-xs lg:text-sm uppercase text-color1/90 tracking-[0.42em] lg:tracking-[0.65em]"
                        >
                            in
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0, x: -12 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.88, duration: 0.9, ease: EDITORIAL_EASE }}
                            className="text-xs lg:text-sm uppercase text-color3/90 font-extrabold tracking-[0.42em] lg:tracking-[0.65em]"
                        >
                            yemen
                        </motion.p>
                    </div>
                    <motion.span
                        aria-hidden="true"
                        initial={{ scaleY: 0, opacity: 0 }}
                        animate={{ scaleY: 1, opacity: 1 }}
                        transition={{ delay: 1.05, duration: 1.1, ease: EDITORIAL_EASE }}
                        style={{ originY: 0 }}
                        className="mt-5 ml-0.5 w-px flex-1 bg-gradient-to-b from-color1/30 to-transparent"
                    />
                </div>

                {/* Mobile roles horizontal row */}
                <div className="flex md:hidden flex-wrap items-center justify-center gap-4 text-xs tracking-[0.12em]">
                    {ROLES.map((role, idx) => (
                        <motion.span
                            key={role.label}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                delay: 0.55 + idx * 0.12,
                                duration: 0.85,
                                ease: EDITORIAL_EASE,
                            }}
                            className={role.className}
                        >
                            {role.label}
                        </motion.span>
                    ))}
                </div>
            </div>

            {/* Editorial intro copy & action bar */}
            <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.75, duration: 1.05, ease: EDITORIAL_EASE }}
                className="mx-auto mt-8 md:mt-11 max-w-4xl border-t border-color1/15 pt-5 md:pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6"
            >
                <p className="text-xs sm:text-sm leading-relaxed text-color1/70 max-w-lg text-center sm:text-left">
                    I’m{" "}
                    <strong className="font-normal text-color1">
                        Salem Alswil (al9wel)
                    </strong>
                    , a Frontend Developer crafting{" "}
                    <span className="text-color1">memorable web experiences</span>{" "}
                    with React &amp; Next.js for brands of all sizes.
                </p>

                <div className="flex items-center justify-center sm:justify-end gap-5 shrink-0">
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
                        aria-label="Contact Salem Alswil (al9wel) via WhatsApp"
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
        </section>
    );
};

export default Hero;
