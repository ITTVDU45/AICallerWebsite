"use client";
import * as React from 'react';

const faqs = [
  { q: 'Ist das DSGVO-konform?', a: 'Ja, Verarbeitung in EU-Regionen möglich. Logging/Retention konfigurierbar.' },
  { q: 'Welche Sprachen werden unterstützt?', a: 'Deutsch und Englisch zum Start, weitere auf Anfrage.' },
  { q: 'Wie funktioniert die Abrechnung?', a: 'Minutenbasiert, je nach Paket 0,05–0,09 € pro Minute.' },
];

export default function FAQ() {
  const [open, setOpen] = React.useState<number | null>(0);
  return (
    <section className="py-16">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">FAQ</h2>
        <div className="mt-8 divide-y divide-white/10">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button className="flex w-full items-center justify-between py-4 text-left" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}>
                  <span className="text-lg font-medium">{f.q}</span>
                  <span aria-hidden className="ml-4 text-white/60">{isOpen ? '-' : '+'}</span>
                </button>
                {isOpen && <p className="pb-4 text-white/80">{f.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}


