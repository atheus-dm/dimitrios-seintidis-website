"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import {
  AnimatedSection,
  AnimatedItem,
} from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";

const HIGHLIGHTS = [
  "Meisterhafte Ausführung nach deutschen Standards",
  "Transparente Kommunikation und Festpreise",
  "Saubere Baustellen und termingerechte Fertigstellung",
  "Erfahrung mit Wohn-, Gewerbe- und Sanierungsprojekten",
];

export function About() {
  return (
    <AnimatedSection
      id="ueber-uns"
      className="section-padding border-t border-border/30"
    >
      <div className="container-wide">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <AnimatedItem>
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
                <Image
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80"
                  alt="Handwerker bei der Arbeit am Trockenbau in Hamburg"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="absolute -bottom-6 -right-4 glass-panel rounded-lg p-5 md:-right-8"
              >
                <p className="font-display text-3xl font-medium text-gold">
                  Hamburg
                </p>
                <p className="text-xs text-muted-foreground">
                  Ihr regionaler Partner
                </p>
              </motion.div>
            </div>
          </AnimatedItem>

          <div>
            <SectionHeading
              eyebrow="Über uns"
              title="Handwerk mit Anspruch und Verantwortung"
              description="Dimitrios Seintidis steht für zuverlässigen Innenausbau in Hamburg — mit dem Anspruch, jedes Detail so zu setzen, als wäre es das eigene Zuhause."
            />

            <AnimatedItem>
              <p className="mb-6 text-sm leading-relaxed text-muted-foreground md:text-base">
                Als spezialisiertes Unternehmen für Trockenbau, Türmontage,
                Innenausbau und Renovierung verbinden wir traditionelles
                Handwerk mit modernen Techniken. Jedes Projekt wird individuell
                geplant, professionell koordiniert und mit höchster Sorgfalt
                ausgeführt.
              </p>
            </AnimatedItem>

            <ul className="space-y-4">
              {HIGHLIGHTS.map((item, i) => (
                <AnimatedItem key={item}>
                  <motion.li
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <span className="text-sm text-foreground/90">{item}</span>
                  </motion.li>
                </AnimatedItem>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
