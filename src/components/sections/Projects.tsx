"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useButtonClickSound } from "@/hooks/useButtonClickSound";
import { useProjectHoverSound } from "@/hooks/useProjectHoverSound";
import {
  CURSOR_VIEW_HOVER_EVENT,
  type CursorViewHoverDetail,
} from "@/components/CustomCursor";
import { projects, type Project } from "@/data/projects";

function setCursorViewHover(active: boolean, variant?: "disabled") {
  const detail: CursorViewHoverDetail = variant ? { active, variant } : active;
  window.dispatchEvent(new CustomEvent(CURSOR_VIEW_HOVER_EVENT, { detail }));
}

const IN_PROGRESS_SLUGS = new Set<string>();

function isCoarsePointerDevice() {
  return typeof window !== "undefined" && window.matchMedia("(hover: none), (pointer: coarse)").matches;
}

/**
 * Plays the hero video only while at least half of it is on screen: it starts
 * from the beginning each time it scrolls into view and pauses when it leaves.
 * Works the same on phones: the video is forced muted + inline (iOS Safari only
 * lets muted inline videos start without a tap), and if the browser still
 * refuses to start it (e.g. iPhone Low Power Mode) it retries on the next touch.
 */
function useScrollPlayback() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");

    let visible = false;
    let wasHidden = true;
    let waitingForGesture = false;

    const retryOnGesture = () => {
      waitingForGesture = false;
      if (visible) void video.play().catch(() => {});
    };

    const start = () => {
      video.play().catch(() => {
        if (waitingForGesture) return;
        waitingForGesture = true;
        window.addEventListener("touchend", retryOnGesture, { once: true, passive: true });
        window.addEventListener("click", retryOnGesture, { once: true });
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.5) {
          visible = true;
          if (wasHidden) video.currentTime = 0;
          wasHidden = false;
          start();
        } else {
          visible = false;
          video.pause();
          if (!entry.isIntersecting) wasHidden = true;
        }
      },
      { threshold: [0, 0.5] },
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      window.removeEventListener("touchend", retryOnGesture);
      window.removeEventListener("click", retryOnGesture);
    };
  }, []);

  return ref;
}

const PROJECT_HERO_WIDTH = 470;
const PROJECT_HERO_HEIGHT = 389;

