"use client";
import * as React from 'react';
import { Button, Card } from '@/lib/ui';

export default function CTA() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-5xl px-6">
        <Card className="flex flex-col items-center gap-4 p-8 text-center md:flex-row md:justify-between">
          <div>
            <h3 className="text-2xl font-semibold">Bereit für intelligente Telefonie?</h3>
            <p className="mt-2 text-white/80">Starte jetzt und skaliere deine Gespräche ohne Qualitätsverlust.</p>
          </div>
          <Button className="min-w-48">Kostenlos testen</Button>
        </Card>
      </div>
    </section>
  );
}


