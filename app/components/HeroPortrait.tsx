"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import heroCutout from "../assets/images/hero-cutout.png";

interface GlitchSlice {
  yNorm: number;
  hNorm: number;
  offsetPx: number;
  scaleX: number;
}

const HeroPortrait = () => {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [canvasReady, setCanvasReady] = useState(false);

  // Interactive pointer state for live hover/touch glitch-warp
  const pointerState = useRef({
    active: false,
    xNorm: 0.5,
    yNorm: 0.5,
    energy: 0,
  });

  useEffect(() => {
    if (shouldReduceMotion) return;

    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let disposed = false;
    let rafId = 0;

    // Pre-generate a fast reusable 256x256 monochrome static-noise tile
    const grainTile = document.createElement("canvas");
    grainTile.width = 256;
    grainTile.height = 256;
    const gCtx = grainTile.getContext("2d");
    if (gCtx) {
      const imgData = gCtx.createImageData(256, 256);
      const buf = new Uint32Array(imgData.data.buffer);
      let seed = 0x6d2b79f5;
      for (let i = 0; i < buf.length; i++) {
        seed ^= seed << 13;
        seed ^= seed >>> 17;
        seed ^= seed << 5;
        const v = (seed & 0xff) > 128 ? 245 : 12;
        const alpha = 28 + ((seed >>> 8) & 0x2f); // ~11%–29% crisp monochrome static
        buf[i] = (alpha << 24) | (v << 16) | (v << 8) | v;
      }
      gCtx.putImageData(imgData, 0, 0);
    }

    const sourceImg = new window.Image();
    sourceImg.decoding = "async";
    sourceImg.src = heroCutout.src;

    let cw = 0;
    let ch = 0;
    let dpr = 1;

    const syncSize = () => {
      if (!wrapper || !canvas) return;
      const rect = wrapper.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = Math.max(1, Math.round(rect.width));
      ch = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
    };

    const startTime = performance.now();
    let lastFrameTime = 0;
    let nextBurstAt = startTime + 1800;
    let burstUntil = startTime + 1150; // Initial entrance signal lock-in glitch-warp!
    let activeSlices: GlitchSlice[] = [];
    let rngSeed = 0x9e3779b9;

    const nextRand = () => {
      rngSeed ^= rngSeed << 13;
      rngSeed ^= rngSeed >>> 17;
      rngSeed ^= rngSeed << 5;
      return ((rngSeed >>> 0) % 10000) / 10000;
    };

      const rebuildSlices = (intensity: number) => {
      const count = 2 + Math.floor(nextRand() * 3);
      const slices: GlitchSlice[] = [];
      for (let i = 0; i < count; i++) {
        slices.push({
          yNorm: 0.1 + nextRand() * 0.8,
          hNorm: 0.018 + nextRand() * 0.065,
          offsetPx: (nextRand() * 2 - 1) * 12 * intensity,
          scaleX: 1 + (nextRand() * 2 - 1) * 0.03 * intensity,
        });
      }
      activeSlices = slices;
    };

    rebuildSlices(0.9);

    const renderFrame = (now: number) => {
      if (disposed) return;
      rafId = window.requestAnimationFrame(renderFrame);

      // ~30fps cadence gives authentic analog broadcast static & keeps CPU tiny
      if (now - lastFrameTime < 32) return;
      lastFrameTime = now;

      if (!sourceImg.complete || sourceImg.naturalWidth === 0) return;
      if (cw === 0 || ch === 0) syncSize();

      // Decay or boost pointer hover energy smoothly
      const ptr = pointerState.current;
      if (ptr.active) {
        ptr.energy = Math.min(1, ptr.energy + 0.16);
      } else {
        ptr.energy = Math.max(0, ptr.energy - 0.08);
      }

      // Trigger periodic organic glitch-warp bursts every ~2.8s - 4.6s
      if (now >= nextBurstAt) {
        const duration = 200 + nextRand() * 220;
        burstUntil = now + duration;
        nextBurstAt = now + duration + 2600 + nextRand() * 2000;
        rebuildSlices(0.8 + nextRand() * 0.3);
      }

      const inAutoBurst = now < burstUntil;
      if (inAutoBurst && nextRand() > 0.45) {
        rebuildSlices(now - startTime < 1300 ? 0.85 : 0.72);
      } else if (ptr.energy > 0.15 && nextRand() > 0.58) {
        rebuildSlices(0.65 * ptr.energy);
      }

      const burstStrength = inAutoBurst
        ? now - startTime < 1300
          ? Math.max(0, 1 - (now - startTime) / 1300)
          : 0.82
        : 0;
      const totalGlitch = Math.min(1.05, burstStrength + ptr.energy * 0.85);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cw, ch);

      // Compute object-contain + object-bottom placement with small side headroom for warp
      const imgAspect = sourceImg.naturalWidth / sourceImg.naturalHeight;
      const padX = 14;
      const availW = cw - padX * 2;
      const availH = ch;
      let drawW = availW;
      let drawH = drawW / imgAspect;
      if (drawH > availH) {
        drawH = availH;
        drawW = drawH * imgAspect;
      }
      const baseX = (cw - drawW) / 2;
      const baseY = ch - drawH;

      // High-density 132 scan-strips for silky-smooth wave-warp + razor-sharp glitch tears
      const STRIPS = 132;
      const srcStripH = sourceImg.naturalHeight / STRIPS;
      const dstStripH = drawH / STRIPS;
      const timeSec = (now - startTime) * 0.001;

      // Subtle monochrome ghost echo during active glitch/warp
      if (totalGlitch > 0.18) {
        ctx.save();
        ctx.globalAlpha = 0.22 * Math.min(1, totalGlitch);
        const ghostShift = Math.sin(timeSec * 26) * 6.5 * totalGlitch;
        ctx.drawImage(
          sourceImg,
          0,
          0,
          sourceImg.naturalWidth,
          sourceImg.naturalHeight,
          baseX + ghostShift,
          baseY - 1.2 * totalGlitch,
          drawW,
          drawH
        );
        ctx.restore();
      }

      for (let i = 0; i < STRIPS; i++) {
        const yNorm = i / STRIPS;
        const sy = i * srcStripH;
        const dy = baseY + i * dstStripH;

        // 1. Continuous subtle analog VHS tracking drift + smooth sinusoidal wave WARP
        const subtleDrift = Math.sin(yNorm * 12 + timeSec * 6.5) * 0.4;
        const burstWave =
          totalGlitch > 0.02
            ? Math.sin(yNorm * 16 - timeSec * 20) * 5.2 * totalGlitch +
              Math.sin(yNorm * 34 + timeSec * 29) * 1.8 * totalGlitch
            : 0;

        // 2. Smooth localized magnetic wave-warp around cursor Y when hovered
        let pointerWarp = 0;
        let pointerScaleX = 1;
        if (ptr.energy > 0.02) {
          const distY = Math.abs(yNorm - ptr.yNorm);
          const falloff = Math.exp(-(distY * distY) / 0.022);
          pointerWarp =
            Math.sin((yNorm - ptr.yNorm) * 28 + timeSec * 18) *
            8.5 *
            falloff *
            ptr.energy;
          pointerScaleX = 1 + 0.028 * falloff * ptr.energy;
        }

        // 3. Discrete horizontal glitch slice tears
        let sliceOffset = 0;
        let sliceScale = 1;
        if (totalGlitch > 0.08) {
          for (let s = 0; s < activeSlices.length; s++) {
            const sl = activeSlices[s];
            if (yNorm >= sl.yNorm && yNorm <= sl.yNorm + sl.hNorm) {
              sliceOffset += sl.offsetPx * totalGlitch;
              sliceScale *= sl.scaleX;
            }
          }
        }

        const totalScaleX = pointerScaleX * sliceScale;
        const stripW = drawW * totalScaleX;
        const dx =
          baseX -
          (stripW - drawW) * 0.5 +
          subtleDrift +
          burstWave +
          pointerWarp +
          sliceOffset;

        ctx.drawImage(
          sourceImg,
          0,
          sy,
          sourceImg.naturalWidth,
          srcStripH + 0.8,
          dx,
          dy,
          stripW,
          dstStripH + 0.65
        );
      }

      // 4. Live animated static snow strictly inside the portrait silhouette ("source-atop" = ZERO background box!)
      ctx.save();
      ctx.globalCompositeOperation = "source-atop";
      ctx.globalAlpha = 0.24 + 0.26 * Math.min(1, totalGlitch);
      const ox = -Math.floor(nextRand() * 128);
      const oy = -Math.floor(nextRand() * 128);
      for (let gx = ox; gx < cw; gx += 256) {
        for (let gy = oy; gy < ch; gy += 256) {
          ctx.drawImage(grainTile, gx, gy);
        }
      }

      // Brief horizontal white-static interference flash line during strong glitch bursts
      if (totalGlitch > 0.35 && activeSlices.length > 0) {
        const sl = activeSlices[0];
        ctx.fillStyle = `rgba(233, 231, 209, ${(0.14 * totalGlitch).toFixed(3)})`;
        ctx.fillRect(0, baseY + sl.yNorm * drawH, cw, Math.max(1.5, sl.hNorm * drawH * 0.4));
      }
      ctx.restore();
    };

    const onImageReady = () => {
      if (disposed) return;
      syncSize();
      setCanvasReady(true);
      rafId = window.requestAnimationFrame(renderFrame);
    };

    if (sourceImg.complete && sourceImg.naturalWidth > 0) {
      onImageReady();
    } else {
      sourceImg.onload = onImageReady;
    }

    const resizeObserver = new ResizeObserver(() => syncSize());
    resizeObserver.observe(wrapper);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, [shouldReduceMotion]);

  const updatePointer = (clientX: number, clientY: number) => {
    const rect = wrapperRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerState.current.xNorm = Math.max(
      0,
      Math.min(1, (clientX - rect.left) / rect.width)
    );
    pointerState.current.yNorm = Math.max(
      0,
      Math.min(1, (clientY - rect.top) / rect.height)
    );
  };

  return (
    <div
      ref={wrapperRef}
      onPointerEnter={(e) => {
        pointerState.current.active = true;
        updatePointer(e.clientX, e.clientY);
      }}
      onPointerMove={(e) => {
        pointerState.current.active = true;
        updatePointer(e.clientX, e.clientY);
      }}
      onPointerLeave={() => {
        pointerState.current.active = false;
      }}
      onPointerDown={(e) => {
        pointerState.current.active = true;
        pointerState.current.energy = 1;
        updatePointer(e.clientX, e.clientY);
      }}
      className="relative w-46 h-52 sm:w-52 sm:h-60 md:w-60 md:h-66 lg:w-68 lg:h-72 overflow-hidden pt-2 cursor-crosshair select-none"
    >
      {/* Subtle monochrome studio backlight */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 64% at 50% 52%, rgba(233, 231, 209, 0.085) 0%, rgba(233, 231, 209, 0.025) 48%, transparent 76%)",
        }}
      />

      {/* Rise + optical blur-fade entrance container */}
      <motion.div
        initial={
          shouldReduceMotion
            ? false
            : {
                opacity: 0,
                y: 38,
                scale: 0.95,
                filter: "blur(14px)",
              }
        }
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
        }}
        transition={{
          delay: 0.28,
          duration: 1.3,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative h-full w-full will-change-[transform,opacity,filter] drop-shadow-[0_10px_26px_rgba(0,0,0,0.82)]"
      >
        {/* SSR & Accessibility base image (visible instantly before hydration and for reduced-motion) */}
        <Image
          src={heroCutout}
          alt="Salem Ahmed Saeed Alsawil (al9wel) — Frontend Developer"
          fill
          priority
          sizes="(max-width: 640px) 184px, (max-width: 768px) 208px, 272px"
          className={`object-contain object-bottom grayscale contrast-110 transition-opacity duration-200 ${
            canvasReady && !shouldReduceMotion ? "opacity-0" : "opacity-100"
          }`}
        />

        {/* High-DPI Analog Static Noise + Glitch-Warp Canvas */}
        {!shouldReduceMotion && (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-200 ${
              canvasReady ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
      </motion.div>
    </div>
  );
};

export default HeroPortrait;
