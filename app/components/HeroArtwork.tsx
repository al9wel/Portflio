"use client";

import React, { useId, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { Oswald } from "next/font/google";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["600", "700"],
});

const BRAND_LETTERS = ["A", "L", "9", "W", "E", "L"] as const;

interface PlateLayersProps {
  inverted?: boolean;
  shouldReduceMotion: boolean;
  coordsText: string;
}

const PlateContent = ({
  inverted = false,
  shouldReduceMotion,
  coordsText,
}: PlateLayersProps) => {
  const ink = inverted ? "text-[#0b0b0b]" : "text-color1";
  const inkMuted = inverted ? "text-[#0b0b0b]/60" : "text-color1/45";
  const line = inverted ? "border-[#0b0b0b]/35" : "border-color1/25";
  const divider = inverted ? "bg-[#0b0b0b]/20" : "bg-color1/12";
  const dot = inverted ? "bg-[#0b0b0b]" : "bg-color1/70";

  return (
    <div className="relative flex h-full w-full flex-col justify-between p-3.5 sm:p-5 select-none">
      {/* Architectural corner crop marks */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 border-t border-l ${line}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-2 right-2 h-2.5 w-2.5 border-t border-r ${line}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-2 left-2 h-2.5 w-2.5 border-b border-l ${line}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-2 right-2 h-2.5 w-2.5 border-b border-r ${line}`}
      />

      {/* Top archival metadata bar */}
      <div
        className={`flex items-center justify-between font-mono text-[9px] sm:text-[10px] tracking-[0.22em] uppercase ${inkMuted}`}
      >
        <span>FIG. 01 // PLATE</span>
        <span>14.5425°N · 49.1242°E</span>
      </div>

      {/* Subtle architectural baseline guide behind typography */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 ${divider}`}
        />

        {/* Monumental AL9WEL Wordmark */}
        <div
          className={`${oswald.className} relative z-10 flex items-baseline justify-center font-bold uppercase tracking-[0.06em] leading-[0.86] text-[4.1rem] sm:text-[5.8rem] md:text-[6.2rem] lg:text-[7.4rem] ${ink}`}
        >
          {BRAND_LETTERS.map((char, index) => (
            <span
              key={`${inverted ? "inv" : "base"}-${index}`}
              className="inline-block overflow-hidden py-1"
            >
              {inverted || shouldReduceMotion ? (
                <span className="inline-block">{char}</span>
              ) : (
                <motion.span
                  className="inline-block"
                  initial={{ y: "112%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    delay: 0.42 + index * 0.065,
                    duration: 0.95,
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

      {/* Bottom archival index bar */}
      <div
        className={`flex items-center justify-between font-mono text-[9px] sm:text-[10px] tracking-[0.22em] uppercase ${inkMuted}`}
      >
        <span className="tabular-nums">{coordsText}</span>
        <span className="flex items-center gap-2">
          <span>MONO / GRAIN</span>
          <span
            aria-hidden="true"
            className={`inline-block h-1.5 w-1.5 ${dot}`}
          />
        </span>
      </div>
    </div>
  );
};

const HeroArtwork = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const grainFilterId = useId().replace(/:/g, "");
  const shouldReduceMotion = useReducedMotion() ?? false;

  const [isHovered, setIsHovered] = useState(false);
  const [coordsText, setCoordsText] = useState("SPECIMEN // AL9WEL");
  const lastCoordsRef = useRef("SPECIMEN // AL9WEL");

  // Pointer coordinates relative to container (in pixels)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  // Normalized pointer (-1..1) for subtle optical parallax
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  // Optical loupe radius
  const targetRadius = useMotionValue(0);

  const springX = useSpring(pointerX, { stiffness: 320, damping: 32, mass: 0.5 });
  const springY = useSpring(pointerY, { stiffness: 320, damping: 32, mass: 0.5 });
  const springRadius = useSpring(targetRadius, {
    stiffness: 260,
    damping: 28,
    mass: 0.6,
  });

  const echoX = useSpring(useTransform(normX, [-1, 1], [-12, 12]), {
    stiffness: 140,
    damping: 22,
  });
  const echoY = useSpring(useTransform(normY, [-1, 1], [-7, 7]), {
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

    const px = String(Math.max(0, Math.min(100, Math.round((x / rect.width) * 100)))).padStart(3, "0");
    const py = String(Math.max(0, Math.min(100, Math.round((y / rect.height) * 100)))).padStart(3, "0");
    const nextCoords = `X:${px}  Y:${py}`;
    if (nextCoords !== lastCoordsRef.current) {
      lastCoordsRef.current = nextCoords;
      setCoordsText(nextCoords);
    }
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      pointerX.jump(x);
      pointerY.jump(y);
    }
    setIsHovered(true);
    targetRadius.set(84);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    targetRadius.set(0);
    normX.set(0);
    normY.set(0);
    lastCoordsRef.current = "SPECIMEN // AL9WEL";
    setCoordsText("SPECIMEN // AL9WEL");
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    targetRadius.set(122);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    targetRadius.set(isHovered ? 84 : 0);
  };

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="AL9WEL monochrome kinetic typography specimen"
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="group relative h-full w-full overflow-hidden rounded-lg border border-color1/20 bg-[#0b0b0b] cursor-crosshair shadow-[0_20px_60px_rgba(0,0,0,0.65)]"
    >
      {/* Subtle tonal depth + darkroom vignette (strictly monochrome) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(233,231,209,0.06) 0%, rgba(11,11,11,0.15) 55%, rgba(0,0,0,0.72) 100%)",
        }}
      />

      {/* Ghost outline echo layer with subtle optical pointer parallax */}
      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { x: echoX, y: echoY }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <span
          className={`${oswald.className} select-none font-bold uppercase tracking-[0.09em] leading-none text-[5.1rem] sm:text-[6.8rem] md:text-[7.1rem] lg:text-[8.4rem] text-transparent`}
          style={{
            WebkitTextStroke: "1px rgba(233, 231, 209, 0.14)",
          }}
        >
          AL9WEL
        </span>
      </motion.div>

      {/* Base darkroom print layer (Cream ink on obsidian paper) */}
      <PlateContent
        shouldReduceMotion={shouldReduceMotion}
        coordsText={coordsText}
      />

      {/* One-time calibration sweep on initial reveal */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ x: "-100%", opacity: 0.7 }}
          animate={{ x: "100%", opacity: 0 }}
          transition={{
            delay: 0.45,
            duration: 1.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-color1/15 to-transparent"
        />
      )}

      {/* Idle & Mobile Darkroom Scan-Slit (negative film inversion strip) */}
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
            isHovered ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="hero-scan-slit absolute inset-0 bg-color1">
            <PlateContent
              inverted
              shouldReduceMotion
              coordsText={coordsText}
            />
          </div>
        </div>
      )}

      {/* Interactive Desktop Optical Loupe (circular darkroom negative aperture) */}
      <motion.div
        aria-hidden="true"
        style={{ clipPath: loupeClipPath }}
        className="pointer-events-none absolute inset-0 z-20 bg-color1"
      >
        <PlateContent
          inverted
          shouldReduceMotion
          coordsText={coordsText}
        />
      </motion.div>

      {/* Precision crosshair ring tracking cursor inside the plate */}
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
          <div className="relative flex h-6 w-6 items-center justify-center">
            <span className="absolute h-px w-4 bg-[#0b0b0b]/60" />
            <span className="absolute h-4 w-px bg-[#0b0b0b]/60" />
          </div>
        </motion.div>
      )}

      {/* Procedural SVG photographic film-grain overlay (unites both positive & negative layers) */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-40 h-full w-full opacity-[0.32] mix-blend-overlay"
      >
        <filter id={grainFilterId}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.88"
            numOctaves="4"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${grainFilterId})`} />
      </svg>

      {/* Extra subtle analog noise texture matching global site grain */}
      <div
        aria-hidden="true"
        className="noise pointer-events-none z-40 opacity-[0.22]"
      />
    </div>
  );
};

export default HeroArtwork;
