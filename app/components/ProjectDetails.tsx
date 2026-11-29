"use client";
import { useEffect, useState } from "react";
import Image, { StaticImageData } from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { SiGithub } from "react-icons/si";
import { oswald } from "../fonts";
import Noise from "./Noise";

const IMAGE_LOADERS = {
  "wadi-alain-org": () => import("../assets/images/wadi-alain-org.jpg"),
  files: () => import("../assets/images/files.jpg"),
  portflio: () => import("../assets/images/portflio.png"),
  midad: () => import("../assets/images/midad.png"),
  "wasl-evancode": () => import("../assets/images/wasl-evancode.png"),
  alkhair: () => import("../assets/images/alkhair.png"),
  hadramedia: () => import("../assets/images/hadramedia.jpg"),
  weather: () => import("../assets/images/weather.png"),
  animated: () => import("../assets/images/animated.png"),
  todolist: () => import("../assets/images/todolist.png"),
  tawasol: () => import("../assets/images/tawasol.png"),
  prayer: () => import("../assets/images/prayertimes.png"),
  xo: () => import("../assets/images/tictactoe.png"),
  skills: () => import("../assets/images/skills.png"),
} as const;

export type ProjectImageKey = keyof typeof IMAGE_LOADERS;

type ComponentProps = {
  title: string;
  description: string;
  features: string[];
  githup: string;
  preview?: string;
  color: string;
  imageKey?: ProjectImageKey;
  tech: React.ReactNode[];
  closeModal: () => void;
};

