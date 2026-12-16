"use client";

import Link from "next/link";
import { useCallback } from "react";
import { LoadFadeIn, ScrollReveal, ScrollRevealH2 } from "@/components/ScrollReveal";
import { ResponsiveVideo } from "@/components/ResponsiveVideo";
import { ZoomableArea } from "@/components/ZoomableArea";
import { useButtonClickSound } from "@/hooks/useButtonClickSound";
import { useProjectHoverSound } from "@/hooks/useProjectHoverSound";

function isCoarsePointerDevice() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(hover: none), (pointer: coarse)").matches
  );
}

const caseNavPillClass =
  "press-bounce flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#F0F0F0] text-[13px] tracking-[-0.02em] text-black no-underline transition-transform duration-200 hover:scale-[0.98] active:scale-[0.96] sm:h-[72px] sm:text-[18px]";

const arrowIcon = (direction: "left" | "right") => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {direction === "left" ? (
      <path d="M19 12H5M11 6l-6 6 6 6" />
    ) : (
      <path d="M5 12h14M13 6l6 6-6 6" />
    )}
  </svg>
);

function CaseNav() {
  const playClick = useButtonClickSound();
  const playHover = useProjectHoverSound();

  const handlePointerDown = useCallback(
    (event: React.PointerEvent) => {
      if (event.pointerType === "touch") return;
      playClick();
    },
    [playClick],
  );

  const handleMouseEnter = useCallback(() => {
    if (!isCoarsePointerDevice()) playHover();
  }, [playHover]);

  return (
    <div className="flex w-full gap-3">
      <Link
        href="/projects/kinpet"
        className={caseNavPillClass}
        onPointerDown={handlePointerDown}
        onMouseEnter={handleMouseEnter}
      >
        {arrowIcon("left")}
        Назад
      </Link>
      <Link
        href="/projects/faberlic"
        className={caseNavPillClass}
        onPointerDown={handlePointerDown}
        onMouseEnter={handleMouseEnter}
      >
        Ещё кейсы
        {arrowIcon("right")}
      </Link>
    </div>
  );
}

const sexsmithStyle = { fontFamily: "'Sexsmith', serif" } as const;

const textToImageGap = "mt-10 sm:mt-12";

const projectInfo = [
  { label: "Роль", value: "Продуктовый дизайнер" },
  { label: "Направление", value: "B2B" },
  { label: "Формат", value: "mobile" },
  { label: "Год", value: "©2025" },
];

const contextBlocks = [
  {
    label: "Проблема",
    text: "Часть сотрудников ПВ работает в мобильном приложении, а функционал создания претензий был доступен лишь в старой десктопной версии.",
  },
  {
    label: "Целевая аудитория",
    text: "Сотрудники ПВ.",
  },
  {
    label: "Задача",
    text: "Перенести создание претензий в мобильное приложение и сделать сценарий удобнее.",
  },
  {
    label: "Что делала",
    text: "Разобрала старый сценарий, спроектировала мобильный, проверила его юзабилити-тестом и довела до релиза.",
  },
];

const researchProblems = [
  {
    image: "/kabinetpv/problem-1-pretenzia.png",
    title: "Точка входа не очевидна",
    text: "Точка входа в создание претензии была спрятана в выпадающем меню внутри карточки заказа. Сотрудник, который видит этот интерфейс впервые, просто не знает, куда нажать — и либо тратит время на поиск, либо обращается за помощью к коллегам.",
    hypotheses: [
      "Если вынести вход в претензии отдельным пунктом в карточку заказа, сотрудник сразу поймёт, где их оформить, и не будет искать функцию в меню.",
    ],
  },
  {
    image: "/kabinetpv/problem-2-forma.png",
    title: "Перегруженная форма на одном экране",
    text: "Форма открывается модальным окном со всеми полями сразу — тип, товар, действие, количество, причина, описание. На мобильном экране это создаёт высокую когнитивную нагрузку и повышает риск пропустить обязательное поле.",
    hypotheses: [
      "Если разбить форму создания претензии на отдельные шаги, сотрудник будет фокусироваться на одной задаче за раз и реже допускать ошибки.",
    ],
  },
  {
    image: "/kabinetpv/problem-3-sohranit.png",
    title: "Нет видимости состояния системы",
    text: "Если сотрудник закрывал незавершённую претензию, она автоматически сохранялась в черновики, но система об этом не сообщала. Было непонятно, сохранились ли данные и где их искать.",
    hypotheses: [
      "Если при закрытии незавершённой претензии показывать тост-уведомление об автосохранении, сотрудник будет знать, что данные не потеряны, и вернётся к оформлению без лишних вопросов.",
    ],
  },
  {
    image: "/kabinetpv/problem-4-spisok.png",
    title: "Статусы в одном списке",
    text: "Черновики и отправленные претензии лежали вперемешку без какого-либо разграничения. Чтобы утвердить претензию из черновика, нужно было открывать каждую по отдельности — быстрого действия прямо из списка не было. При большом количестве претензий это превращалось в рутину и занимало лишнее время.",
    hypotheses: [
      "Если дать утвердить черновик прямо из списка, сотрудник не будет открывать каждую претензию по отдельности.",
      "Если разделить список претензий на черновики и утверждённые, сотрудник сразу увидит, что требует действия, и не будет тратить время на поиск нужной записи.",
    ],
  },
];

