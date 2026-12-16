import { Hero } from "@/components/sections/Hero";
import { Career } from "@/components/sections/Career";
import { Projects } from "@/components/sections/Projects";
import { Concepts } from "@/components/sections/Concepts";
import { HomeRightColumn } from "@/components/layout/HomeRightColumn";

export default function Home() {
  return (
    <div className="home-split">
      <aside className="home-left">
        <Hero />
        <Career />
      </aside>

      <HomeRightColumn>
        <Projects />
        <Concepts />
      </HomeRightColumn>
    </div>
  );
}