const ProjectDetails = ({
  title,
  tech,
  description,
  color,
  features,
  githup,
  preview,
  imageKey,
  closeModal,
}: ComponentProps) => {
  const [image, setImage] = useState<StaticImageData | null>(null);
  const [imgLoaded, setImgLoaded] = useState(false);

  const accentBg = color.replace("/40", "");
  const displayHost = preview
    ? preview.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : "private / internal archive";

  useEffect(() => {
    let active = true;
    if (!imageKey) return;

    IMAGE_LOADERS[imageKey]()
      .then((mod) => {
        if (active) setImage(mod.default);
      })
      .catch(() => {
        if (active) setImage(null);
      });

    return () => {
      active = false;
    };
  }, [imageKey]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeModal]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} project details`}
      onClick={closeModal}
      className="fixed z-50 inset-0 flex items-center justify-center w-full h-full p-3 sm:p-6 bg-black/70 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="bg-color9 text-[#141412] rounded-tl-[28px] rounded-br-[28px] rounded-tr-sm rounded-bl-sm w-full max-w-[94vw] md:max-w-4xl h-[86vh] md:h-[76vh] max-h-[760px] md:max-h-[600px] flex flex-col overflow-hidden relative shadow-[0_32px_90px_rgba(0,0,0,0.75)] border border-black/30"
      >
        {/* Top Archival Registration Header */}
        <div className="relative z-10 shrink-0 flex items-center justify-between gap-3 px-4 sm:px-6 py-2.5 border-b border-black/20">
          <div className="flex items-center gap-3 min-w-0">
            <div aria-hidden="true" className="flex items-center gap-1.5 shrink-0">
              <span className="size-2.5 rounded-full border-[1.5px] border-black/70" />
              <span className="size-2.5 rounded-full bg-black/75" />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-black/60 truncate">
              DOSSIER // SELECTED WORK
            </span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <span className="hidden sm:inline font-mono text-[10px] tracking-[0.2em] text-black/45">
              ESC
            </span>
            <button
              onClick={closeModal}
              aria-label="Close project details"
              className="size-7 sm:size-8 flex items-center justify-center rounded-sm border border-black/35 text-black/80 hover:bg-[#141412] hover:text-color1 hover:border-[#141412] transition-colors duration-200 cursor-pointer"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        {/* Editorial Spread Body: Stacked on mobile, 2-column magazine spread on desktop */}
        <div className="relative z-10 flex-1 min-h-0 flex flex-col md:grid md:grid-cols-[1.15fr_1fr] overflow-y-auto md:overflow-hidden dialog-scrollbar">
          {/* Left Bay: Darkroom Exhibition Plate */}
          {imageKey && (
            <div className="group relative bg-[#161613] md:border-r border-b md:border-b-0 border-black/25 px-4 py-4 sm:px-6 sm:py-5 flex flex-col justify-between shrink-0 md:h-full">
              <div className="flex items-center justify-between gap-2 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-color1/45">
                <span className="flex items-center gap-2">
                  <span className={`size-2 rounded-full ${accentBg}`} />
                  <span>PLATE // 01</span>
                </span>
                <span>16:9</span>
              </div>

              {/* Exhibition Contact Print with 4-corner Swiss registration marks */}
              <div className="relative my-3.5 md:my-auto p-2.5 sm:p-3.5">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 size-2.5 border-t border-l border-color1/40"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 size-2.5 border-t border-r border-color1/40"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 size-2.5 border-b border-l border-color1/40"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 right-0 size-2.5 border-b border-r border-color1/40"
                />

                <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-[#0e0e0c] border border-color1/25 shadow-[0_8px_24px_rgba(0,0,0,0.35)]">
                  {!imgLoaded && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center bg-[#141411] animate-pulse"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-color1/35">
                        LOADING PREVIEW...
                      </span>
                    </div>
                  )}
                  {image && (
                    <Image
                      src={image}
                      alt={`${title} — web application by Salem Ahmed Alsawil (al9wel)`}
                      fill
                      sizes="(max-width: 768px) 92vw, 480px"
                      quality={85}
                      onLoad={() => setImgLoaded(true)}
                      className={`object-contain transition-all duration-500 ease-out group-hover:scale-[1.02] ${
                        imgLoaded ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2 border-t border-color1/12 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-color1/50">
                <span className="truncate">{displayHost}</span>
                {preview ? (
                  <Link
                    href={preview}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-color2 hover:text-color1 transition-colors shrink-0"
                  >
                    <span>LIVE</span>
                    <ArrowUpRight className="size-3" />
                  </Link>
                ) : (
                  <span className="text-color1/35 shrink-0">OFFLINE</span>
                )}
              </div>
            </div>
          )}

          {/* Right Bay: Archival Brief & Numbered Specs */}
          <div className="md:min-h-0 md:overflow-y-auto dialog-scrollbar px-5 py-5 sm:px-6 sm:py-6 flex flex-col gap-4">
            <div>
              <h3
                className={`${oswald.className} text-3xl sm:text-[2.2rem] font-bold uppercase tracking-[0.03em] leading-[0.95] text-[#141412]`}
              >
                {title}
              </h3>
              <div className="mt-3 flex items-center gap-2.5">
                <span className={`h-1.5 w-10 rounded-full shrink-0 ${accentBg}`} />
                <span className="h-px flex-1 bg-black/20" />
              </div>
            </div>

            <p className="text-xs sm:text-[13px] leading-relaxed text-black/80">
              {description}
            </p>

            {features.length > 0 && (
              <div className="flex flex-col gap-1 pt-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-black/50 mb-1">
                  KEY HIGHLIGHTS
                </span>
                <ol className="flex flex-col gap-2.5">
                  {features.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 border-t border-black/15 pt-2.5 text-xs leading-relaxed text-black/75"
                    >
                      <span className="font-mono text-[10px] font-bold tracking-widest text-black/45 pt-0.5 shrink-0">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </div>

        {/* Fixed Bottom Stack & Action Bar */}
        <div className="relative z-10 shrink-0 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 border-t border-black/20">
          <div className="flex flex-wrap items-center gap-1.5">
            {tech.map((item, idx) => (
              <span
                key={idx}
                className="text-[#141412] border border-black/45 p-1.5 rounded-full flex items-center justify-center [&>svg]:size-4 sm:[&>svg]:size-5"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={githup}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${title} source code on GitHub`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-[#141412] text-[#141412] hover:bg-[#141412] hover:text-color1 text-[11px] uppercase tracking-[0.14em] font-semibold transition-colors duration-200"
            >
              <SiGithub className="size-3.5" />
              <span>Code</span>
            </Link>
            {preview && (
              <Link
                href={preview}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open live preview of ${title}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-[#141412] text-color1 hover:bg-[#141412]/85 text-[11px] uppercase tracking-[0.14em] font-semibold transition-colors duration-200"
              >
                <span>Preview</span>
                <ArrowUpRight className="size-3.5" />
              </Link>
            )}
          </div>
        </div>

        {/* Single unified live grain layer across the entire dossier sheet */}
        <Noise
          patternAlpha={14}
          refreshIntervalMs={95}
          className="pointer-events-none absolute inset-0 z-30 h-full w-full select-none"
        />
      </motion.div>
    </div>
  );
};

export default ProjectDetails;
