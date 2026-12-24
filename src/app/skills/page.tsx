import type { Metadata } from "next";
import { Skills } from "@/components/sections/Skills";
import { portfolioData } from "@/data/portfolio";

export const metadata: Metadata = {
  title:
    portfolioData.certifications.length > 0
      ? "Skills & Certifications"
      : "Skills",
  description:
    "Languages, frameworks, and tools Amirul Nur Cahyo (MirrDev) works with.",
};

export default function SkillsPage() {
  return <Skills />;
}
