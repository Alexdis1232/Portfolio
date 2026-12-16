"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useButtonClickSound } from "@/hooks/useButtonClickSound";

const buttonBase =
  "press-bounce flex h-9 items-center justify-center rounded-full text-[13px] transition-colors duration-200 ease-in-out";

const navButtonClass = `${buttonBase} nav-hover px-4 bg-gray-pill text-black active:bg-[#E8E8E8]`;
const cvButtonClass = `${buttonBase} cv-hover px-5 text-white bg-black active:bg-[#292929]`;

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
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[1200] flex justify-center px-4 sm:bottom-6">
      <nav className="navbar-glass tabbar-shadow pointer-events-auto flex items-center gap-1 p-1">
        <TabLink href={homeLink.href} label={homeLink.label} className={navButtonClass} onPress={playClick} />
        <TabLink href="/#contact" label="контакты" className={navButtonClass} onPress={playClick} />
        <TabLink href="/cv" label="CV" className={cvButtonClass} onPress={playClick} />
      </nav>
    </div>
  );
}
