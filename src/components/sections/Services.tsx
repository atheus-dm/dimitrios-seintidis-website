"use client";

import { motion } from "framer-motion";
import {
  DoorOpen,
  Hammer,
  Layers,
  Paintbrush,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  AnimatedSection,
  AnimatedItem,
} from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SERVICES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  Layers,
  DoorOpen,
  Hammer,
  Paintbrush,
};

export function Services() {
  return (
    <AnimatedSection id="leistungen" className="section-padding">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Leistungen"
          title="Handwerk auf höchstem Niveau"
          description="Vom einzelnen Raum bis zum kompletten Innenausbau — wir liefern durchdachte Lösungen mit deutscher Präzision und klarer Kommunikation."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <AnimatedItem key={service.id}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="group h-full overflow-hidden border-border/50 bg-card/50 transition-colors hover:border-gold/30 hover:bg-card/80">
                    <CardContent className="p-8">
                      <div className="flex items-start justify-between">
                        <div
                          className={cn(
                            "flex h-12 w-12 items-center justify-center rounded-md border border-border/60 bg-secondary/50 transition-colors group-hover:border-gold/40 group-hover:bg-gold/10"
                          )}
                        >
                          <Icon className="h-5 w-5 text-gold" />
                        </div>
                        <span className="font-display text-5xl font-light text-border/80 transition-colors group-hover:text-gold/20">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <h3 className="mt-6 font-display text-2xl font-medium">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {service.description}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {service.features.map((feature) => (
                          <Badge key={feature} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </AnimatedItem>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
