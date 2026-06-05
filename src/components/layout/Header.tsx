"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-border/40 bg-background/80 backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <div className="container-wide flex h-16 items-center justify-between px-5 md:h-20 md:px-8 lg:px-12">
        <Link href="/" className="group flex flex-col">
          <span className="font-display text-sm font-medium tracking-wide transition-colors group-hover:text-gold md:text-base">
            {SITE.name}
          </span>
          <span className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground md:text-xs">
            {SITE.tagline}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${SITE.phone}`}
            className="hidden items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-gold md:flex"
          >
            <Phone className="h-4 w-4" />
            <span>{SITE.phoneFormatted}</span>
          </a>
          <Button asChild variant="premium" size="sm" className="hidden sm:inline-flex">
            <a href="#kontakt">Anfrage stellen</a>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Menü öffnen</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:max-w-sm">
              <SheetTitle className="font-display text-lg">
                Navigation
              </SheetTitle>
              <nav className="mt-10 flex flex-col gap-6">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="font-display text-2xl text-foreground transition-colors hover:text-gold"
                  >
                    {link.label}
                  </motion.a>
                ))}
                <Separator className="my-2" />
                <a
                  href={`tel:${SITE.phone}`}
                  className="flex items-center gap-2 text-muted-foreground"
                >
                  <Phone className="h-4 w-4" />
                  {SITE.phoneFormatted}
                </a>
                <Button asChild variant="default" className="mt-4">
                  <a href="#kontakt" onClick={() => setOpen(false)}>
                    Anfrage stellen
                  </a>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function Separator({ className }: { className?: string }) {
  return <div className={cn("h-px w-full bg-border", className)} />;
}
