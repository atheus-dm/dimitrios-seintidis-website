"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import {
  AnimatedSection,
  AnimatedItem,
} from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { GALLERY_PROJECTS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const CATEGORIES = ["Alle", ...new Set(GALLERY_PROJECTS.map((p) => p.category))];

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState("Alle");

  const filtered =
    activeCategory === "Alle"
      ? GALLERY_PROJECTS
      : GALLERY_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <AnimatedSection
      id="projekte"
      className="section-padding border-t border-border/30"
    >
      <div className="container-wide">
        <SectionHeading
          eyebrow="Projekte"
          title="Ausgewählte Referenzen"
          description="Ein Einblick in abgeschlossene Projekte in Hamburg — von eleganten Wohnräumen bis zu anspruchsvollen Gewerbeobjekten."
          align="center"
          className="mx-auto"
        />

        <AnimatedItem>
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "rounded-full border px-4 py-2 text-xs font-medium transition-all duration-300",
                  activeCategory === cat
                    ? "border-gold/50 bg-gold/10 text-gold"
                    : "border-border text-muted-foreground hover:border-border/80 hover:text-foreground"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </AnimatedItem>

        <motion.div
          layout
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group relative aspect-[4/3] overflow-hidden rounded-lg"
              >
                <Image
                  src={project.image}
                  alt={`${project.title} — ${project.category} Projekt in Hamburg`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80 transition-opacity group-hover:opacity-90" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <Badge variant="gold" className="mb-2">
                    {project.category}
                  </Badge>
                  <h3 className="font-display text-lg font-medium">
                    {project.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
