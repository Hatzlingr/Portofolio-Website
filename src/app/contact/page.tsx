import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Email, GitHub, and LinkedIn to get in touch with Amirul Nur Cahyo (MirrDev).",
};

export default function ContactPage() {
  return <Contact />;
}
