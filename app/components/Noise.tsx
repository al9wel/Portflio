"use client";

import { useEffect, useRef } from "react";

interface NoiseProps {
  /** Opacity alpha per grain pixel (0-255). Default: 16 (~6% subtle cinema grain) */
  patternAlpha?: number;
  /** Milliseconds between grain refreshes (~75ms ≈ 13fps authentic analog grain) */
  refreshIntervalMs?: number;
  /** Optional custom positioning classes (defaults to fixed full-screen background) */
  className?: string;
}

const Noise = ({
  patternAlpha = 16,
  refreshIntervalMs = 75,
  className = "pointer-events-none fixed inset-0 -z-[1] h-full w-full select-none",
}: NoiseProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 768;
    let height = 432;
    let imageData: ImageData;
    let buffer32: Uint32Array;

    const configureSize = () => {
      const isPortrait = window.innerHeight > window.innerWidth;
      width = isPortrait ? 432 : 768;
      height = isPortrait ? 768 : 432;
      canvas.width = width;
      canvas.height = height;
      imageData = ctx.createImageData(width, height);
      buffer32 = new Uint32Array(imageData.data.buffer);
    };

    configureSize();

    // Fast Xorshift32 PRNG — ~10x faster than Math.random()
    let seed = (Date.now() ^ 0x9e3779b9) >>> 0;
    const alphaMask = (patternAlpha & 0xff) << 24;

    const drawGrain = () => {
      const len = buffer32.length;
      let s = seed;
      for (let i = 0; i < len; i++) {
        s ^= s << 13;
        s ^= s >>> 17;
        s ^= s << 5;
        const v = s & 0xff;
        buffer32[i] = alphaMask | (v << 16) | (v << 8) | v;
      }
      seed = s;
      ctx.putImageData(imageData, 0, 0);
    };

    drawGrain();

    if (prefersReduced) {
      return;
    }

    let animationId = 0;
    let lastDraw = 0;

    const loop = (now: number) => {
      if (!document.hidden && now - lastDraw >= refreshIntervalMs) {
        drawGrain();
        lastDraw = now;
      }
      animationId = window.requestAnimationFrame(loop);
    };

    animationId = window.requestAnimationFrame(loop);

    const handleResize = () => {
      const nextIsPortrait = window.innerHeight > window.innerWidth;
      const currentIsPortrait = height > width;
      if (nextIsPortrait !== currentIsPortrait) {
        configureSize();
        drawGrain();
      }
    };

    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, [patternAlpha, refreshIntervalMs]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{ imageRendering: "pixelated" }}
    />
  );
};

export default Noise;
