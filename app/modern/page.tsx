import type { Metadata } from "next";
import { PortfolioShell } from "@/components/layout/portfolio-shell";
import { ModernNav } from "@/components/themes/modern/nav";
import { ModernHero } from "@/components/themes/modern/hero";
import { ModernAbout } from "@/components/themes/modern/about";
import { ModernExperience } from "@/components/themes/modern/experience";
import { ModernSkills } from "@/components/themes/modern/skills";
import { ModernProjects } from "@/components/themes/modern/projects";
import { ModernAchievements } from "@/components/themes/modern/achievements";
import { ModernContact } from "@/components/themes/modern/contact";
import { ModernFooter } from "@/components/themes/modern/footer";

export const metadata: Metadata = {
  title: "Modern",
  description: "Apple × Linear inspired portfolio of Sahil Choradia",
};

export default function ModernPage() {
  return (
    <PortfolioShell>
      <ModernNav />
      <main>
        <ModernHero />
        <ModernAbout />
        <ModernExperience />
        <ModernSkills />
        <ModernProjects />
        <ModernAchievements />
        <ModernContact />
      </main>
      <ModernFooter />
    </PortfolioShell>
  );
}
