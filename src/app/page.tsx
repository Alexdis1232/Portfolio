import { Hero } from "@/components/sections/Hero";
import { Career } from "@/components/sections/Career";
import { Projects } from "@/components/sections/Projects";
import { Concepts } from "@/components/sections/Concepts";
import { Contact } from "@/components/sections/Contact";
import { PhotoCards } from "@/components/sections/PhotoCards";
import { HomeRightColumn } from "@/components/layout/HomeRightColumn";

export default function Home() {
  return (
    <div className="home-split">
      <aside className="home-left">
        <Hero />
        <Career />
        <PhotoCards />
      </aside>

      <HomeRightColumn>
        <Projects />
        <Concepts />
        {/* На мобилке нет таббара, поэтому контакты остаются внизу страницы */}
        <div className="lg:hidden">
          <PhotoCards mobile />
          <Contact />
        </div>
      </HomeRightColumn>
    </div>
  );
}
