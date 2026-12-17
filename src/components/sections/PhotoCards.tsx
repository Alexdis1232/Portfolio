"use client";

import { useEffect, useRef, useState } from "react";
import BounceCards from "@/components/BounceCards";

/** Фото лежат в public/photos/. Порядок в массиве = порядок карточек слева направо */
const PHOTOS = Array.from({ length: 10 }, (_, i) => `/photos/photo-${i + 1}.jpg`);

const HEIGHT = 320;

/**
 * Bounce Cards (React Bits) в самом низу правой колонки главной, только десктоп.
 * Карточки появляются, когда блок доскроллили до экрана, иначе анимацию никто не увидит.
 */
export function PhotoCards() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [visible]);

  return (
    <div
      ref={ref}
      className="hidden lg:flex lg:justify-center lg:pt-16 lg:pb-8"
      style={{ minHeight: HEIGHT }}
    >
      {visible && (
        <BounceCards
          images={PHOTOS}
          containerWidth={890}
          containerHeight={HEIGHT}
          cardSize={170}
          spread={70}
          rotation={10}
          animationDelay={0.2}
          borderWidth={6}
          radius={24}
          pushDistance={45}
        />
      )}
    </div>
  );
}
