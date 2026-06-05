"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  AnimatedSection,
  AnimatedItem,
} from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { BEFORE_AFTER } from "@/lib/constants";

function ComparisonSlider({
  before,
  after,
  title,
  location,
}: {
  before: string;
  after: string;
  title: string;
  location: string;
}) {
  const [position, setPosition] = useState(50);

  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-display text-xl font-medium">{title}</h3>
        <p className="text-sm text-muted-foreground">{location}</p>
      </div>

      <div
        className="relative aspect-[16/10] cursor-ew-resize select-none overflow-hidden rounded-lg"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          setPosition(Math.min(100, Math.max(0, x)));
        }}
        onTouchMove={(e) => {
          const touch = e.touches[0];
          const rect = e.currentTarget.getBoundingClientRect();
          const x = ((touch.clientX - rect.left) / rect.width) * 100;
          setPosition(Math.min(100, Math.max(0, x)));
        }}
      >
        <Image
          src={after}
          alt={`${title} — Nachher`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
          draggable={false}
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={before}
            alt={`${title} — Vorher`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            draggable={false}
          />
        </div>

        <div
          className="absolute bottom-0 top-0 w-0.5 bg-gold shadow-[0_0_12px_rgba(201,169,98,0.5)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold/50 bg-background/90 backdrop-blur-sm">
            <div className="flex gap-0.5">
              <div className="h-3 w-0.5 rounded-full bg-gold" />
              <div className="h-3 w-0.5 rounded-full bg-gold" />
            </div>
          </div>
        </div>

        <span className="absolute left-4 top-4 rounded bg-background/80 px-2 py-1 text-[10px] font-medium uppercase tracking-wider backdrop-blur-sm">
          Vorher
        </span>
        <span className="absolute right-4 top-4 rounded bg-background/80 px-2 py-1 text-[10px] font-medium uppercase tracking-wider backdrop-blur-sm">
          Nachher
        </span>
      </div>
    </div>
  );
}

export function BeforeAfter() {
  return (
    <AnimatedSection className="section-padding border-t border-border/30 bg-card/20">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Vorher / Nachher"
          title="Transformationen, die überzeugen"
          description="Ziehen Sie den Regler, um den Unterschied unserer Arbeit zu sehen — von der Rohbauphase bis zur fertigen Oberfläche."
        />

        <div className="grid gap-12 md:grid-cols-2">
          {BEFORE_AFTER.map((item, i) => (
            <AnimatedItem key={item.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <ComparisonSlider
                  before={item.before}
                  after={item.after}
                  title={item.title}
                  location={item.location}
                />
              </motion.div>
            </AnimatedItem>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