type CaseMedia =
  | { kind: "image"; src: string; alt: string }
  | { kind: "video"; src: string };

const solutions: { title: string; text: string; media: CaseMedia }[] = [
  {
    title: "Заметная точка входа",
    text: "Вынесла претензии отдельным пунктом в карточку заказа вместо выпадающего меню. Сотрудник видит его сразу при открытии заказа.",
    media: {
      kind: "image",
      src: "/kabinetpv/solution-1-entry.png",
      alt: "Кабинет ПВ — пункт «Претензии» в карточке заказа",
    },
  },
  {
    title: "Дробление на шаги",
    text: "Разделила форму на шаги: выбор товара и количества, действие, причина, проверка и утверждение. На каждом экране одна задача, поэтому сотрудник реже пропускает обязательные поля.",
    media: { kind: "video", src: "/kabinetpv/solution-2-steps.mp4" },
  },
  {
    title: "Автосохранение с подтверждением",
    text: "При закрытии незавершённой претензии приложение автоматически сохраняет её в черновики и показывает тост-уведомление — сотрудник видит, что данные не потеряны и может вернуться позже.",
    media: { kind: "video", src: "/kabinetpv/solution-3-autosave.mp4" },
  },
  {
    title: "Быстрое утверждение из списка",
    text: "Добавила в карточку черновика меню с действиями «Утвердить» и «Удалить». Сотрудник обрабатывает претензии прямо из списка, не открывая каждую по отдельности.",
    media: {
      kind: "image",
      src: "/kabinetpv/solution-4-menu.png",
      alt: "Кабинет ПВ — быстрое утверждение черновика из списка",
    },
  },
  {
    title: "Разделение статусов",
    text: "Разделила список на вкладки «Черновики» и «Утверждённые». Незавершённые претензии больше не смешиваются с отправленными, и сотрудник сразу видит, что требует действия.",
    media: {
      kind: "image",
      src: "/kabinetpv/solution-5-tabs.png",
      alt: "Кабинет ПВ — вкладки «Черновики» и «Утверждённые»",
    },
  },
];

const testFixes = [
  {
    title: "Размер каунтера",
    text: "В ходе теста выяснилось, что респонденты не понимали, какое максимальное количество товара доступно — число было не на виду. Добавила отображение максимального количества прямо в каунтере — теперь сразу понятно, в каких пределах можно изменять значение. Каунтер разворачивается только у выбранного товара — список стал чище, целевая зона крупнее.",
    image: "/kabinetpv/test-counter.png",
    alt: "Кабинет ПВ — каунтер количества товара до и после теста",
  },
  {
    title: "Счётчик черновиков",
    text: "В ходе теста стало понятно, что респонденты не всегда замечали незавершённые претензии — вкладка «Черновики» не давала никакого сигнала. Добавила количество черновиков, чтобы сотрудник сразу видел, есть ли незавершённые претензии, и не забывал вернуться к ним.",
    image: "/kabinetpv/test-drafts.png",
    alt: "Кабинет ПВ — счётчик черновиков до и после теста",
  },
];

const h2Class =
  "font-sexsmith text-[32px] font-normal leading-[1.1] text-[#0F0F0F] sm:text-[48px]";
const subTitleClass =
  "text-[15px] font-bold leading-[1.4] text-[#0F0F0F] sm:text-[19px]";
const bodyClass = "text-[15px] leading-[1.65] text-[#6D6868] sm:text-[19px]";
const mediaClass =
  "block h-auto w-full max-w-full rounded-[16px] sm:rounded-[24px]";

// Все картинки кейса выгружены из Figma в 2x: 1780 px в ширину.
const caseImageHeights: Record<string, number> = {
  "/kabinetpv/problem-1-pretenzia.png": 1070,
  "/kabinetpv/problem-2-forma.png": 1070,
  "/kabinetpv/problem-3-sohranit.png": 1070,
  "/kabinetpv/problem-4-spisok.png": 1070,
};

