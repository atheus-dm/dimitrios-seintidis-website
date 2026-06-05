"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/constants";

const HeroScene = dynamic(
  () => import("@/components/three/HeroScene").then((m) => m.HeroScene),
  { ssr: false }
);

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <div className="noise-overlay pointer-events-none absolute inset-0" />
      <HeroScene />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,hsl(var(--background))_70%)]" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container-wide relative z-10 px-5 pb-20 pt-32 md:px-8 md:pb-28 md:pt-40 lg:px-12">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-6 flex items-center gap-3"
          >
            <span className="line-accent" />
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-gold">
              Hamburg · Handwerkskunst
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="heading-display text-balance"
          >
            Präzision im{" "}
            <span className="text-gold">Trockenbau</span>
            <br />
            und bei der Türmontage
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:mt-8 md:text-lg"
          >
            {SITE.name} — Ihr Partner für hochwertigen Innenausbau, Renovierung
            und fachgerechte Montage in Hamburg. Terminsicher, sauber,
            millimetergenau.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <Button asChild size="lg">
              <a href="#kontakt">
                Projekt anfragen
                <ArrowRight className="ml-1" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#leistungen">Leistungen entdecken</a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-16 grid grid-cols-3 gap-6 border-t border-border/40 pt-8 md:mt-20 md:max-w-lg"
          >
            {[
              { value: "15+", label: "Jahre Erfahrung" },
              { value: "200+", label: "Projekte" },
              { value: "100%", label: "Termintreue" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl font-medium text-gold md:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#leistungen"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-gold md:flex"
        aria-label="Nach unten scrollen"
      >
        <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </motion.a>
    </section>
  );
}
