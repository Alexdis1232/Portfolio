"use client";

import { LoadFadeIn, LoadFadeInH1 } from "@/components/ScrollReveal";

export function Hero() {
  return (
    <section className="hero-section pb-0">
      <div className="flex w-full flex-col items-start pt-[28px] sm:items-center sm:pt-[60px] lg:items-start lg:pt-0">
        <LoadFadeIn className="mt-[45px] sm:mt-0">
          <div className="hero-video-frame h-[105px] w-[105px] shrink-0 sm:h-[125px] sm:w-[125px] lg:h-[96px] lg:w-[96px]">
            <div className="hero-video-inner h-[210px] w-[210px] sm:h-[250px] sm:w-[250px] lg:h-[192px] lg:w-[192px]">
              <video
                src="/mevideo.mp4"
                poster="/mevideo-poster.jpg"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="hero-video h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </LoadFadeIn>

        <LoadFadeIn className="mt-[50px] w-full sm:mt-[62px] lg:mt-6">
          <p className="mb-[10px] text-left text-sm text-[#A8A8A8] sm:text-center lg:text-left">
            Антонюк Александра
          </p>
        </LoadFadeIn>

        <LoadFadeInH1
          className="hero-title w-full text-left text-[clamp(28px,8vw,54px)] font-normal leading-[1.1] text-[#0F0F0F] [text-wrap:pretty] sm:text-center sm:text-[44px] lg:text-left lg:text-[clamp(24px,3.5vh,32px)]"
          style={{ fontFamily: "'Sexsmith', serif", letterSpacing: "0.01em" }}
        >
          {/* Неразрывные пробелы держат предлоги и союзы вместе со следующим словом */}
          Продуктовый дизайнер с{"\u00A0"}3{"\u00A0"}годами опыта в{"\u00A0"}B2C и{"\u00A0"}B2B продуктах в{"\u00A0"}сферах{" "}
          <span className="whitespace-nowrap">e-Commerce</span> и{"\u00A0"}Pettech. Работаю над{"\u00A0"}приложением Faberlic, ранее{"\u00A0"}— в{"\u00A0"}студии AGIMA с{"\u00A0"}брендом Mars.
        </LoadFadeInH1>
      </div>
    </section>
  );
}
