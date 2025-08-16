"use client";
import * as React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/lib/ui';
import { staggerChildren, riseIn } from '@/lib/animations';

const steps = [
  { n: 1, t: 'Nummer eingeben', d: 'Du gibst eine Telefonnummer ein oder importierst Leads.' },
  { n: 2, t: 'Dialog-Flow wählen', d: 'Wähle ein vordefiniertes Playbook oder erstelle eigene Prompts.' },
  { n: 3, t: 'KI ruft an', d: 'Natürliche Stimme, Live-NLU, Ziel: Termin/Qualifizierung.' },
  { n: 4, t: 'Ergebnis erhalten', d: 'Webhook/CRM-Update, Transkript, Qualitätsscore.' }
];

export default function HowItWorks() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">So funktioniert’s</h2>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerChildren(0.1)}
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-4"
        >
          {steps.map((s) => (
            <motion.div key={s.n} variants={riseIn}>
              <Card className="p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-500 text-black font-semibold">
                  {s.n}
                </div>
                <h3 className="mt-4 text-lg font-semibold">{s.t}</h3>
                <p className="mt-2 text-white/80">{s.d}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}


