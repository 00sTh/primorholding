import Link from "next/link";
import { ArrowRight } from "lucide-react";
import HeroBackgroundMedia from "./hero-background-media";

export default function HeroSection() {
  return (
    <section className="hero-gradient relative min-h-screen flex flex-col justify-end overflow-hidden">
      <HeroBackgroundMedia />

      {/* Cream wash overlay — preserves readability without killing the video */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(250,250,247,0.42) 0%, rgba(250,250,247,0.58) 55%, rgba(250,250,247,0.88) 100%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 70% at 80% 30%, rgba(201,169,110,0.09) 0%, transparent 65%), radial-gradient(ellipse 50% 50% at 15% 85%, rgba(201,169,110,0.05) 0%, transparent 60%)",
        }}
      />

      {/* Giant background PRIMOR text */}
      <div
        aria-hidden
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
      >
        <span
          className="font-serif font-bold leading-none whitespace-nowrap"
          style={{
            fontSize: "clamp(10rem, 28vw, 22rem)",
            color: "transparent",
            WebkitTextStroke: "1px rgba(201,169,110,0.14)",
            letterSpacing: "-0.02em",
            transform: "translateY(10%)",
          }}
        >
          PRIMOR
        </span>
      </div>

      {/* Subtle gold glow right */}
      <div
        aria-hidden
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: "radial-gradient(circle at 80% 50%, rgba(201,169,110,0.07) 0%, transparent 60%)",
        }}
      />

      {/* Main content — pinned to bottom */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 md:pb-20 pt-40 md:pt-52 w-full">
        {/* Brand lockup */}
        <div className="mb-8 md:mb-10">
          <p
            className="font-serif font-bold uppercase text-[#1C1510] leading-[0.82]"
            style={{ fontSize: "clamp(4.5rem, 14vw, 11rem)" }}
          >
            Primor
          </p>
          <p
            className="font-serif font-semibold uppercase text-[#C9A96E] leading-none"
            style={{ fontSize: "clamp(2rem, 5vw, 4.25rem)" }}
          >
            Holding
          </p>
        </div>

        {/* Tag */}
        <div className="flex items-center gap-3 mb-6 md:mb-8">
          <span className="inline-block w-2 h-2 rounded-full bg-[#C9A96E]" />
          <span className="text-[#C9A96E] text-xs font-semibold tracking-[0.25em] uppercase">
            Holding · Barueri, SP
          </span>
        </div>

        {/* Headline */}
        <h1
          className="font-serif font-bold text-[#1C1510] leading-[1] mb-10 max-w-4xl text-balance"
          style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
        >
          A holding da Prisma Point e da L&apos;OR Parfum.
        </h1>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pt-8 border-t border-[rgba(201,169,110,0.12)]">
          <p className="text-[#3D352D] text-base leading-relaxed max-w-md">
            Duas empresas: um estúdio de sites e lojas online e uma loja de
            perfumes de nicho.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <Link href="#empresas" className="btn-gold">
              Ver as empresas
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/contato" className="btn-outline-gold">
              Fale conosco
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
