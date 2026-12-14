export type ProjectInfo = {
  label: string;
  value: string;
};

export type Project = {
  slug?: string;
  heroImage: string;
  /** Видео вместо картинки-обложки; heroImage тогда служит постером. */
  heroVideo?: string;
  heroAlt: string;
  logo: string;
  company: string;
  number: string;
  title: string;
  /** Шильдики с ключевыми фактами о продукте под заголовком карточки. */
  badges?: string[];
  info: ProjectInfo[];
};

export const projects: Project[] = [
  {
    slug: "faberlic",
    heroImage: "/faberlichero-poster.jpg",
    heroVideo: "/faberlichero.mp4",
    heroAlt: "Faberlic project preview",
    logo: "/faberlic.png",
    company: "Faberlic",
    number: "(01)",
    title: "Как привлекла пользователей делать больше заказов персональной скидкой",
    badges: ["#1 MLM в России", "В 11 странах"],
    info: [
      { label: "Год", value: "©2025" },
      { label: "Девайс", value: "Mobile" },
      { label: "Направление", value: "B2B, B2C" },
    ],
  },
  {
    slug: "kabinetpv",
    heroImage: "/kabinetpvhero-poster.jpg",
    heroVideo: "/kabinetpvhero.mp4",
    heroAlt: "Кабинет ПВ project preview",
    logo: "/kabinetpv.png",
    company: "Кабинет ПВ",
    number: "(02)",
    title: "Как редизайн сценария снял нагрузку сотрудникам на 35%",
    badges: ["6 тыс. + точек выдачи", "Замена POS-терминала"],
    info: [
      { label: "Год", value: "©2025" },
      { label: "Девайс", value: "Mobile" },
      { label: "Направление", value: "B2B" },
    ],
  },
  {
    slug: "kinpet",
    heroImage: "/kinpethero.png",
    heroAlt: "Kinpet project preview",
    logo: "/kinpet.png",
    company: "Kinpet",
    number: "(03)",
    title: "Как увеличила конверсию на 8% в подбор питомца",
    badges: ["25 тыс. + питомцев", "Топ 3 Pets"],
    info: [
      { label: "Год", value: "©2024" },
      { label: "Девайс", value: "Desktop" },
      { label: "Направление", value: "C2C, B2C" },
    ],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
