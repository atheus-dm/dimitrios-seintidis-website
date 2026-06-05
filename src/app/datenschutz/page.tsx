import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description: `Datenschutzerklärung von ${SITE.name} — Informationen zur Verarbeitung personenbezogener Daten gemäß DSGVO.`,
  robots: { index: true, follow: true },
};

export default function DatenschutzPage() {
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

        <h1 className="heading-section">Datenschutzerklärung</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Informationen gemäß Art. 13 DSGVO
        </p>

        <div className="prose-legal mt-12 space-y-10 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="mb-3 font-display text-lg font-medium text-foreground">
              1. Verantwortlicher
            </h2>
            <p>
              Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO)
              ist:
              <br />
              <br />
              {SITE.name}
              <br />
              {SITE.address.street}
              <br />
              {SITE.address.zip} {SITE.address.city}
              <br />
              E-Mail:{" "}
              <a
                href={`mailto:${SITE.email}`}
                className="text-gold hover:underline"
              >
                {SITE.email}
              </a>
              <br />
              Telefon:{" "}
              <a
                href={`tel:${SITE.phone}`}
                className="text-gold hover:underline"
              >
                {SITE.phoneFormatted}
              </a>
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-medium text-foreground">
              2. Allgemeine Hinweise zur Datenverarbeitung
            </h2>
            <p>
              Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir
              behandeln Ihre personenbezogenen Daten vertraulich und
              entsprechend den gesetzlichen Datenschutzvorschriften sowie
              dieser Datenschutzerklärung.
            </p>
            <p className="mt-3">
              Personenbezogene Daten sind alle Daten, mit denen Sie persönlich
              identifiziert werden können. Diese Datenschutzerklärung erläutert,
              welche Daten wir erheben, wofür wir sie nutzen und wie wir sie
              schützen.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-medium text-foreground">
              3. Hosting und Server-Logfiles
            </h2>
            <p>
              Beim Besuch unserer Website werden automatisch Informationen
              allgemeiner Natur erfasst (sogenannte Server-Logfiles). Dies
              umfasst insbesondere:
            </p>
            <ul className="mt-3 list-inside list-disc space-y-1">
              <li>Browsertyp und Browserversion</li>
              <li>Verwendetes Betriebssystem</li>
              <li>Referrer URL</li>
              <li>Hostname des zugreifenden Rechners</li>
              <li>Uhrzeit der Serveranfrage</li>
              <li>IP-Adresse</li>
            </ul>
            <p className="mt-3">
              Diese Daten werden nicht mit anderen Datenquellen zusammengeführt.
              Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes
              Interesse an der technischen Bereitstellung und Sicherheit der
              Website).
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-medium text-foreground">
              4. Kontaktformular und E-Mail-Kontakt
            </h2>
            <p>
              Wenn Sie uns per Kontaktformular oder E-Mail kontaktieren, werden
              die von Ihnen übermittelten Daten (Name, E-Mail-Adresse,
              Telefonnummer, Nachrichteninhalt) zur Bearbeitung Ihrer Anfrage
              gespeichert und verarbeitet.
            </p>
            <p className="mt-3">
              Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Vertragsanbahnung)
              bzw. Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der
              Beantwortung von Anfragen). Die Daten werden gelöscht, sobald sie
              für die Erreichung des Zwecks ihrer Erhebung nicht mehr
              erforderlich sind.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-medium text-foreground">
              5. Cookies
            </h2>
            <p>
              Unsere Website verwendet technisch notwendige Cookies, um
              grundlegende Funktionen bereitzustellen (z. B. Speicherung Ihrer
              Cookie-Einstellungen im lokalen Speicher Ihres Browsers).
            </p>
            <p className="mt-3">
              Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Sie können Ihren
              Browser so einstellen, dass Sie über das Setzen von Cookies
              informiert werden und Cookies nur im Einzelfall erlauben.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-medium text-foreground">
              6. Eingebettete Karten (OpenStreetMap)
            </h2>
            <p>
              Auf unserer Kontaktseite ist eine Karte von OpenStreetMap
              eingebunden. Beim Aufruf der Karte kann Ihre IP-Adresse an die
              Server von OpenStreetMap übermittelt werden. Weitere Informationen
              finden Sie in der Datenschutzerklärung von OpenStreetMap:{" "}
              <a
                href="https://wiki.osmfoundation.org/wiki/Privacy_Policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:underline"
              >
                OpenStreetMap Privacy Policy
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-medium text-foreground">
              7. Externe Bilder (Unsplash)
            </h2>
            <p>
              Zur Darstellung von Projektbildern nutzen wir Bilder von Unsplash.
              Beim Laden dieser Bilder kann Ihre IP-Adresse an Unsplash
              übermittelt werden. Weitere Informationen:{" "}
              <a
                href="https://unsplash.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:underline"
              >
                Unsplash Privacy Policy
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-medium text-foreground">
              8. Ihre Rechte
            </h2>
            <p>Sie haben gegenüber uns folgende Rechte hinsichtlich der Sie betreffenden personenbezogenen Daten:</p>
            <ul className="mt-3 list-inside list-disc space-y-1">
              <li>Recht auf Auskunft (Art. 15 DSGVO)</li>
              <li>Recht auf Berichtigung (Art. 16 DSGVO)</li>
              <li>Recht auf Löschung (Art. 17 DSGVO)</li>
              <li>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
              <li>Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li>
              <li>Recht auf Widerspruch (Art. 21 DSGVO)</li>
              <li>Recht auf Beschwerde bei einer Aufsichtsbehörde (Art. 77 DSGVO)</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-medium text-foreground">
              9. Datensicherheit
            </h2>
            <p>
              Wir setzen technische und organisatorische Sicherheitsmaßnahmen
              ein, um Ihre Daten gegen zufällige oder vorsätzliche Manipulation,
              Verlust, Zerstörung oder den Zugriff unberechtigter Personen zu
              schützen. Unsere Sicherheitsmaßnahmen werden entsprechend der
              technologischen Entwicklung fortlaufend verbessert.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-medium text-foreground">
              10. Aktualität und Änderung dieser Datenschutzerklärung
            </h2>
            <p>
              Diese Datenschutzerklärung ist aktuell gültig und hat den Stand
              Juni 2026. Durch die Weiterentwicklung unserer Website oder aufgrund
              geänderter gesetzlicher bzw. behördlicher Vorgaben kann es
              notwendig werden, diese Datenschutzerklärung anzupassen.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
