import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
        404
      </p>
      <h1 className="mt-4 font-display text-3xl font-medium md:text-4xl">
        Seite nicht gefunden
      </h1>
      <p className="mt-4 max-w-md text-sm text-muted-foreground">
        Die angeforderte Seite existiert nicht oder wurde verschoben.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">Zur Startseite</Link>
      </Button>
    </section>
  );
}
