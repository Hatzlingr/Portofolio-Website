import { Hero } from "@/components/sections/Hero";

// Home route stays a Server Component; interactive orb and entrance live in Hero.
export default function HomePage() {
  return <Hero />;
}
