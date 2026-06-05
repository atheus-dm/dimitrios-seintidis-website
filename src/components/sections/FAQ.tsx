"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  AnimatedSection,
  AnimatedItem,
} from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FAQ_ITEMS } from "@/lib/constants";

export function FAQ() {
  return (
    <AnimatedSection
      id="faq"
      className="section-padding border-t border-border/30"
    >
      <div className="container-narrow">
        <SectionHeading
          eyebrow="FAQ"
          title="Häufig gestellte Fragen"
          description="Antworten auf die wichtigsten Fragen rund um unsere Leistungen, Abläufe und Zusammenarbeit in Hamburg."
          align="center"
          className="mx-auto"
        />

        <AnimatedItem>
          <Accordion type="single" collapsible className="w-full">
            {FAQ_ITEMS.map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-left">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </AnimatedItem>
      </div>
    </AnimatedSection>
  );
}
