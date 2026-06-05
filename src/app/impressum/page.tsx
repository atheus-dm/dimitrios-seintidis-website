import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Impressum",
  description: `Impressum und rechtliche Angaben von ${SITE.name} — Trockenbau und Türmontage in Hamburg.`,
  robots: { index: true, follow: true },
};

export default function ImpressumPage() {
  return (
    <article className="section-padding pt-32">
      <div className="container-narrow">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-gold"
        >
          <ArrowLeft className="h-4 w-4" />
          Zurück zur Startseite
        </Link>

        <h1 className="heading-section">Impressum</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Angaben gemäß § 5 TMG
        </p>

        <div className="prose-legal mt-12 space-y-10 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="mb-3 font-display text-lg font-medium text-foreground">
              Anbieter
            </h2>
            <p>
              {SITE.name}
              <br />
              {SITE.tagline}
              <br />
              {SITE.address.street}
              <br />
              {SITE.address.zip} {SITE.address.city}
              <br />
              {SITE.address.country}
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-medium text-foreground">
              Kontakt
            </h2>
            <p>
              Telefon:{" "}
              <a
                href={`tel:${SITE.phone}`}
                className="text-gold hover:underline"
              >
                {SITE.phoneFormatted}
              </a>
              <br />
              E-Mail:{" "}
              <a
                href={`mailto:${SITE.email}`}
                className="text-gold hover:underline"
              >
                {SITE.email}
              </a>
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-medium text-foreground">
              Umsatzsteuer-ID
            </h2>
            <p>
              Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz:
              <br />
              <span className="text-foreground/70">
                [USt-IdNr. auf Anfrage / wird ergänzt]
              </span>
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-medium text-foreground">
              Berufsbezeichnung und berufsrechtliche Regelungen
            </h2>
            <p>
              Berufsbezeichnung: Trockenbau- und Montagefachkraft
              <br />
              Zuständige Kammer: Handwerkskammer Hamburg
              <br />
              Verliehen in: Deutschland
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-medium text-foreground">
              EU-Streitschlichtung
            </h2>
            <p>
              Die Europäische Kommission stellt eine Plattform zur
              Online-Streitbeilegung (OS) bereit:{" "}
              <a
                href="https://ec.europa.eu/consumers/odr/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:underline"
              >
                https://ec.europa.eu/consumers/odr/
              </a>
              . Unsere E-Mail-Adresse finden Sie oben im Impressum.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-medium text-foreground">
              Verbraucherstreitbeilegung / Universalschlichtungsstelle
            </h2>
            <p>
              Wir sind nicht bereit oder verpflichtet, an
              Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
              teilzunehmen.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-medium text-foreground">
              Haftung für Inhalte
            </h2>
            <p>
              Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene
              Inhalte auf diesen Seiten nach den allgemeinen Gesetzen
              verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter
              jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde
              Informationen zu überwachen oder nach Umständen zu forschen, die
              auf eine rechtswidrige Tätigkeit hinweisen.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-medium text-foreground">
              Haftung für Links
            </h2>
            <p>
              Unser Angebot enthält Links zu externen Websites Dritter, auf
              deren Inhalte wir keinen Einfluss haben. Deshalb können wir für
              diese fremden Inhalte auch keine Gewähr übernehmen. Für die
              Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter
              oder Betreiber der Seiten verantwortlich.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-medium text-foreground">
              Urheberrecht
            </h2>
            <p>
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf
              diesen Seiten unterliegen dem deutschen Urheberrecht. Die
              Vervielfältigung, Bearbeitung, Verbreitung und jede Art der
              Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der
              schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
