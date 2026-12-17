"use client";

import { ReactNode, useEffect, useState } from "react";
import { LoadFadeIn } from "@/components/ScrollReveal";

type Job = {
  company: string;
  meta: string;
  intro: string;
  bullets: string[];
  /** месяц и год начала, 1–12 */
  start: [number, number];
  /** null — по настоящее время */
  end: [number, number] | null;
};

const jobs: Job[] = [
  {
    company: "Faberlic",
    meta: "Product Designer · Middle",
    intro: "Работала над приложением Faberlic и ПВ Кабинет",
    bullets: [
      "спроектировала механику дифференцированной скидки 20–26% для мотивации к большим заказам — повысив retention и снизив Drop Rate процент пользователей, «скатившихся» на стартовую скидку;",
      "пересобрала сценарий оформления претензий в приложении ПВ Кабинет: упростила форму и работу с черновиками, повысив гибкость рабочего процесса;",
      "переработала экран личных данных — сократила длину на 10%, повысила CR подтверждённой почты;",
      "спроектировала раздел «События» с визуализацией статистики консультанта и возможностью делиться в соцсетях — повысила retention;",
      "разрабатывала кастомные скиллы для Claude с правилами ревью дизайна — сократила время проверки перед передачей в разработку.",
    ],
    start: [2, 2025],
    end: null,
  },
  {
    company: "AGIMA",
    meta: "Product Designer · Проектная работа · Middle",
    intro: "Работала по проектно над веб-сервисом Kinpet",
    bullets: [
      "переработала точку входа в поиск на главной — снизила Drop Rate на 6% и повысила CR в просмотр объявлений на 8%;",
      "оптимизировала пользовательский сценарий добавления фото в объявление: сократила количество действий, что увеличило CR на 4%.",
    ],
    start: [10, 2023],
    end: [9, 2024],
  },
  {
    company: "CAPS",
    meta: "комм.дизайнер · Удалённо · Junior",
    intro: "CAPS - удаленная маркетинговая студия",
    bullets: [
      "разработала интернет магазин с нуля, учитывая задачи и специфику бизнеса;",
      "разработала дизайн-макеты постов для социальных сетей в различных сферах бизнеса.",
    ],
    start: [10, 2022],
    end: [7, 2023],
  },
];

const contacts = [
  { label: "Telegram", href: "https://t.me/podrazhayu" },
  { label: "Почта", href: "mailto:antonyuk10@gmail.com" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/alexandra-antonyuk-784493214",
  },
];

const MONTHS = ["янв.", "фев.", "мар.", "апр.", "май", "июн.", "июл.", "авг.", "сен.", "окт.", "нояб.", "дек."];

function plural(n: number, forms: [string, string, string]) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return forms[0];
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms[1];
  return forms[2];
}

/** Длительность как на hh: оба месяца включительно */
function monthsBetween(start: [number, number], end: [number, number]) {
  return (end[1] - start[1]) * 12 + (end[0] - start[0]) + 1;
}

function formatDuration(totalMonths: number) {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts: string[] = [];
  if (years) parts.push(`${years} ${plural(years, ["год", "года", "лет"])}`);
  if (months) parts.push(`${months} ${plural(months, ["месяц", "месяца", "месяцев"])}`);
  return parts.join(" ");
}

function formatDate([month, year]: [number, number]) {
  return `${MONTHS[month - 1]} ${year} г.`;
}

/** Текущий месяц; считается в браузере, чтобы стаж не застывал на дате сборки */
function useNow(): [number, number] {
  const [now, setNow] = useState<[number, number]>([12, 2026]);
  useEffect(() => {
    const d = new Date();
    setNow([d.getMonth() + 1, d.getFullYear()]);
  }, []);
  return now;
}

const cardClass = "rounded-[24px] bg-[#F5F5F5] px-5 py-6 sm:rounded-[32px] sm:px-8 sm:py-8";
const cardTitleClass = "text-[17px] font-medium leading-[1.3] text-[#0F0F0F] sm:text-[19px]";
const labelClass = "text-[13px] leading-[1.4] text-[#A8A8A8] sm:text-[14px]";
const bodyClass = "text-[15px] leading-[1.55] text-[#0F0F0F] sm:text-[16px]";

