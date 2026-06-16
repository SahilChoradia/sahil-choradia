import type { Metadata } from "next";
import { PortfolioShell } from "@/components/layout/portfolio-shell";
import { CreativeNav } from "@/components/themes/creative/nav";
import { CreativeHero } from "@/components/themes/creative/hero";
import { CreativeAbout } from "@/components/themes/creative/about";
import { CreativeExperience } from "@/components/themes/creative/experience";
import { CreativeSkills } from "@/components/themes/creative/skills";
import { CreativeProjects } from "@/components/themes/creative/projects";
import { CreativeAchievements } from "@/components/themes/creative/achievements";
import { CreativeContact } from "@/components/themes/creative/contact";
import { CreativeFooter } from "@/components/themes/creative/footer";

export const metadata: Metadata = {
  title: "Creative",
  description: "Framer-inspired creative portfolio of Sahil Choradia",
};

export default function CreativePage() {
  return (
    <PortfolioShell showCursor={false}>
      <CreativeNav />
      <main>
        <CreativeHero />
        <CreativeAbout />
        <CreativeExperience />
        <CreativeSkills />
        <CreativeProjects />
        <CreativeAchievements />
        <CreativeContact />
      </main>
      <CreativeFooter />
    </PortfolioShell>
  );
}