function CaseImage({ src, alt }: { src: string; alt: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={1780}
      height={caseImageHeights[src] ?? 1218}
      decoding="async"
      className={mediaClass}
    />
  );
}

function CaseMediaBlock({ media }: { media: CaseMedia }) {
  if (media.kind === "video") {
    return (
      <div className="overflow-hidden rounded-[16px] sm:rounded-[24px]">
        <ResponsiveVideo mobileSrc={media.src} desktopSrc={media.src} />
      </div>
    );
  }
  return <CaseImage src={media.src} alt={media.alt} />;
}

export function KabinetPvCaseStudy() {
  return (
    <ZoomableArea>
    <article className="pb-[19px] sm:pb-[44px]">
      <LoadFadeIn className="pt-[100px]">
        <img
          src="/kabinetpv.png"
          alt="Кабинет ПВ"
          width={80}
          height={80}
          className="h-[80px] w-[80px] rounded-2xl object-cover"
        />

        <div className="mt-[74px] grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-x-12">
          <div className="min-w-0">
            <h1
              className="font-sexsmith text-[32px] font-normal leading-[1.1] text-[#0F0F0F] sm:text-[48px] lg:text-[52px]"
              style={sexsmithStyle}
            >
              Кабинет ПВ
            </h1>

            <p className="mt-6 max-w-[640px] text-[15px] leading-[1.65] text-[#6D6868]">
              Кабинет ПВ — приложение для сотрудников пунктов выдачи (ПВ) Faberlic.
              Оно помогает оформлять заказы и возвраты, подписывать документы в
              электронном виде и использовать сканер штрихкодов для
              идентификации заказов.
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-4 lg:gap-5">
            {projectInfo.map((item) => (
              <div key={item.label}>
                <p className="text-[12px] text-[#C7C7C7]">{item.label}</p>
                <p className="mt-1 text-[15px] leading-snug text-[#6D6868]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </LoadFadeIn>

      <ScrollReveal className={textToImageGap}>
        <div className="aspect-square overflow-hidden rounded-[24px] sm:aspect-[890/534] sm:rounded-[40px]">
          <ResponsiveVideo
            mobileSrc="/kabinetpv/hero-showreel.mp4"
            desktopSrc="/kabinetpv/hero-showreel.mp4"
            className="block h-full w-full object-cover object-center"
          />
        </div>
      </ScrollReveal>

      <section className="mt-[52px] sm:mt-[68px]">
        <ScrollRevealH2
          className="font-sexsmith text-[32px] font-normal leading-[1.1] text-[#0F0F0F] sm:text-[48px]"
          style={sexsmithStyle}
        >
          Контекст
        </ScrollRevealH2>

        <div className="mt-10 flex w-full flex-col gap-8 sm:mt-12 sm:gap-10">
          {contextBlocks.map((block) => (
            <ScrollReveal key={block.label} className="w-full">
              <p className="text-[15px] font-bold leading-[1.4] text-[#0F0F0F] sm:text-[19px]">
                {block.label}
              </p>
              <p className="mt-3 text-[15px] sm:text-[19px] leading-[1.65] text-[#6D6868]">
                {block.text}
              </p>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="mt-8 sm:mt-10">
          <div className="rounded-[20px] bg-[#F5F5F5] px-4 py-5 sm:rounded-[24px] sm:px-6 sm:py-6">
            <div className="flex items-center gap-3 sm:gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/bulavka.png"
                alt=""
                width={36}
                height={36}
                className="h-6 w-6 shrink-0 object-contain sm:h-[36px] sm:w-[36px]"
              />
              <p className="text-[15px] font-bold leading-[1.4] text-[#0F0F0F] sm:text-[19px]">
                Ограничения
              </p>
            </div>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#6D6868] sm:text-[19px]">
              Изменение бэкенда было недоступно — решение разрабатывалось в
              рамках существующей логики и данных. Задачу нужно было выполнить
              в сжатые сроки.
            </p>
          </div>
        </ScrollReveal>
      </section>

      <section className="mt-16 sm:mt-20">
        <ScrollRevealH2 className={h2Class} style={sexsmithStyle}>
          Исследование
        </ScrollRevealH2>

        <ScrollReveal className="mt-6 w-full sm:mt-8">
          <p className={bodyClass}>
            Из-за сжатых сроков провести полноценное исследование с
            пользователями не удалось. Поэтому провела экспертный анализ
            существующего сценария в десктопной версии сайта. Это помогло
            выявить проблемы навигации, структуры формы и обработки претензий.
          </p>
        </ScrollReveal>

        <div className="mt-10 flex w-full flex-col gap-16 sm:mt-12 sm:gap-20">
          {(() => {
            let hypothesisNumber = 0;
            return researchProblems.map((item) => (
              <ScrollReveal key={item.image} className="w-full">
                <p className={subTitleClass}>{item.title}</p>
                <p className={`mt-2 sm:mt-3 ${bodyClass}`}>{item.text}</p>
                <div className={textToImageGap}>
                  <CaseImage src={item.image} alt={item.title} />
                </div>
                <div className="mt-10 flex flex-col gap-6 sm:mt-12">
                  {item.hypotheses.map((hypothesis) => {
                    hypothesisNumber += 1;
                    return (
                      <p key={hypothesis} className={bodyClass}>
                        <span className="font-bold text-[#0F0F0F]">
                          Гипотеза {hypothesisNumber}.{" "}
                        </span>
                        {hypothesis}
                      </p>
                    );
                  })}
                </div>
              </ScrollReveal>
            ));
          })()}
        </div>
      </section>

      <section className="mt-16 sm:mt-20">
        <ScrollRevealH2 className={h2Class} style={sexsmithStyle}>
          Решение
        </ScrollRevealH2>

        {solutions.map((item, index) => (
          <div key={item.title}>
            <ScrollReveal className={index === 0 ? "mt-6 sm:mt-8" : "mt-12 sm:mt-16"}>
              <p className={subTitleClass}>{item.title}</p>
              <p className={`mt-4 sm:mt-6 ${bodyClass}`}>{item.text}</p>
            </ScrollReveal>
            <ScrollReveal className={textToImageGap}>
              <CaseMediaBlock media={item.media} />
            </ScrollReveal>
          </div>
        ))}

        <ScrollReveal className="mt-16 sm:mt-20">
          <ScrollRevealH2 className={h2Class} style={sexsmithStyle}>
            Юзабилити-тест
          </ScrollRevealH2>
          <p className={`mt-4 sm:mt-6 ${bodyClass}`}>
            Провела модерируемое юзабилити-тестирование на Figma-прототипе с 7
            респондентами, сотрудниками ПВ, которых подобрал отдел
            UX-исследований, после первой итерации, чтобы проверить,
            подтвердились ли гипотезы, и выявить точки, где возникают
            трудности. Модерируемый формат позволяет наблюдать за поведением в
            реальном времени и задавать уточняющие вопросы. Задание: утвердить
            претензию с двумя одинаковыми товарами и удалить её — типичный
            рабочий сценарий. Все 7 респондентов справились с заданием. Тест
            помог подсветить точки для улучшения. По результатам внесла
            изменения:
          </p>
        </ScrollReveal>

        {testFixes.map((item) => (
          <div key={item.title}>
            <ScrollReveal className="mt-12 sm:mt-16">
              <p className={subTitleClass}>{item.title}</p>
              <p className={`mt-4 sm:mt-6 ${bodyClass}`}>{item.text}</p>
            </ScrollReveal>
            <ScrollReveal className={textToImageGap}>
              <CaseImage src={item.image} alt={item.alt} />
            </ScrollReveal>
          </div>
        ))}

        <ScrollReveal className="mt-12 sm:mt-16">
          <p className={bodyClass}>
            После отрисовки дизайна передала финальные макеты в разработку.
          </p>
        </ScrollReveal>
      </section>

      <section className="mt-16 sm:mt-20">
        <ScrollRevealH2 className={h2Class} style={sexsmithStyle}>
          Результаты
        </ScrollRevealH2>

        <ScrollReveal className="mt-6 w-full sm:mt-8">
          <p className={bodyClass}>
            Перенос сценария в мобильное приложение позволил сотрудникам
            оформлять претензии с телефона, не переключаясь на десктоп.
            Решение должно сократить число переходов до утверждения претензии,
            а черновики теперь сохраняются автоматически. Сейчас мы на этапе
            отслеживания результатов и ожидаем снижения обращений в поддержку
            по претензиям.
          </p>
        </ScrollReveal>
      </section>

      <ScrollReveal
        className="mt-16 sm:mt-20"
        viewport={{ once: true, amount: 0.08 }}
      >
        <CaseNav />
      </ScrollReveal>

      <ScrollReveal
        className="mt-8 flex justify-center sm:mt-10"
        viewport={{ once: true, amount: 0.08 }}
      >
        <p className="text-[14px] text-[#C7C7C7]">Alexandra Antonyuk ♥ 2025</p>
      </ScrollReveal>
    </article>
    </ZoomableArea>
  );
}
