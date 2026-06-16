import type { Metadata } from "next";
import { PortfolioShell } from "@/components/layout/portfolio-shell";
import { PremiumNav } from "@/components/themes/premium/nav";
import { PremiumHero } from "@/components/themes/premium/hero";
import { PremiumAbout } from "@/components/themes/premium/about";
import { PremiumExperience } from "@/components/themes/premium/experience";
import { PremiumSkills } from "@/components/themes/premium/skills";
import { PremiumProjects } from "@/components/themes/premium/projects";
import { PremiumAchievements } from "@/components/themes/premium/achievements";
import { PremiumContact } from "@/components/themes/premium/contact";
import { PremiumFooter } from "@/components/themes/premium/footer";

export const metadata: Metadata = {
  title: "Premium",
  description: "Stripe × Vercel inspired premium portfolio of Sahil Choradia",
};

export default function PremiumPage() {
  return (
    <PortfolioShell>
      <PremiumNav />
      <main>
        <PremiumHero />
        <PremiumAbout />
        <PremiumExperience />
        <PremiumSkills />
        <PremiumProjects />
        <PremiumAchievements />
        <PremiumContact />
      </main>
      <PremiumFooter />
    </PortfolioShell>
  );
}
