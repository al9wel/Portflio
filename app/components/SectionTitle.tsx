"use client";

import { SunDim } from "lucide-react";
import { motion } from "motion/react";
import { bbhSans } from "../fonts";

const VIEWPORT = { once: false, amount: 0.15 as const };
const EASE = [0.22, 1, 0.36, 1] as const;

const SectionTitle = ({ title }: { title: string }) => {
  return (
    <div className="w-full p-2 mb-2 mt-12 flex justify-between items-center text-3xl sm:text-5xl md:text-[60px] lg:text-[85px] xl:text-[120px] text-center text-color1">
      <div
        aria-hidden="true"
        className="flex gap-2 justify-center items-center flex-col"
      >
        <SunDim className="size-5 sm:size-6 md:size-7 lg:size-8 xl:size-9" />
        <motion.div
          initial={{ opacity: 0, scaleY: 0 }}
          whileInView={{ opacity: 1, scaleY: 1 }}
          viewport={VIEWPORT}
          transition={{ duration: 1.65, ease: EASE }}
          className="w-2 sm:w-3 h-10 md:h-16 origin-center border border-color1 rounded-2xl"
        />
        <SunDim className="size-5 sm:size-6 md:size-7 lg:size-8 xl:size-9" />
      </div>

      <motion.h2
        initial={{ opacity: 0, y: -70 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 1.65, ease: EASE }}
        className={`${bbhSans.className} text-color1/80`}
      >
        {title}
      </motion.h2>

      <div
        aria-hidden="true"
        className="flex gap-2 justify-center items-center flex-col"
      >
        <SunDim className="size-5 sm:size-6 md:size-7 lg:size-8 xl:size-9" />
        <motion.div
          initial={{ opacity: 0, scaleY: 0 }}
          whileInView={{ opacity: 1, scaleY: 1 }}
          viewport={VIEWPORT}
          transition={{ duration: 1.65, ease: EASE }}
          className="w-2 sm:w-3 h-10 md:h-16 origin-center border border-color1 rounded-2xl"
        />
        <SunDim className="size-5 sm:size-6 md:size-7 lg:size-8 xl:size-9" />
      </div>
    </div>
  );
};

export default SectionTitle;
