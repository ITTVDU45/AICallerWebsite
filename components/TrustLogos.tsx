import * as React from 'react';

const logos = [
  { name: 'TechVision', width: 92 },
  { name: 'OpenAI', width: 72 },
  { name: 'Stripe', width: 72 },
  { name: 'Vercel', width: 72 },
  { name: 'Twilio', width: 72 }
];

export default function TrustLogos() {
  return (
    <section className="py-10 md:py-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-center justify-center gap-8 opacity-80">
          {logos.map((logo) => (
            <div
              key={logo.name}
              className="glass rounded-xl px-4 py-2 text-white/70 transition hover:text-white"
              style={{ width: logo.width + 40 }}
            >
              <span className="block text-center text-sm font-medium tracking-wide">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


