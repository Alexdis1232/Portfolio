"use client";

import Link from "next/link";
import { Fragment, useCallback } from "react";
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

function BackToKabinetPv() {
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
    <Link
      href="/projects/kabinetpv"
      className="press-bounce flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#F0F0F0] text-[13px] tracking-[-0.02em] text-black no-underline transition-transform duration-200 hover:scale-[0.98] active:scale-[0.96] sm:h-[72px] sm:text-[18px]"
      onPointerDown={handlePointerDown}
      onMouseEnter={handleMouseEnter}
    >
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
        <path d="M19 12H5M11 6l-6 6 6 6" />
      </svg>
      Назад
    </Link>
  );
}

const sexsmithStyle = { fontFamily: "'Sexsmith', serif" } as const;

const textToImageGap = "mt-10 sm:mt-12";
const h2Class =
  "font-sexsmith text-[32px] font-normal leading-[1.1] text-[#0F0F0F] sm:text-[48px]";
const subTitleClass =
  "text-[15px] font-bold leading-[1.4] text-[#0F0F0F] sm:text-[19px]";
const bodyClass = "text-[15px] leading-[1.65] text-[#6D6868] sm:text-[19px]";
const mediaClass =
  "block h-auto w-full max-w-full rounded-[16px] sm:rounded-[24px]";

const projectInfo = [
  { label: "Роль", value: "Продуктовый дизайнер" },
  { label: "Направление", value: "B2C" },
  { label: "Формат", value: "Mobile" },
  { label: "Год", value: "2026" },
];

/**
 * Текст из Figma: **…** — жирный, пустая строка — новый абзац,
 * одиночный перенос — перенос строки внутри абзаца.
 */
function RichText({ text, className }: { text: string; className?: string }) {
  const paragraphs = text.split(/\n\s*\n/);
  return (
    <div className={`flex flex-col gap-4 sm:gap-5 ${className ?? ""}`}>
      {paragraphs.map((paragraph, pi) => (
        <p key={pi} className={bodyClass}>
          {paragraph.split("\n").map((line, li) => (
            <Fragment key={li}>
              {li > 0 && <br />}
              {line.split("**").map((part, i) =>
                i % 2 === 1 ? (
                  <span key={i} className="font-bold">
                    {part}
                  </span>
                ) : (
                  <Fragment key={i}>{part}</Fragment>
                ),
              )}
            </Fragment>
          ))}
        </p>
      ))}
    </div>
  );
}

// Все картинки кейса выгружены из Figma в 2x: 1780 px в ширину.
function CaseImage({
  src,
  alt,
  height = 1217,
}: {
  src: string;
  alt: string;
  height?: number;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={1780}
      height={height}
      decoding="async"
      className={mediaClass}
    />
  );
}

const contextText =
  "После перехода Faberlic на новую систему скидок 20-26% возникла необходимость понятно представить её условия в мобильном приложении.\n\nОсновная сложность заключалась в том, чтобы помочь консультантам не терять свою скидку: вовремя понимать, сколько баллов осталось набрать до конца периода, чтобы сохранить 26%.";

const contextBlocks = [
  {
    label: "Что делала:",
    text: "Проектировала отображение скидок 20–26% в приложении: состояния скидки, прогресс по баллам и сценарии работы с условиями программы. Механику скидок задал бизнес.",
  },
  {
    label: "Задача:",
    text: "Моей задачей было спроектировать интерфейс, который поможет пользователям разобраться в механике скидок, отслеживать прогресс и своевременно выполнять условия для сохранения максимальной выгоды.",
  },
];

const discountCards = [
  {
    percent: "20%",
    title: "Базовая скидка",
    text: "Доступна новым пользователям при выполнении заказа от 1 тыс. рублей",
  },
  {
    percent: "26%",
    title: "Максимальная скидка",
    text: "Требует выполнения условия в 50 баллов за период (1 балл = 100 рублей).",
  },
];

const faberlicHypotheses = [
  "Если рассказать о стартовой скидке 20% ещё до регистрации, новый пользователь охотнее зарегистрируется и сделает первый заказ.",
  "Если показать текущую скидку и набранные баллы в профиле, консультант сможет следить за ними без перехода в отдельный раздел.",
  "Если показать, сколько баллов уже набрано и сколько осталось до 26%, пользователь охотнее доберёт недостающее в текущем заказе.",
  "Если показать срок окончания периода, пользователь успеет выполнить условие и сохранит скидку 26% на следующий период.",
];

