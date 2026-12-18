"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";

/**
 * Тогл «главная / CV» в таббаре. Чёрный бегунок переезжает между разделами
 * с «резиновой» растяжкой (по мотивам Rubber Segment из React Bits):
 * передний край едет первым, задний догоняет с задержкой и чуть пружинит.
 */

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const SPRING_UI = { type: "spring", duration: 0.3, bounce: 0 } as const;
const SPRING_RELAX = { type: "spring", duration: 0.16, bounce: 0 } as const;
const DILATE = 0.19;
const HANDOFF = 0.105;
const SQUASH = 3;
const INSET = 4;

type Item = {
  href: string;
  label: string;
  content: React.ReactNode;
  className: string;
};

type Props = {
  items: Item[];
  activeIndex: number;
  onPointerDown?: (event: React.PointerEvent) => void;
};

const itemBase =
  "relative flex h-9 items-center justify-center rounded-full text-[14px] sm:h-12 sm:text-[16px]";

export function RubberToggle({ items, activeIndex, onPointerDown }: Props) {
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const slots = useRef<{ l: number; r: number }[]>([]);
  const shown = useRef(activeIndex);
  const handoff = useRef<ReturnType<typeof setTimeout>>();
  const gen = useRef(0);

  const edgeL = useMotionValue(0);
  const edgeR = useMotionValue(0);
  const innerW = useMotionValue(0);
  const clipPath = useTransform(
    [edgeL, edgeR, innerW],
    ([l, r, w]: number[]) =>
      `inset(0 ${Math.max(0, w - r)}px 0 ${Math.max(0, l)}px round 999px)`,
  );

  const jumpTo = (i: number) => {
    const s = slots.current[i];
    if (!s) return;
    clearTimeout(handoff.current);
    gen.current += 1;
    edgeL.jump(s.l);
    edgeR.jump(s.r);
  };

  const measure = () => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    slots.current = items.map((_, i) => {
      const el = itemRefs.current[i];
      if (!el) return { l: 0, r: 0 };
      const r = el.getBoundingClientRect();
      return { l: r.left - rect.left - INSET, r: r.right - rect.left - INSET };
    });
    innerW.set(rect.width - INSET * 2);
    jumpTo(shown.current);
  };

  useLayoutEffect(() => {
    measure();
    const observer = new ResizeObserver(measure);
    if (trackRef.current) observer.observe(trackRef.current);
    document.fonts?.ready.then(measure);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const land = (to: number) => {
    const b = slots.current[to];
    if (!b) return;
    const g = ++gen.current;
    const dir =
      Math.sign((b.l + b.r) / 2 - (edgeL.get() + edgeR.get()) / 2) || 1;
    const [lead, leadTo, trail, trailTo] =
      dir > 0
        ? [edgeR, b.r, edgeL, b.l]
        : [edgeL, b.l, edgeR, b.r];
    animate(lead, leadTo, { ...SPRING_UI, velocity: lead.getVelocity() });
    animate(trail, trailTo + dir * SQUASH, {
      ...SPRING_UI,
      velocity: trail.getVelocity(),
    }).then(() => {
      if (gen.current === g) animate(trail, trailTo, SPRING_RELAX);
    });
  };

  const travel = (from: number, to: number) => {
    const a = slots.current[from];
    const b = slots.current[to];
    if (!a || !b) return;
    clearTimeout(handoff.current);
    gen.current += 1;
    if (reduce) {
      edgeL.jump(b.l);
      edgeR.jump(b.r);
      return;
    }
    // сначала бегунок растягивается на оба раздела, потом стягивается в новый
    const tween = { duration: DILATE, ease: EASE_OUT };
    animate(edgeL, Math.min(a.l, b.l), tween);
    animate(edgeR, Math.max(a.r, b.r), tween);
    handoff.current = setTimeout(() => land(to), HANDOFF * 1000);
  };

  const goTo = (to: number) => {
    if (to === shown.current) return;
    const from = shown.current;
    shown.current = to;
    travel(from, to);
  };

  // раздел сменился не кликом по тоглу (назад в браузере, ссылка на странице)
  useLayoutEffect(() => {
    if (activeIndex !== shown.current) goTo(activeIndex);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex]);

  useLayoutEffect(
    () => () => {
      clearTimeout(handoff.current);
      edgeL.stop();
      edgeR.stop();
    },
    [edgeL, edgeR],
  );

  return (
    <div
      ref={trackRef}
      className="relative flex shrink-0 items-center rounded-full bg-gray-pill p-1"
    >
      {items.map((item, i) => (
        <Link
          key={item.href}
          href={item.href}
          ref={(el) => {
            itemRefs.current[i] = el;
          }}
          aria-label={item.label}
          aria-current={i === activeIndex ? "page" : undefined}
          className={`${itemBase} ${item.className} toggle-item-hover text-black transition-colors duration-200`}
          onPointerDown={onPointerDown}
          onClick={() => goTo(i)}
        >
          {item.content}
        </Link>
      ))}
      {/* чёрный бегунок: копия пунктов белым цветом, обрезанная по краям бегунка */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-1 flex items-center rounded-full bg-black text-white"
        style={{ clipPath, WebkitClipPath: clipPath }}
      >
        {items.map((item) => (
          <span key={item.href} className={`${itemBase} ${item.className}`}>
            {item.content}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
