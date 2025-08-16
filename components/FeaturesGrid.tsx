"use client";
import * as React from 'react';
import { Card } from '@/lib/ui';

const features = [
  { t: 'Natürliche Stimme', d: 'Realistische Text-to-Speech und Voice Activity Detection.' },
  { t: 'Live-NLU', d: 'Intent-Erkennung, Named Entity Recognition, Realtime-Routing.' },
  { t: 'CRM-Integrationen', d: 'Z. B. HubSpot, Pipedrive, Salesforce via Webhooks.' },
  { t: 'DSGVO', d: 'Hosting in EU-Regionen, Logging/Retention steuerbar.' },
  { t: 'Skalierbar', d: 'Parallele Outbound-Kampagnen mit Rate-Limits.' },
  { t: 'Analytics', d: 'Konversionsraten, A/B-Tests, Transkript-Suche.' }
];

export default function FeaturesGrid() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">Features</h2>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {features.map((f) => (
            <Card key={f.t} className="p-6">
              <h3 className="text-lg font-semibold">{f.t}</h3>
              <p className="mt-2 text-white/80">{f.d}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}