function ProjectCardContent({ project, index }: { project: Project; index: number }) {
  const inProgress = Boolean(project.slug && IN_PROGRESS_SLUGS.has(project.slug));
  const videoRef = useScrollPlayback();

  return (
    <>
      <div className="relative sm:contents">
        {project.heroVideo ? (
          <motion.video
            ref={videoRef}
            src={project.heroVideo}
            poster={project.heroImage}
            aria-label={project.heroAlt}
            width={PROJECT_HERO_WIDTH}
            height={PROJECT_HERO_HEIGHT}
            loop
            muted
            playsInline
            preload="metadata"
            whileHover={{ rotate: 10 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="aspect-[470/389] h-auto w-full rounded-[24px] object-cover sm:rounded-[40px] lg:h-[389px] lg:w-[470px] lg:max-w-none lg:shrink-0"
          />
        ) : (
          <motion.img
            src={project.heroImage}
            alt={project.heroAlt}
            width={PROJECT_HERO_WIDTH}
            height={PROJECT_HERO_HEIGHT}
            loading={index === 0 ? "eager" : "lazy"}
            decoding="async"
            whileHover={{ rotate: 10 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="aspect-[470/389] h-auto w-full rounded-[24px] object-cover sm:rounded-[40px] lg:h-[389px] lg:w-[470px] lg:max-w-none lg:shrink-0"
          />
        )}
        {inProgress ? (
          <span className="absolute left-3 top-3 rounded-full bg-[#F0F0F0] px-3 py-1.5 text-[13px] font-medium text-[#0F0F0F] sm:hidden">
            В процессе...
          </span>
        ) : null}
      </div>

      <div className="flex min-w-0 w-full flex-col justify-between lg:min-h-[389px]">
        <div className="min-w-0">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src={project.logo}
                alt={project.company}
                width={34}
                height={34}
                className="h-[34px] w-[34px] rounded-lg object-cover"
              />
              <span className="text-[15px] text-[#6D6868]">{project.company}</span>
            </div>
            <span className="shrink-0 text-[15px] text-[#6D6868]">
              {project.number}
            </span>
          </div>

          <h3
            className="mt-[18px] break-words font-sexsmith text-[22px] font-normal leading-[1.2] text-[#0F0F0F] sm:text-[28px]"
            style={{ fontFamily: "'Sexsmith', serif" }}
          >
            {project.number === "(03)" ? (
              <>
                Как увеличила конверсию на 8%{" "}
                <br className="lg:hidden" />
                в{"\u00A0"}просмотр объявлений
              </>
            ) : (
              project.title
            )}
          </h3>

          {project.badges?.length ? (
            <ul className="mt-4 flex flex-wrap gap-1 sm:mt-5">
              {project.badges.map((badge) => (
                <li
                  key={badge}
                  className="whitespace-nowrap rounded-full border border-[#E0E0E0] px-3 py-1.5 text-[13px] leading-none text-[#0F0F0F] sm:px-4 sm:py-2 sm:text-[14px]"
                >
                  {badge}
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="mt-8 flex w-full flex-nowrap items-start justify-between gap-2 lg:mt-0">
          {project.info.map((col) => (
            <div key={col.label} className="min-w-0 shrink-0">
              <p className="text-[12px] text-[#C7C7C7]">{col.label}</p>
              <p className="mt-1 whitespace-nowrap text-[15px] leading-snug text-[#6D6868]">
                {col.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const playClick = useButtonClickSound();
  const playHover = useProjectHoverSound();

  const handlePointerDown = useCallback(
    (event: React.PointerEvent) => {
      if (event.pointerType === "touch") return;
      playClick();
    },
    [playClick],
  );

  const handleMouseEnterSound = useCallback(() => {
    if (isCoarsePointerDevice()) return;
    playHover();
  }, [playHover]);

  const cardClassName =
    "grid w-full min-w-0 grid-cols-1 items-start gap-6 py-[18px] sm:gap-8 lg:grid-cols-[470px_minmax(0,1fr)] lg:gap-[36px] lg:py-[42px]";

  const inProgress = Boolean(project.slug && IN_PROGRESS_SLUGS.has(project.slug));

  if (inProgress) {
    return (
      <motion.article
        className={cardClassName}
        onPointerDown={handlePointerDown}
        onMouseEnter={() => setCursorViewHover(true, "disabled")}
        onMouseLeave={() => setCursorViewHover(false)}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
      >
        <ProjectCardContent project={project} index={index} />
      </motion.article>
    );
  }

  if (project.slug) {
    return (
      <Link
        href={`/projects/${project.slug}`}
        className={`${cardClassName} press-bounce block text-inherit no-underline active:scale-[0.98]`}
        onPointerDown={handlePointerDown}
        onMouseEnter={() => {
          handleMouseEnterSound();
          setCursorViewHover(true);
        }}
        onMouseLeave={() => setCursorViewHover(false)}
      >
        <ProjectCardContent project={project} index={index} />
      </Link>
    );
  }

  return (
    <motion.article
      className={cardClassName}
      onPointerDown={handlePointerDown}
      onMouseEnter={handleMouseEnterSound}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 300, damping: 26 }}
    >
      <ProjectCardContent project={project} index={index} />
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="w-full pb-0 pt-12 sm:pt-[82px] lg:pt-[14px]">

      <div className="flex w-full flex-col gap-0">
        {projects.map((project, index) => (
          <ScrollReveal key={project.number} className="w-full">
            <ProjectCard project={project} index={index} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
