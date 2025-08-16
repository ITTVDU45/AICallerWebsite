"use client";
import * as React from 'react';
import { motion } from 'framer-motion';
import { Button, Card, Pill } from '@/lib/ui';
import { fadeIn, riseIn, staggerChildren } from '@/lib/animations';
import { phoneSchema, type PhonePayload } from '@/lib/validations';

export default function Hero() {
  const [phone, setPhone] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [message, setMessage] = React.useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    const parsed = phoneSchema.safeParse({ phone });
    if (!parsed.success) {
      setMessage(parsed.error.issues[0]?.message ?? 'Ungültige Eingabe');
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/callback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data satisfies PhonePayload)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? 'Fehler');
      setMessage('Wir rufen dich in Kürze an.');
      setPhone('');
    } catch (err: unknown) {
      setMessage((err as Error).message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_400px_at_60%_-10%,rgba(30,211,149,0.2),transparent_70%)]" />
      <div className="mx-auto max-w-6xl px-6 pt-24 pb-16 md:pt-32 md:pb-24">
        <motion.div initial="hidden" animate="visible" variants={staggerChildren(0.08)} className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <motion.h1 variants={riseIn} className="text-4xl font-bold tracking-tight md:text-6xl">
              KI-gestützte Telefonie, die Leads qualifiziert und Termine setzt
            </motion.h1>
            <motion.p variants={fadeIn} className="mt-4 max-w-prose text-white/80 md:text-lg">
              Skaliere deine Outbound- und Inbound-Calls mit natürlicher Sprache, DSGVO-konform und zuverlässig.
            </motion.p>
            <motion.div variants={fadeIn} className="mt-8">
              <Card className="p-4 md:p-6">
                <form onSubmit={onSubmit} className="flex flex-col gap-3 md:flex-row">
                  <input
                    type="tel"
                    inputMode="tel"
                    placeholder="z. B. +491711234567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    aria-label="Telefonnummer"
                    className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder-white/40 outline-none focus:ring-2 focus:ring-brand-500"
                    required
                  />
                  <Button type="submit" aria-label="Test-Rückruf starten" disabled={isSubmitting} className="md:min-w-52">
                    {isSubmitting ? 'Wird gesendet…' : 'Test-Rückruf starten'}
                  </Button>
                </form>
                {message && <p className="mt-3 text-sm text-white/80">{message}</p>}
                <div className="mt-4 flex flex-wrap gap-2">
                  <Pill>DSGVO-konform</Pill>
                  <Pill>Hohe Erfolgsquote</Pill>
                  <Pill>24/7</Pill>
                </div>
              </Card>
            </motion.div>
          </div>
          <motion.div variants={riseIn} className="relative">
            <div className="glass h-72 w-full rounded-2xl p-6 shadow-soft md:h-96">
              <div className="h-full w-full rounded-xl bg-gradient-to-br from-brand-500/20 via-transparent to-brand-500/10" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}


