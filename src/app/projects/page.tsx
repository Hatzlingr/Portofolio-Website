import type { Metadata } from "next";
import { Projects } from "@/components/sections/Projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Software projects, tools, and experiments built by MirrDev.",
};

export default function ProjectsPage() {
  return <Projects />;
}
