"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  AnimatedSection,
  AnimatedItem,
} from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SITE } from "@/lib/constants";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    const subject = encodeURIComponent(
      `Projektanfrage von ${data.name}`
    );
    const body = encodeURIComponent(
      `Name: ${data.name}\nE-Mail: ${data.email}\nTelefon: ${data.phone || "—"}\n\nNachricht:\n${data.message}`
    );

    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      form.reset();
    }, 600);
  };

  return (
    <AnimatedSection
      id="kontakt"
      className="section-padding border-t border-border/30"
    >
      <div className="container-wide">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Kontakt"
              title="Lassen Sie uns über Ihr Projekt sprechen"
              description="Schildern Sie uns Ihr Vorhaben — wir melden uns zeitnah mit einer ersten Einschätzung und einem unverbindlichen Angebot."
            />

            <AnimatedItem>
              <div className="space-y-6">
                <a
                  href={`tel:${SITE.phone}`}
                  className="group flex items-center gap-4 transition-colors"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-md border border-border/60 bg-secondary/50 transition-colors group-hover:border-gold/40">
                    <Phone className="h-5 w-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Telefon</p>
                    <p className="font-medium">{SITE.phoneFormatted}</p>
                  </div>
                </a>

                <a
                  href={`mailto:${SITE.email}`}
                  className="group flex items-center gap-4 transition-colors"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-md border border-border/60 bg-secondary/50 transition-colors group-hover:border-gold/40">
                    <Mail className="h-5 w-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">E-Mail</p>
                    <p className="font-medium">{SITE.email}</p>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-md border border-border/60 bg-secondary/50">
                    <MapPin className="h-5 w-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Standort</p>
                    <p className="font-medium">{SITE.address.full}</p>
                  </div>
                </div>
              </div>
            </AnimatedItem>

            <AnimatedItem>
              <div className="mt-10 overflow-hidden rounded-lg border border-border/40">
                <iframe
                  title="Standort Dimitrios Seintidis in Hamburg"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=9.8483%2C53.5847%2C9.8683%2C53.5947&layer=mapnik&marker=53.5897%2C9.8583"
                  className="h-48 w-full grayscale invert md:h-56"
                  loading="lazy"
                />
              </div>
            </AnimatedItem>
          </div>

          <AnimatedItem>
            <div className="glass-panel rounded-lg p-6 md:p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center py-12 text-center"
                >
                  <CheckCircle2 className="h-12 w-12 text-gold" />
                  <h3 className="mt-4 font-display text-xl font-medium">
                    Vielen Dank!
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                    Ihre Anfrage wurde vorbereitet. Ihr E-Mail-Programm öffnet
                    sich — senden Sie die Nachricht ab, um uns zu erreichen.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-6"
                    onClick={() => setSubmitted(false)}
                  >
                    Neue Anfrage
                  </Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      required
                      placeholder="Ihr vollständiger Name"
                      autoComplete="name"
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="email">E-Mail *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="ihre@email.de"
                        autoComplete="email"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Telefon</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="Optional"
                        autoComplete="tel"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Nachricht *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      placeholder="Beschreiben Sie Ihr Projekt — Art der Arbeit, Größe, gewünschter Zeitraum..."
                    />
                  </div>

                  <p className="text-xs text-muted-foreground">
                    Mit dem Absenden stimmen Sie der Verarbeitung Ihrer Daten
                    gemäß unserer{" "}
                    <a
                      href="/datenschutz"
                      className="text-gold underline-offset-2 hover:underline"
                    >
                      Datenschutzerklärung
                    </a>{" "}
                    zu.
                  </p>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={loading}
                  >
                    {loading ? "Wird vorbereitet..." : "Anfrage senden"}
                    <Send className="ml-1 h-4 w-4" />
                  </Button>
                </form>
              )}
            </div>
          </AnimatedItem>
        </div>
      </div>
    </AnimatedSection>
  );
}
