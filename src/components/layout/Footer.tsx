import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { NAV_LINKS, SITE } from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/40 bg-card/30">
      <div className="section-padding pb-12 pt-16">
        <div className="container-wide">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <Link href="/" className="inline-block">
                <span className="font-display text-xl font-medium">
                  {SITE.name}
                </span>
                <p className="mt-1 text-sm text-muted-foreground">
                  {SITE.tagline} · Hamburg
                </p>
              </Link>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
                {SITE.description}
              </p>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-gold">
                Navigation
              </h3>
              <ul className="space-y-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-gold">
                Kontakt
              </h3>
              <ul className="space-y-4">
                <li>
                  <a
                    href={`tel:${SITE.phone}`}
                    className="flex items-start gap-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    {SITE.phoneFormatted}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="flex items-start gap-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    {SITE.email}
                  </a>
                </li>
                <li className="flex items-start gap-3 text-sm text-muted-foreground">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  {SITE.address.full}
                </li>
              </ul>
            </div>
          </div>

          <Separator className="my-10" />

          <div className="flex flex-col items-center justify-between gap-4 text-xs text-muted-foreground sm:flex-row">
            <p>
              © {currentYear} {SITE.name}. Alle Rechte vorbehalten.
            </p>
            <div className="flex gap-6">
              <Link
                href="/impressum"
                className="transition-colors hover:text-foreground"
              >
                Impressum
              </Link>
              <Link
                href="/datenschutz"
                className="transition-colors hover:text-foreground"
              >
                Datenschutz
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
