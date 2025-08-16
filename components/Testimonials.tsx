"use client";
import * as React from 'react';
import { Card } from '@/lib/ui';

const quotes = [
  { n: 'Mara, SDR Lead', q: 'Unsere Show-Up-Rate stieg um 22%. Die Stimme wirkt erstaunlich natürlich.' },
  { n: 'Jonas, Founder', q: 'Wir qualifizieren Leads jetzt automatisch – unser Team fokussiert sich auf Abschlüsse.' },
  { n: 'Lina, Ops', q: 'Setup in wenigen Stunden. Webhooks machen das CRM-Update super einfach.' }
];

export default function Testimonials() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">Was Kunden sagen</h2>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {quotes.map((q) => (
            <Card key={q.n} className="p-6">
              <p className="text-white/90">“{q.q}”</p>
              <p className="mt-4 text-sm text-white/60">{q.n}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}


