import type { Metadata } from "next";
import { KabinetPvCaseStudy } from "@/components/projects/KabinetPvCaseStudy";

export const metadata: Metadata = {
  title: "Кабинет ПВ",
  description:
    "Кейс Кабинет ПВ: как упростила оформление претензий для сотрудников",
};

export default function KabinetPvProjectPage() {
  return <KabinetPvCaseStudy />;
}
