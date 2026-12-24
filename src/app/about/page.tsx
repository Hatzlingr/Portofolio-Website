import type { Metadata } from "next";
import { About } from "@/components/sections/About";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background and study focus of Amirul Nur Cahyo (MirrDev), Informatics Engineering student at Universitas Sriwijaya.",
};

export default function AboutPage() {
  return <About />;
}
