"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { oswald } from "../fonts";

const BRAND_LETTERS = ["A", "L", "9", "W", "E", "L"] as const;

interface WordmarkLayerProps {
  inverted?: boolean;
  shouldReduceMotion: boolean;
}

const WordmarkLayer = ({
  inverted = false,
  shouldReduceMotion,
}: WordmarkLayerProps) => {
  const ink = inverted ? "text-[#101010]" : "text-color1";
  const accent = inverted ? "text-[#101010]" : "text-color2";

  return (
    <div className="relative flex h-full w-full items-center justify-center select-none">
      {/* Monumental Open AL9WEL Wordmark */}
      <div
        className={`${oswald.className} relative z-10 flex items-baseline justify-center font-bold uppercase tracking-[0.06em] leading-[0.86] text-[4.3rem] sm:text-[6.1rem] md:text-[6.4rem] lg:text-[7.8rem] ${ink}`}
      >
        {BRAND_LETTERS.map((char, index) => (
          <span
            key={`${inverted ? "inv" : "base"}-${index}`}
            className="inline-block overflow-hidden py-1"
          >
            {inverted || shouldReduceMotion ? (
              <span className={`inline-block ${char === "9" ? accent : ""}`}>
                {char}
              </span>
            ) : (
              <motion.span
                className={`inline-block ${char === "9" ? accent : ""}`}
                initial={{ y: "105%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  delay: 0.38 + index * 0.065,
                  duration: 1.0,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {char}
              </motion.span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
};

const HeroArtwork = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion() ?? false;

  const [isHovered, setIsHovered] = useState(false);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const targetRadius = useMotionValue(0);

  const springX = useSpring(pointerX, { stiffness: 320, damping: 32, mass: 0.5 });
  const springY = useSpring(pointerY, { stiffness: 320, damping: 32, mass: 0.5 });
  const springRadius = useSpring(targetRadius, {
    stiffness: 260,
    damping: 28,
    mass: 0.6,
  });

  const echoX = useSpring(useTransform(normX, [-1, 1], [-14, 14]), {
    stiffness: 140,
    damping: 22,
  });
  const echoY = useSpring(useTransform(normY, [-1, 1], [-8, 8]), {
    stiffness: 140,
    damping: 22,
  });

  const loupeClipPath = useMotionTemplate`circle(${springRadius}px at ${springX}px ${springY}px)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    pointerX.set(x);
    pointerY.set(y);
    normX.set((x / rect.width) * 2 - 1);
    normY.set((y / rect.height) * 2 - 1);
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      pointerX.jump(e.clientX - rect.left);
      pointerY.jump(e.clientY - rect.top);
    }
    setIsHovered(true);
    targetRadius.set(82);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    targetRadius.set(0);
    normX.set(0);
    normY.set(0);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    targetRadius.set(118);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    targetRadius.set(isHovered ? 82 : 0);
  };

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="AL9WEL editorial kinetic typography specimen"
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="group relative h-full w-full overflow-hidden cursor-crosshair"
    >
      {/* Ghost outline shell layer with subtle optical parallax */}
      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { x: echoX, y: echoY }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <span
          className={`${oswald.className} select-none font-bold uppercase tracking-[0.09em] leading-none text-[5.3rem] sm:text-[7.2rem] md:text-[7.5rem] lg:text-[9rem] text-transparent`}
          style={{
            WebkitTextStroke: "1px rgba(233, 231, 209, 0.14)",
          }}
        >
          AL9WEL
        </span>
      </motion.div>

      {/* Open editorial base typography directly on site background */}
      <WordmarkLayer shouldReduceMotion={shouldReduceMotion} />

      {/* Interactive circular editorial loupe aperture on mouse hover */}
      <motion.div
        aria-hidden="true"
        style={{ clipPath: loupeClipPath }}
        className="pointer-events-none absolute inset-0 z-20 bg-color1"
      >
        <WordmarkLayer inverted shouldReduceMotion />
      </motion.div>

      {/* Minimal precision crosshair tracking cursor inside the loupe */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{
            x: springX,
            y: springY,
            opacity: isHovered ? 1 : 0,
          }}
          className="pointer-events-none absolute top-0 left-0 z-30 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200"
        >
          <div className="relative flex h-5 w-5 items-center justify-center">
            <span className="absolute h-px w-3.5 bg-[#101010]/65" />
            <span className="absolute h-3.5 w-px bg-[#101010]/65" />
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default HeroArtwork;
