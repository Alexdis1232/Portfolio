"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useNavSound } from "@/hooks/useButtonClickSound";
import { preloadNavSound } from "@/lib/buttonClickSound";
import { RubberToggle } from "@/components/layout/RubberToggle";
import { motion } from "framer-motion";

const buttonBase =
  "press-bounce flex h-11 items-center justify-center rounded-full text-[14px] transition-colors duration-200 ease-in-out sm:h-14 sm:text-[16px]";

const navButtonClass = `${buttonBase} nav-hover shrink-0 px-3.5 bg-gray-pill text-black active:bg-[#E8E8E8] sm:px-8`;
const cvButtonClass = `${buttonBase} cv-hover shrink-0 px-5 text-white bg-black active:bg-[#292929] sm:px-9`;

const homeIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 sm:h-[22px] sm:w-[22px]" aria-hidden>
    <path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z" />
  </svg>
);

/** Кнопки справа от тогла меняются вместе с разделом: проявляются, пока таббар меняет ширину */
const groupMotion = {
  layout: "position" as const,
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { type: "spring" as const, duration: 0.35, bounce: 0 },
};

/** Разделы, между которыми переключает тогл */
const sections = [
  { href: "/", label: "Главная", content: homeIcon, className: "w-12 sm:w-[72px]" },
  { href: "/cv", label: "CV", content: "CV", className: "w-12 sm:w-[72px]" },
];

const EMAIL = "antonyuk10@gmail.com";

const contactLinks = [
  { label: "tg", href: "https://t.me/podrazhayu" },
  { label: "email", href: `mailto:${EMAIL}` },
  {
    label: "link",
    href: "https://www.linkedin.com/in/alexandra-antonyuk-784493214",
  },
];

async function copyToClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch {}
    document.body.removeChild(ta);
  }
}

/** Нижний таббар: тогл «главная / CV» и контакты */
export function Navbar() {
  const playClick = useNavSound();
  useEffect(() => preloadNavSound(), []);
  const pathname = usePathname();
  const isCvPage = pathname === "/cv";
  const [toast, setToast] = useState<string | null>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const onPointerDown = (event: React.PointerEvent) => {
    if (event.button !== 0) return;
    playClick();
  };

  const showToast = (text: string) => {
    setToast(text);
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setToast(null), 2000);
  };

  const copyEmail = async () => {
    await copyToClipboard(EMAIL);
    showToast("Почта скопирована");
  };

  /** На телефоне — системное меню «Поделиться», на десктопе — копируем ссылку */
  const shareCv = async () => {
    const url = `${window.location.origin}/cv`;
    if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
      try {
        await navigator.share({ title: "Александра Антонюк — CV", url });
      } catch {}
      return;
    }
    await copyToClipboard(url);
    showToast("Ссылка скопирована");
  };

  const toastEl = (
    <div
      aria-live="polite"
      className={`pointer-events-none fixed inset-x-0 bottom-24 z-[1200] flex justify-center px-4 transition-all duration-300 sm:bottom-32 ${
        toast ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
      }`}
    >
      <div className="rounded-full bg-[#0F0F0F] px-5 py-3 text-[14px] text-white shadow-lg">
        {toast ?? "\u00a0"}
      </div>
    </div>
  );

  return (
    <>
      {/* на телефоне таббар есть только на CV, на остальных страницах там верхний навбар */}
      <div
        className={`pointer-events-none fixed inset-x-0 bottom-4 z-[1200] justify-center px-4 sm:bottom-6 ${
          isCvPage ? "flex" : "hidden lg:flex"
        }`}
      >
        {/* тогл разделов отделён большим отступом от кнопок, которые никуда не переключают */}
        {/* при смене раздела таббар плавно меняет ширину, тогл переезжает вместе с ним */}
        <motion.nav
          layout
          transition={{ type: "spring", duration: 0.35, bounce: 0 }}
          style={{ borderRadius: 999 }}
          className="navbar-glass tabbar-shadow pointer-events-auto flex items-center gap-3 p-1.5 sm:gap-10 sm:p-2.5"
        >
          <motion.div layout="position" transition={{ type: "spring", duration: 0.35, bounce: 0 }}>
            <RubberToggle items={sections} activeIndex={isCvPage ? 1 : 0} onPointerDown={onPointerDown} />
          </motion.div>
          {isCvPage ? (
            <motion.div key="cv-actions" {...groupMotion} className="flex items-center gap-0.5">
              <button
                type="button"
                aria-label="Поделиться ссылкой"
                className={`${buttonBase} nav-hover w-11 shrink-0 bg-gray-pill text-black active:bg-[#E8E8E8] sm:w-14`}
                onPointerDown={onPointerDown}
                onClick={() => void shareCv()}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 sm:h-[22px] sm:w-[22px]" aria-hidden>
                  <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                </svg>
              </button>
              <a
                href="/resume.pdf"
                download="Антонюк Александра — CV.pdf"
                className={`${cvButtonClass} gap-2`}
                onPointerDown={onPointerDown}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 sm:h-[22px] sm:w-[22px]" aria-hidden>
                  <path d="M12 4v11" />
                  <path d="M8 11l4 4 4-4" />
                  <path d="M5 19h14" />
                </svg>
                PDF
              </a>
            </motion.div>
          ) : (
          <motion.div key="contacts" {...groupMotion} className="flex items-center gap-0.5">
            {contactLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.label === "email" ? undefined : "_blank"}
                rel={item.label === "email" ? undefined : "noopener noreferrer"}
                className={navButtonClass}
                onPointerDown={onPointerDown}
                onClick={(event) => {
                  if (item.label === "email") {
                    event.preventDefault();
                    void copyEmail();
                  }
                }}
              >
                {item.label}
              </a>
            ))}
          </motion.div>
          )}
        </motion.nav>
      </div>

      {toastEl}
    </>
  );
}