function Row({
  duration,
  dates,
  children,
}: {
  duration: string;
  dates: [string, string];
  children: ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-6">
      <div>
        <p className="text-[15px] font-medium leading-[1.4] text-[#0F0F0F] sm:text-[16px]">{duration}</p>
        <p className={`mt-1 ${labelClass}`}>
          <span className="whitespace-nowrap">{dates[0]} —</span>{" "}
          <span className="whitespace-nowrap sm:block">{dates[1]}</span>
        </p>
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export default function CvPage() {
  const now = useNow();
  const totalMonths = jobs.reduce((sum, job) => sum + monthsBetween(job.start, job.end ?? now), 0);

  return (
    <div className="mx-auto flex w-full max-w-[890px] flex-col gap-2 sm:gap-3">
      <LoadFadeIn>
        <section className={`${cardClass} flex flex-col gap-5 sm:flex-row sm:gap-8`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/cv-avatar.jpg"
            alt="Александра Антонюк"
            width={120}
            height={120}
            className="h-[96px] w-[96px] shrink-0 rounded-full object-cover sm:h-[136px] sm:w-[136px]"
          />

          <div className="min-w-0 flex-1">
            <h1 className="text-[15px] leading-[1.4] text-[#6D6868] sm:text-[17px]">Александра Антонюк</h1>
            <p
              className="mt-1 font-sexsmith text-[30px] font-normal leading-[1.15] text-[#0F0F0F] sm:text-[40px]"
              style={{ fontFamily: "'Sexsmith', serif", letterSpacing: "0.01em" }}
            >
              Продуктовый дизайнер
            </p>
            <p className="mt-2 text-[14px] leading-[1.4] text-[#0F0F0F] sm:text-[15px]">
              Middle · Полная занятость
            </p>

            <p className={`mt-6 ${labelClass}`}>Контакты</p>
            <div className="mt-1 flex flex-wrap gap-x-5 gap-y-1">
              {contacts.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={item.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  className={`${bodyClass} underline decoration-1 underline-offset-[3px] transition-colors hover:text-[#6D6868]`}
                >
                  {item.label}
                </a>
              ))}
            </div>

            <p className={`mt-6 ${labelClass}`}>О себе</p>
            <p className={`mt-1 ${bodyClass}`}>
              Проектирую сценарии для веба и мобайла в B2C и B2B, в сферах E-commerce и PetTech. Сейчас развиваю
              мобильное приложение Faberlic, ранее работала над веб-сервисом Kinpet вместе с брендом Mars.
            </p>
          </div>
        </section>
      </LoadFadeIn>

      <LoadFadeIn>
        <section className={cardClass}>
          <h2 className={cardTitleClass}>Опыт работы · {formatDuration(totalMonths)}</h2>

          <div className="mt-6 flex flex-col gap-8 sm:mt-8 sm:gap-10">
            {jobs.map((job) => (
              <Row
                key={job.company}
                duration={formatDuration(monthsBetween(job.start, job.end ?? now))}
                dates={[formatDate(job.start), job.end ? formatDate(job.end) : "настоящее время"]}
              >
                <p className="text-[16px] font-semibold leading-[1.4] text-[#0F0F0F] sm:text-[17px]">{job.company}</p>
                <p className={`mt-1 ${labelClass}`}>{job.meta}</p>
                <p className="mt-3 text-[14px] font-medium leading-[1.45] text-[#0F0F0F] sm:text-[15px]">{job.intro}</p>
                <ul className="mt-2 flex flex-col gap-2">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className={`relative pl-4 ${bodyClass}`}>
                      <span aria-hidden className="absolute left-0 top-0">
                        •
                      </span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </Row>
            ))}
          </div>
        </section>
      </LoadFadeIn>

      <LoadFadeIn>
        <section className={cardClass}>
          <h2 className={cardTitleClass}>Образование</h2>
          <div className="mt-6 sm:mt-8">
            <Row duration="4 года 1 месяц" dates={["янв. 2018 г.", "янв. 2022 г."]}>
              <p className={`${bodyClass} text-[#6D6868]`}>Высшее бакалавриат · Графический дизайнер</p>
            </Row>
          </div>
        </section>
      </LoadFadeIn>
    </div>
  );
}
