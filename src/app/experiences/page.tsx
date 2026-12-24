import type { Metadata } from "next";
import { Experiences } from "@/components/sections/Experiences";

export const metadata: Metadata = {
  title: "Experiences & Education",
  description:
    "Experience, education, and achievements of Amirul Nur Cahyo (MirrDev).",
};

export default function ExperiencesPage() {
  return <Experiences />;
}
