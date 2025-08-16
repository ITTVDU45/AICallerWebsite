"use client";
import * as React from 'react';
import { Button, Card } from '@/lib/ui';

const plans = [
  { name: 'Starter', price: '0,09 € / Min.', features: ['100 Min./Monat', 'Standard-Stimme', 'Webhook'] },
  { name: 'Business', price: '0,07 € / Min.', features: ['2.500 Min./Monat', 'Pro-Stimmen', 'Priorisierte Leitungen'] },
  { name: 'Scale', price: '0,05 € / Min.', features: ['> 10.000 Min./Monat', 'Custom Voices', 'SLA & Support'] }
];

export default function Pricing() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">Pricing</h2>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {plans.map((p, i) => (
            <Card key={p.name} className={`p-6 ${i === 1 ? 'ring-1 ring-brand-500/40' : ''}`}>
              <h3 className="text-xl font-semibold">{p.name}</h3>
              <p className="mt-2 text-2xl font-bold text-brand-400">{p.price}</p>
              <ul className="mt-4 space-y-2 text-white/80">
                {p.features.map((f) => (
                  <li key={f}>• {f}</li>
                ))}
              </ul>
              <Button className="mt-6 w-full">Jetzt starten</Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}


