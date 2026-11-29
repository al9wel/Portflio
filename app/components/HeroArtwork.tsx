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
const DEFAULT_COORDS = "SPECIMEN // AL9WEL";

interface WordmarkLayerProps {
  inverted?: boolean;
  shouldReduceMotion: boolean;
  coordsElRef?: React.RefObject<HTMLSpanElement | null>;
}

const WordmarkLayer = ({
  inverted = false,
  shouldReduceMotion,
  coordsElRef,
}: WordmarkLayerProps) => {
  const ink = inverted ? "text-[#101010]" : "text-color1";
  const inkMuted = inverted ? "text-[#101010]/65" : "text-color1/40";
  const accent = inverted ? "text-[#101010]" : "text-color2";
  const rule = inverted
    ? "from-transparent via-[#101010]/30 to-transparent"
    : "from-transparent via-color1/20 to-transparent";
  const baseline = inverted
    ? "from-transparent via-[#101010]/20 to-transparent"
    : "from-transparent via-color1/12 to-transparent";

  return (
    <div className="relative flex h-full w-full flex-col justify-between py-2.5 sm:py-3.5 px-2 sm:px-4 select-none">
      {/* Top editorial hairline & quiet index */}
      <div className="relative flex items-center justify-between pb-2 font-mono text-[9px] sm:text-[10px] tracking-[0.22em] uppercase">
        <span className={inkMuted}>FIG. 01</span>
        <span className={inkMuted}>14.54°N · 49.12°E</span>
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r ${rule}`}
        />
      </div>

      {/* Monumental Open AL9WEL Wordmark */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r ${baseline}`}
        />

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

      {/* Bottom editorial hairline & live coordinates */}
      <div className="relative flex items-center justify-between pt-2 font-mono text-[9px] sm:text-[10px] tracking-[0.22em] uppercase">
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r ${rule}`}
        />
        <span ref={coordsElRef} className={`tabular-nums ${inkMuted}`}>
          {DEFAULT_COORDS}
        </span>
        <span className={`flex items-center gap-2 ${inkMuted}`}>
          <span>ALSAWIL</span>
          <span
            aria-hidden="true"
            className={`inline-block size-1.5 rounded-full ${
              inverted ? "bg-[#101010]" : "bg-color2/80"
            }`}
          />
        </span>
      </div>
    </div>
  );
};

const HeroArtwork = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const baseCoordsRef = useRef<HTMLSpanElement>(null);
  const invCoordsRef = useRef<HTMLSpanElement>(null);
  const slitCoordsRef = useRef<HTMLSpanElement>(null);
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

  const setCoordsDOM = (text: string) => {
    if (baseCoordsRef.current) baseCoordsRef.current.textContent = text;
    if (invCoordsRef.current) invCoordsRef.current.textContent = text;
    if (slitCoordsRef.current) slitCoordsRef.current.textContent = text;
  };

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

    const px = String(
      Math.max(0, Math.min(100, Math.round((x / rect.width) * 100)))
    ).padStart(3, "0");
    const py = String(
      Math.max(0, Math.min(100, Math.round((y / rect.height) * 100)))
    ).padStart(3, "0");
    setCoordsDOM(`X:${px} · Y:${py}`);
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
    setCoordsDOM(DEFAULT_COORDS);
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
      {/* Ghost outline echo layer with subtle optical parallax directly over page bg */}
      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { x: echoX, y: echoY }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <span
          className={`${oswald.className} select-none font-bold uppercase tracking-[0.09em] leading-none text-[5.3rem] sm:text-[7.2rem] md:text-[7.5rem] lg:text-[9rem] text-transparent`}
          style={{
            WebkitTextStroke: "1px rgba(233, 231, 209, 0.12)",
          }}
        >
          AL9WEL
        </span>
      </motion.div>

      {/* Open editorial base typography directly on site background + global noise */}
      <WordmarkLayer
        shouldReduceMotion={shouldReduceMotion}
        coordsElRef={baseCoordsRef}
      />

      {/* Subtle idle negative-ink scan slit across the wordmark */}
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
            isHovered ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="hero-scan-slit absolute inset-0 bg-color1">
            <WordmarkLayer
              inverted
              shouldReduceMotion
              coordsElRef={slitCoordsRef}
            />
          </div>
        </div>
      )}

      {/* Interactive circular editorial loupe aperture on mouse hover */}
      <motion.div
        aria-hidden="true"
        style={{ clipPath: loupeClipPath }}
        className="pointer-events-none absolute inset-0 z-20 bg-color1"
      >
        <WordmarkLayer
          inverted
          shouldReduceMotion
          coordsElRef={invCoordsRef}
        />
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
