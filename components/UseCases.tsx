"use client";
import * as React from 'react';
import { Card } from '@/lib/ui';

const cases = [
  {
    t: 'Lead-Qualifizierung',
    d: 'Rufe neue Leads binnen Minuten an, stelle Quali-Fragen und route qualifiziert weiter.'
  },
  {
    t: 'Terminvereinbarung',
    d: 'Finde freie Slots in deinem Kalender und buche Termine automatisch.'
  },
  {
    t: 'Kundenservice',
    d: 'Beantworte Standardfragen rund um die Uhr und eskaliere bei Bedarf.'
  }
];

export default function UseCases() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">Use-Cases</h2>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {cases.map((c) => (
            <Card key={c.t} className="p-6">
              <h3 className="text-lg font-semibold">{c.t}</h3>
              <p className="mt-2 text-white/80">{c.d}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}


