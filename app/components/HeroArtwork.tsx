"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { oswald } from "../fonts";

const BRAND_LETTERS = ["A", "L", "9", "W", "E", "L"] as const;
const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

const HeroArtwork = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [isHovered, setIsHovered] = useState(false);

  // Normalized pointer (-1..1) for subtle silkscreen optical parallax
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  const shellX = useSpring(useTransform(normX, [-1, 1], [-12, 12]), {
    stiffness: 150,
    damping: 22,
  });
  const shellY = useSpring(useTransform(normY, [-1, 1], [-7, 7]), {
    stiffness: 150,
    damping: 22,
  });

  const solidX = useSpring(useTransform(normX, [-1, 1], [3, -3]), {
    stiffness: 200,
    damping: 26,
  });
  const solidY = useSpring(useTransform(normY, [-1, 1], [2, -2]), {
    stiffness: 200,
    damping: 26,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || shouldReduceMotion) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    normX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    normY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    setIsHovered(true);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    normX.set(0);
    normY.set(0);
  };

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="AL9WEL typographic signature"
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className="relative inline-grid place-items-center py-2 px-3 sm:py-3 sm:px-5 -ml-3 sm:-ml-5 select-none cursor-crosshair"
    >
      {/* Background outline shell ("AL9WEL") cleanly framing each foreground glyph */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 1.15, ease: EDITORIAL_EASE }}
        style={shouldReduceMotion ? undefined : { x: shellX, y: shellY }}
        className="pointer-events-none col-start-1 row-start-1 flex items-center justify-center"
      >
        <span
          className={`${oswald.className} block font-bold uppercase tracking-[0.06em] leading-[0.84] text-[5.05rem] sm:text-[6.45rem] md:text-[6.6rem] lg:text-[7.9rem] text-transparent transition-[-webkit-text-stroke-color] duration-500`}
          style={{
            WebkitTextStroke: isHovered
              ? "1px rgba(233, 231, 209, 0.28)"
              : "1px rgba(233, 231, 209, 0.15)",
          }}
        >
          AL9WEL
        </span>
      </motion.div>

      {/* Foreground solid AL9WEL wordmark with signature gold 9 */}
      <motion.div
        style={shouldReduceMotion ? undefined : { x: solidX, y: solidY }}
        className={`${oswald.className} relative z-10 col-start-1 row-start-1 flex items-baseline font-bold uppercase tracking-[0.055em] leading-[0.84] text-[4.15rem] sm:text-[5.3rem] md:text-[5.45rem] lg:text-[6.5rem] text-color1`}
      >
        {BRAND_LETTERS.map((char, index) => (
          <span key={index} className="inline-block overflow-hidden py-0.5">
            {shouldReduceMotion ? (
              <span className={`inline-block ${char === "9" ? "text-color2" : ""}`}>
                {char}
              </span>
            ) : (
              <motion.span
                className={`inline-block ${char === "9" ? "text-color2" : ""}`}
                initial={{ y: "108%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  delay: 0.34 + index * 0.055,
                  duration: 0.95,
                  ease: EDITORIAL_EASE,
                }}
                whileHover={{
                  y: -4,
                  transition: { type: "spring", stiffness: 340, damping: 20 },
                }}
              >
                {char}
              </motion.span>
            )}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default HeroArtwork;
