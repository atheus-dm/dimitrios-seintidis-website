"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const COOKIE_CONSENT_KEY = "ds-cookie-consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, "accepted");
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, "declined");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6"
          role="dialog"
          aria-label="Cookie-Einstellungen"
        >
          <div className="container-narrow">
            <div className="glass-panel rounded-lg p-5 md:p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="max-w-xl">
                  <p className="text-sm font-medium">Cookie-Hinweis</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground md:text-sm">
                    Diese Website verwendet technisch notwendige Cookies. Weitere
                    Informationen finden Sie in unserer{" "}
                    <Link
                      href="/datenschutz"
                      className="text-gold underline-offset-2 hover:underline"
                    >
                      Datenschutzerklärung
                    </Link>
                    .
                  </p>
                </div>
                <div className="flex shrink-0 gap-3">
                  <Button variant="outline" size="sm" onClick={decline}>
                    Ablehnen
                  </Button>
                  <Button size="sm" onClick={accept}>
                    Akzeptieren
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
