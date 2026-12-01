"use client";

import HeroText from "../components/HeroText";
import { motion } from "motion/react";
import { ArrowBigRight } from "lucide-react";
import Image from "next/image";
import heroCutout from "../assets/images/hero-cutout.png";

const Hero = () => {
  return (
    <motion.section id="home" className="mb-30">
      <HeroText />

      <div className="flex mt-2 justify-center items-center flex-col md:flex-row-reverse gap-3">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 1, ease: [0.23, 1, 0.32, 1] }}
          className="md:hidden uppercase text-color1 tracking-[8px] sm:tracking-[20px]"
        >
          based
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 1, ease: [0.23, 1, 0.32, 1] }}
          >
            {" "}
            in
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 1, ease: [0.23, 1, 0.32, 1] }}
            className="text-color3/70 font-extrabold"
          >
            {" "}
            yemen
          </motion.span>
        </motion.p>

        <div className="hidden self-start md:flex flex-col gap-4 mt-4">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 1, ease: [0.23, 1, 0.32, 1] }}
            className="uppercase text-color1 tracking-[8px] lg:tracking-[20px]"
          >
            based
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 1, ease: [0.23, 1, 0.32, 1] }}
            className="uppercase text-color1 tracking-[8px] lg:tracking-[20px]"
          >
            in
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 1, ease: [0.23, 1, 0.32, 1] }}
            className="uppercase text-color3/80 font-extrabold tracking-[8px] lg:tracking-[20px]"
          >
            yemen
          </motion.p>
        </div>

        <div className="flex justify-center items-end gap-2 md:gap-4 md:flex-row-reverse">
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0 0)" }}
            transition={{ delay: 0.3, duration: 2.2, ease: [0.23, 1, 0.32, 1] }}
            className="relative w-52 h-64 sm:w-60 sm:h-72 md:w-68 md:h-78 lg:w-76 lg:h-84 overflow-hidden"
          >
            {/* Subtle ambient studio backlight so the dark hoodie separates cleanly without any box background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 68% 64% at 50% 48%, rgba(233, 231, 209, 0.09) 0%, rgba(215, 189, 120, 0.04) 45%, transparent 76%)",
              }}
            />
            <motion.div
              initial={{ clipPath: "inset(0 0 100% 0)" }}
              animate={{ clipPath: "inset(0 0 0 0)" }}
              transition={{ delay: 0.45, duration: 2.2, ease: [0.23, 1, 0.32, 1] }}
              className="relative w-full h-full cursor-crosshair"
            >
              <Image
                src={heroCutout}
                alt="Salem Ahmed Saeed Alsawil (al9wel) — Frontend Developer"
                fill
                priority
                sizes="(max-width: 640px) 208px, (max-width: 768px) 240px, 304px"
                className="object-contain object-bottom drop-shadow-[0_10px_28px_rgba(0,0,0,0.75)]"
              />
            </motion.div>
          </motion.div>

          <div className="flex justify-end items-start flex-col gap-1 text-color2/70 pb-1">
            <motion.p
              initial={{ clipPath: "inset(0 0 100% 0)" }}
              animate={{ clipPath: "inset(0 0 0 0)" }}
              transition={{ delay: 0.3, duration: 2, ease: [0.23, 1, 0.32, 1] }}
            >
              /developer
            </motion.p>
            <motion.p
              className="text-color4/70"
              initial={{ clipPath: "inset(0 0 100% 0)" }}
              animate={{ clipPath: "inset(0 0 0 0)" }}
              transition={{ delay: 0.5, duration: 1.8, ease: [0.23, 1, 0.32, 1] }}
            >
              /coder
            </motion.p>
            <motion.p
              initial={{ clipPath: "inset(0 0 100% 0)" }}
              animate={{ clipPath: "inset(0 0 0 0)" }}
              transition={{ delay: 0.7, duration: 1.6, ease: [0.23, 1, 0.32, 1] }}
            >
              /designer
            </motion.p>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ clipPath: "inset(0 0 0 100%)" }}
        animate={{ clipPath: "inset(0 0 0 0)" }}
        transition={{ delay: 0.5, duration: 1.7, ease: [0.23, 1, 0.32, 1] }}
        className="min-h-10 bg-color2/20 w-90 max-w-[94vw] text-xs sm:text-sm sm:w-120 md:w-170 mx-auto lg:w-150 xl:w-170 mt-0"
      >
        <motion.p
          initial={{ clipPath: "inset(0 0 0 100%)" }}
          animate={{ clipPath: "inset(0 0 0 0)" }}
          transition={{ delay: 0.7, duration: 1.7, ease: [0.23, 1, 0.32, 1] }}
          className="text-color1 bg-blue-800/40 text-left px-3 py-1 w-full md:px-2 md:text-right mt-1.5"
        >
          I’m an experienced web developer who designs and builds memorable web experiences
          <span className="hidden sm:inline"> for brands OF ALL SIZES</span>
        </motion.p>
      </motion.div>

      <div className="w-full h-20 mt-6 md:mt-10 flex justify-end px-10 md:px-10 md:justify-start items-center text-color1">
        <motion.a
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 1.7, ease: [0.23, 1, 0.32, 1] }}
          whileHover="hover"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact Salem Alsawil (al9wel) via WhatsApp"
          className="flex items-center justify-center gap-2 cursor-pointer"
          href="https://wa.me/+967736584524"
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
            Contact Me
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
            <ArrowBigRight size={32} />
          </motion.div>
        </motion.a>
      </div>
    </motion.section>
  );
};

export default Hero;