const solutions: { title?: string; text: string; image: string; alt: string }[] = [
  {
    title: "Онбординг. Знакомство со скидкой",
    text: "Чтобы новые пользователи узнавали о преимуществах программы ещё до регистрации, я включила информацию о скидках в онбординг.\n\nОн знакомит пользователя с основными преимуществами приложения, стартовой скидкой и возможностью получить персональную помощь консультанта.",
    image: "/faberlic/solution-onboarding.png",
    alt: "Faberlic — экраны онбординга",
  },
  {
    title: "Точки входа в регистрацию",
    text: "Разместила информацию о стартовой скидке 20% в ключевых точках пользовательского пути: на главной странице, в корзине и профиле.\n\nПри нажатии на баннер пользователь попадает на экран регистрации, где может узнать условия получения скидки. Если аккаунт уже есть, с этого экрана можно войти.\n\nТак предложение о выгоде становится доступным ещё до регистрации, а пользователь видит его в контексте своих действий.",
    image: "/faberlic/solution-auth.png",
    alt: "Faberlic — авторизация при добавлении в корзину и в профиле",
  },
  {
    title: "Скидка и баллы в профиле",
    text: "Разместила блок со скидкой в профиле — разделе, где пользователь уже взаимодействует со своими личными данными и заказами.\n\nВ нём отображаются текущий размер скидки и количество набранных баллов.",
    image: "/faberlic/solution-profile.png",
    alt: "Faberlic — скидка и баллы в профиле",
  },
  {
    text: "По нажатию на блок со скидкой открывается дополнительная шторка с условиями программы.\n\nВ ней пользователь может узнать размер доступной скидки, минимальную сумму заказа, прогресс по баллам и требования для получения максимальной выгоды.\nТак основная информация остаётся компактной, а подробные условия доступны в один клик.",
    image: "/faberlic/solution-drawer.png",
    alt: "Faberlic — шторка с условиями скидки",
  },
  {
    title: "Поиск оптимального расположения прогресса",
    text: "На первом этапе я рассматривала размещение блока со скидкой непосредственно на главной странице.\n\nОднако такое решение создавало визуальный акцент на механике, которая актуальна преимущественно для консультантов, в то время как основная часть аудитории использует базовую скидку 20%.\n\nПоэтому я отказалась от постоянного размещения прогресса на главной и перенесла его в шторку.\n\nТак информация о накоплении баллов остаётся доступной заинтересованным пользователям, не перегружая основной сценарий покупки.",
    image: "/faberlic/solution-placement.png",
    alt: "Faberlic — вариант с прогрессом на главной",
  },
  {
    title: "Ответы на частые вопросы",
    text: "Чтобы пользователям не приходилось самостоятельно искать правила программы или обращаться в поддержку, добавила FAQ непосредственно в шторку со скидкой.\n\nЭто помогает разобраться в механике программы в контексте текущего пользовательского сценария.",
    image: "/faberlic/solution-faq.png",
    alt: "Faberlic — ответы на частые вопросы в шторке",
  },
  {
    title: "Информация о скидке в корзине",
    text: "Добавила подсказку о минимальной сумме заказа, необходимой для применения скидки 20%.\nПользователь видит условие непосредственно перед оформлением заказа и может понять, какую сумму необходимо добрать, чтобы воспользоваться скидкой.\n\nТак информация о выгоде становится частью сценария покупки, а не отдельным правилом, которое нужно искать самостоятельно.",
    image: "/faberlic/solution-cart.png",
    alt: "Faberlic — подсказка о скидке в корзине",
  },
  {
    title: "Напоминание об окончании периода",
    text: "В профиле отображается срок до окончания расчётного периода и количество баллов, необходимых для сохранения скидки 26%. Это помогает консультанту оценить оставшееся время и спланировать покупки.",
    image: "/faberlic/solution-reminder.png",
    alt: "Faberlic — напоминание о конце периода",
  },
];

