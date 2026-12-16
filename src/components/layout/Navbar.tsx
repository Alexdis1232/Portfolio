"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useButtonClickSound } from "@/hooks/useButtonClickSound";

const buttonBase =
  "press-bounce flex h-12 items-center justify-center rounded-full text-[15px] transition-colors duration-200 ease-in-out sm:h-16 sm:text-[18px]";

const navButtonClass = `${buttonBase} nav-hover px-6 bg-gray-pill text-black active:bg-[#E8E8E8] sm:px-10`;
const cvButtonClass = `${buttonBase} cv-hover px-7 text-white bg-black active:bg-[#292929] sm:px-11`;

function TabLink({
  href,
  label,
  className,
  onPress,
}: {
  href: string;
  label: string;
  className: string;
  onPress: () => void;
}) {
  return (
    <Link
      href={href}
      className={`${className} shrink-0`}
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        onPress();
      }}
    >
      {label}
    </Link>
  );
}

/** Нижний таббар: раньше был верхним навбаром */
export function Navbar() {
  const playClick = useButtonClickSound();
  const pathname = usePathname();
  const isProjectPage = pathname.startsWith("/projects/");
  const homeLink = { href: isProjectPage ? "/" : "/#projects", label: isProjectPage ? "главная" : "кейсы" };

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 bottom-4 z-[1200] flex justify-center px-4 sm:bottom-6 ${
        pathname === "/" ? "home-tabbar" : ""
      }`}
    >
      <nav className="navbar-glass tabbar-shadow pointer-events-auto flex items-center gap-1.5 p-2 sm:gap-2 sm:p-3">
        <TabLink href={homeLink.href} label={homeLink.label} className={navButtonClass} onPress={playClick} />
        <TabLink href="/#contact" label="контакты" className={navButtonClass} onPress={playClick} />
        <TabLink href="/cv" label="CV" className={cvButtonClass} onPress={playClick} />
      </nav>
    </div>
  );
}
