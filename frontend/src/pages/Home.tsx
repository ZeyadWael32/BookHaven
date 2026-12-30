import Hero from "../components/Hero";
import RecommendedSection from "../components/RecommendedSection";
import { usePageTitle } from "../hooks/usePageTitle";

export default function Home() {
  usePageTitle();
  return (
    <>
      <Hero />
      <RecommendedSection />
    </>
  );
}
