"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  AnimatedSection,
  AnimatedItem,
} from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TESTIMONIALS } from "@/lib/constants";

export function Testimonials() {
  return (
    <AnimatedSection
      id="referenzen"
      className="section-padding border-t border-border/30 bg-card/20"
    >
      <div className="container-wide">
        <SectionHeading
          eyebrow="Referenzen"
          title="Was unsere Kunden sagen"
          description="Vertrauen entsteht durch Ergebnisse. Lesen Sie, was Auftraggeber aus Hamburg über unsere Zusammenarbeit berichten."
          align="center"
          className="mx-auto"
        />

        <div className="grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((testimonial) => (
            <AnimatedItem key={testimonial.id}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="h-full border-border/50 bg-card/50">
                  <CardContent className="flex h-full flex-col p-7">
                    <Quote className="h-8 w-8 text-gold/40" />

                    <div className="my-4 flex gap-0.5">
                      {Array.from({ length: testimonial.rating }).map((_, j) => (
                        <Star
                          key={j}
                          className="h-4 w-4 fill-gold text-gold"
                        />
                      ))}
                    </div>

                    <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                      &ldquo;{testimonial.text}&rdquo;
                    </p>

                    <div className="mt-6 border-t border-border/40 pt-5">
                      <p className="text-sm font-medium">{testimonial.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {testimonial.role}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatedItem>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