export function FaberlicCaseStudy() {
  return (
    <ZoomableArea>
    <article className="pb-[19px] sm:pb-[44px]">
      <LoadFadeIn className="pt-[100px]">
        <img
          src="/faberlic.png"
          alt="Faberlic"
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
              Приложение Faberlic
            </h1>

            <p className="mt-6 max-w-[640px] text-[15px] leading-[1.65] text-[#6D6868]">
              Faberlic — российская косметическая компания прямых продаж.
              Производит косметику, парфюмерию, одежду и товары для дома,
              распространяя их через сеть независимых консультантов в 12
              странах.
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
        <div className="aspect-square overflow-hidden rounded-[24px] sm:aspect-[890/535] sm:rounded-[40px]">
          <ResponsiveVideo
            mobileSrc="/faberlic/hero.mp4"
            desktopSrc="/faberlic/hero.mp4"
            className="block h-full w-full object-cover object-center"
          />
        </div>
      </ScrollReveal>

      <section className="mt-[52px] sm:mt-[68px]">
        <ScrollRevealH2 className={h2Class} style={sexsmithStyle}>
          Контекст
        </ScrollRevealH2>

        <ScrollReveal className="mt-10 sm:mt-12">
          <p className={subTitleClass}>Накопительная скидка 20-26%</p>
          <RichText className="mt-3" text={contextText} />
        </ScrollReveal>

        <div className="mt-8 flex w-full flex-col gap-8 sm:mt-10 sm:gap-10">
          {contextBlocks.map((block) => (
            <ScrollReveal key={block.label} className="w-full">
              <p className={subTitleClass}>{block.label}</p>
              <p className={`mt-3 ${bodyClass}`}>{block.text}</p>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="mt-12 sm:mt-16">
          <p className={subTitleClass}>Целевая аудитория:</p>
          <RichText
            className={`mt-3 ${bodyClass}`}
            text="В приложении две аудитории: покупатели и консультанты. Покупателям важно понимать, какая скидка применится к заказу. Для консультантов скидка связана с планированием заказов и получением 26%."
          />
        </ScrollReveal>

        <ScrollReveal className={textToImageGap}>
          <CaseImage
            src="/faberlic/audience.png"
            alt="Faberlic — аудитории: покупатель и консультант"
            height={1070}
          />
        </ScrollReveal>

        <ScrollReveal className="mt-10 sm:mt-12">
          <RichText
            className={bodyClass}
            text={"Сценарии консультанта:\nПланирование заказа: увидеть, сколько баллов осталось до 50, и решить, добавить ли товары.\nОтслеживание прогресса: понять, сколько баллов набрано за период и что нужно для 26% в следующем."}
          />
        </ScrollReveal>

        <ScrollReveal className="mt-12 sm:mt-16">
          <p className={subTitleClass}>Механика скидок</p>
        </ScrollReveal>

        <div className="mt-6 grid w-full grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5">
          {discountCards.map((card) => (
            <ScrollReveal
              key={card.percent}
              className="w-full rounded-[20px] bg-[#F5F5F5] px-4 py-5 sm:rounded-[24px] sm:px-6 sm:py-6"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#FBDCE6] text-[13px] font-bold text-[#D6336C] sm:h-14 sm:w-14 sm:text-[15px]">
                  {card.percent}
                </div>
                <div className="min-w-0">
                  <p className="text-[15px] font-semibold leading-[1.4] text-[#0F0F0F] sm:text-[18px]">
                    {card.title}
                  </p>
                  <p className="mt-2 text-[15px] leading-[1.5] text-[#6D6868] sm:text-[16px]">
                    {card.text}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="mt-16 sm:mt-20">
        <ScrollRevealH2 className={h2Class} style={sexsmithStyle}>
          Исследование
        </ScrollRevealH2>

        <ScrollReveal className="mt-6 sm:mt-8">
          <p className={subTitleClass}>Анализ рынка</p>
          <RichText
            className={`mt-3 ${bodyClass}`}
            text={"Прямой конкурент Oriflame: скидка 15% бесплатно или 20% за 499 ₽, баллы на неё не влияют. Бонусы, кошелёк и команда разбросаны по кабинету.\n\nВ Faberlic я объединила скидку и баллы в одном блоке, чтобы связь между ними была видна сразу."}
          />
        </ScrollReveal>

        <ScrollReveal className={textToImageGap}>
          <CaseImage
            src="/faberlic/research-oriflame.png"
            alt="Oriflame — экраны приложения"
            height={1216}
          />
        </ScrollReveal>

        <ScrollReveal className="mt-10 sm:mt-12">
          <p className={bodyClass}>
            В программах лояльности WB и Яндекс Плюс пользователь может
            отслеживать продвижение к следующему уровню.
          </p>
        </ScrollReveal>

        <ScrollReveal className={textToImageGap}>
          <CaseImage
            src="/faberlic/research-yandex-wb.png"
            alt="Яндекс Плюс и WB — уровни программы лояльности"
            height={1216}
          />
        </ScrollReveal>

        <ScrollReveal className="mt-12 sm:mt-16">
          <p className={subTitleClass}>Опрос в Telegram</p>
          <p className={`mt-3 ${bodyClass}`}>
            Спросила подписчиков о новой системе скидок и собрала ответы в
            комментариях. Их ответы легли в основу онбординга.
          </p>
        </ScrollReveal>

        <ScrollReveal className="mt-12 sm:mt-16">
          <p className={bodyClass}>
            Проанализировав рынок и вводные бизнеса по механике скидок,
            сформулировала несколько гипотез:
          </p>
          <p className={`mt-[31px] ${subTitleClass}`}>Гипотезы:</p>
        </ScrollReveal>

        <div className="mt-6 flex w-full flex-col gap-6 sm:mt-8 sm:gap-8">
          {faberlicHypotheses.map((text) => (
            <ScrollReveal
              key={text.slice(0, 30)}
              className="flex w-full items-start gap-4 sm:gap-5"
            >
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FFF9E0] sm:h-14 sm:w-14">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/lump.png"
                  alt=""
                  width={28}
                  height={28}
                  className="h-3.5 w-3.5 object-contain sm:h-7 sm:w-7"
                />
              </div>
              <p className={`min-w-0 flex-1 ${bodyClass}`}>{text}</p>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="mt-16 sm:mt-20">
        <ScrollRevealH2 className={h2Class} style={sexsmithStyle}>
          Решение
        </ScrollRevealH2>

        {solutions.map((item, index) => (
          <div key={item.image}>
            <ScrollReveal className={index === 0 ? "mt-6 sm:mt-8" : "mt-12 sm:mt-16"}>
              {item.title && <p className={subTitleClass}>{item.title}</p>}
              <RichText
                text={item.text}
                className={item.title ? "mt-4 sm:mt-6" : undefined}
              />
            </ScrollReveal>
            <ScrollReveal className={textToImageGap}>
              <CaseImage
                src={item.image}
                alt={item.alt}
                height={item.image.endsWith("onboarding.png") ? 1216 : 1217}
              />
            </ScrollReveal>
          </div>
        ))}
      </section>

      <section className="mt-16 sm:mt-20">
        <ScrollRevealH2 className={h2Class} style={sexsmithStyle}>
          Результат
        </ScrollRevealH2>

        <ScrollReveal className="mt-6 sm:mt-8">
          <p className={bodyClass}>
            Функциональность запущена в приложении. Данные ещё собираются,
            поэтому оценивать влияние на бизнес-показатели рано. Основная
            метрика успеха: доля консультантов, которые получают или сохраняют
            26% в следующем периоде.
          </p>
        </ScrollReveal>
      </section>

      <section className="mt-16 sm:mt-20">
        <ScrollRevealH2 className={h2Class} style={sexsmithStyle}>
          Что ещё делала
        </ScrollRevealH2>

        <ScrollReveal className="mt-10 sm:mt-12">
          <p className={subTitleClass}>Итоги года в Faberlic</p>
          <p className={`mt-4 sm:mt-6 ${bodyClass}`}>
            Спроектировала экраны с визуальным отображением статистики
            консультанта за период. Пользователям важно не только видеть свои
            результаты, но и делиться ими в соцсетях. Таким образом
            повышается вовлечённость в приложение.
          </p>
        </ScrollReveal>

        <ScrollReveal className={textToImageGap}>
          <div className="aspect-[1780/1070] overflow-hidden rounded-[16px] sm:rounded-[24px]">
            <ResponsiveVideo
              mobileSrc="/faberlic/year-results.mp4"
              desktopSrc="/faberlic/year-results.mp4"
              className="block h-full w-full object-cover object-center"
            />
          </div>
        </ScrollReveal>

        <ScrollReveal className="mt-12 sm:mt-16">
          <p className={subTitleClass}>3D. Визуальная айдентика</p>
          <p className={`mt-4 sm:mt-6 ${bodyClass}`}>
            Отвечала за 3D-иконки в приложении — писала промпты и
            генерировала их с помощью AI-инструментов. Формировала единый
            визуальный стиль делая интерфейс более живым и узнаваемым.
          </p>
        </ScrollReveal>

        <ScrollReveal className={textToImageGap}>
          <CaseImage src="/3D.png" alt="Faberlic — 3D-иконки" height={1726} />
          <p className="mt-3 text-center text-[15px] leading-none text-[#C7C7C7] sm:mt-6">
            3D иконки
          </p>
        </ScrollReveal>
      </section>

      <ScrollReveal
        className="mt-16 sm:mt-20"
        viewport={{ once: true, amount: 0.08 }}
      >
        <BackToKabinetPv />
      </ScrollReveal>

      <ScrollReveal
        className="mt-8 flex justify-center sm:mt-10"
        viewport={{ once: true, amount: 0.08 }}
      >
        <p className="text-[14px] text-[#C7C7C7]">Alexandra Antonyuk ♥ 2026</p>
      </ScrollReveal>
    </article>
    </ZoomableArea>
  );
}
