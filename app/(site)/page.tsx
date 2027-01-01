import type { Metadata } from "next";
import HeroSection from "@/components/home/hero-section";
import PortfolioSection from "@/components/home/portfolio-section";
import CTASection from "@/components/home/cta-section";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PortfolioSection />
      <CTASection />
    </>
  );
}
