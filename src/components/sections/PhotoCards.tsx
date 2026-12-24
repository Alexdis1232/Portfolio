"use client";

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { Caveat } from "next/font/google";
import BounceCards from "@/components/BounceCards";

const handwritten = Caveat({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

/** Фото лежат в public/photos/. Порядок в массиве = порядок карточек слева направо */
const PHOTOS = [5, 10, 7, 9, 8].map((n) => `/photos/photo-${n}.jpg`);

const MAX_CARD = 320;
const MIN_CARD = 64;
/** Меньше этого карточки на десктопе не становятся (размер, который Александра зафиксировала 23.12 на Маке) */
const FIXED_MIN_CARD = 114;
/** Мобилка: карточки внизу страницы перед «Связаться со мной», размер от ширины экрана */
const MOBILE_MAX_CARD = 150;
/** Место под подпись «hiking lover» под карточками */
const CAPTION_H = 20;
/** На больших мониторах (ширина окна от LARGE_SCREEN) карточки уменьшены до 0,7; на ноутбуках размер прежний */
const LARGE_SCALE = 0.7;
const LARGE_SCREEN = "(min-width: 1800px)";
/** На больших мониторах размер фото почти постоянный: от 150 до 180px, чтобы на низком широком окне веер не превращался в узкую полоску */
const LARGE_MIN_CARD = 150;
const LARGE_MAX_CARD = 180;

/**
 * Bounce Cards (React Bits) в самом низу левой колонки главной, под «Карьерой», только десктоп.
 * Размер карточек растёт с высотой экрана: фото занимают всё свободное место под «Карьерой».
 * Чем больше карточки, тем сильнее они перекрываются, чтобы веер оставался шириной примерно с колонку.
 * Блок привязан к низу колонки: на высоких экранах лишнее место остаётся над фото.
 */
export function PhotoCards({ mobile = false }: { mobile?: boolean }) {
  // Фото начинают грузиться сразу с HTML, чтобы карточки появились без задержки
  PHOTOS.forEach((src) => preload(src, { as: "image" }));

  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);
  const [large, setLarge] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(LARGE_SCREEN);
    const update = () => setLarge(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const SCALE = large ? LARGE_SCALE : 1;
  // На больших мониторах фото чуть выше подписи, чтобы «hiking lover» не прилипала
  const CAPTION_GAP = large ? 16 : 0;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setBox({ w: Math.round(width), h: Math.round(height) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Десктоп: высота карточки = свободная высота блока (минус запас на поворот и тень), в пределах MIN..MAX,
  // но не меньше FIXED_MIN_CARD. Мобилка: размер от ширины экрана.
  const full = box
    ? Math.max(MIN_CARD, Math.min(MAX_CARD, box.h - 56 - CAPTION_H))
    : 0;
  const card = !box
    ? 0
    : mobile
      ? Math.min(MOBILE_MAX_CARD, box.w / 2.6)
      : large
        ? Math.max(LARGE_MIN_CARD, Math.min(LARGE_MAX_CARD, full * SCALE))
        : Math.max(FIXED_MIN_CARD, full * SCALE);
  // Веер всегда во всю ширину колонки; на больших мониторах карточки меньше, но расходятся шире
  const w = box ? box.w : 0;
  // Запас по высоте на поворот и тень; когда карточки упёрлись в минимум (низкий экран), запас чуть меньше
  const pad = mobile
    ? 56
    : full * SCALE < FIXED_MIN_CARD
      ? 36
      : Math.round(56 * SCALE);
  // Шаг веера: 5 карточек занимают ширину колонки, края могут немного выходить за неё
  const spread = box
    ? Math.max(
        card * 0.2,
        Math.min(card * (large ? 0.6 : 0.5), (w + (mobile ? 0 : 100 * SCALE) - card * 1.1) / 4),
      )
    : 0;

  return (
    <div
      ref={ref}
      className={
        mobile
          ? "flex w-full justify-center pt-10 lg:hidden"
          : "hidden lg:flex lg:flex-1 lg:items-end lg:justify-center"
      }
      style={{ minHeight: mobile ? 0 : FIXED_MIN_CARD + 56 + CAPTION_H }}
    >
      {box && card > 0 && (
        <div
          className="relative"
          style={{
            width: Math.round(w),
            height: Math.round(card) + pad + (mobile ? 0 : CAPTION_H + CAPTION_GAP),
          }}
        >
          <BounceCards
            images={PHOTOS}
            containerWidth={Math.round(w)}
            containerHeight={Math.round(card) + pad}
            cardSize={Math.round(card)}
            spread={Math.round(spread)}
            rotation={8}
            animationDelay={0}
            borderWidth={4}
            radius={16}
            pushDistance={Math.round(Math.max(spread * 0.8, card * 0.18))}
            hoverScale={1.08}
          />
          {/* Подпись только на десктопе; на мобилке её нет */}
          {!mobile && (
            <span
              className={`${handwritten.className} pointer-events-none absolute bottom-0 right-0 -rotate-3 select-none text-[34px] leading-none text-neutral-700`}
            >
              hiking lover
            </span>
          )}
        </div>
      )}
    </div>
  );
}
