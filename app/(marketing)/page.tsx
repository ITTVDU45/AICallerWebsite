import Hero from '@/components/Hero';
import TrustLogos from '@/components/TrustLogos';
import FeatureSplit from '@/components/FeatureSplit';
import HowItWorks from '@/components/HowItWorks';
import FeaturesGrid from '@/components/FeaturesGrid';
import Pricing from '@/components/Pricing';
import FAQ from '@/components/FAQ';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import UseCases from '@/components/UseCases';
import Testimonials from '@/components/Testimonials';

export default function Page() {
  return (
    <>
      <Hero />
      <TrustLogos />
      <section className="relative overflow-hidden py-8">
        <div className="absolute inset-0 bg-[radial-gradient(900px_500px_at_12%_30%,rgba(30,211,149,0.08),transparent_65%),radial-gradient(900px_500px_at_88%_70%,rgba(30,211,149,0.06),transparent_70%)]" />
        <div className="relative mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">Was KI-Telefonie für Sie übernimmt</h2>
        </div>
        <div className="relative mt-2">
          <FeatureSplit
            title="Anrufannahme 24/7"
            body="Der KI-Caller nimmt eingehende Anrufe jederzeit freundlich an, erfasst Anliegen und Daten und priorisiert nach Ihren Regeln."
            imageSide="right"
          />
          <FeatureSplit
            title="Qualifizierung & Weiterleitung"
            body="Wichtige Anrufe routet der KI-Caller an Ihr Team – inklusive Kontext, damit nichts doppelt gefragt werden muss."
            imageSide="left"
          />
          <FeatureSplit
            title="Terminbuchung & Rückruforganisation"
            body="Buchung in Ihren Kalendern oder Erfassung als qualifizierter Rückruf – ganz nach Prozessvorgaben."
            imageSide="right"
          />
          <FeatureSplit
            title="FAQs & Routine"
            body="Standardfragen beantwortet der KI-Caller selbstständig – Ihr Team konzentriert sich aufs Wesentliche."
            imageSide="left"
          />
        </div>
      </section>
      <UseCases />
      <HowItWorks />
      <FeaturesGrid />
      <Testimonials />
      <Pricing />
      <CTA />
      <FAQ />
      <Footer />
    </>
  );
}


