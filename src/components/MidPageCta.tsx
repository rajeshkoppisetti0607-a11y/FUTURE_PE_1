import { ShieldCheck, Gift, ArrowRight } from 'lucide-react';
import { midPageCta } from '@/data/content';
import Reveal from './Reveal';

export default function MidPageCta() {
  return (
    <section className="relative py-24 px-6">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <div className="glass rounded-3xl p-10 sm:p-16 text-center relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-gold-400/5 blur-3xl animate-pulse-glow" />
            <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-rose-400/5 blur-3xl animate-pulse-glow" style={{ animationDelay: '2s' }} />

            <div className="relative">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light mb-8">
                <ShieldCheck className="w-4 h-4 text-gold-400" />
                <span className="text-xs font-sans font-light tracking-[0.25em] uppercase text-gold-200">
                  Certified · Trusted · Safe
                </span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-balance mb-6">
                {midPageCta.headline}
              </h2>
              <p className="max-w-2xl mx-auto text-lg font-sans font-light text-ivory/70 leading-relaxed mb-10">
                {midPageCta.copy}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a href="#book" className="btn-gold group">
                  <Gift className="w-4 h-4" />
                  {midPageCta.label}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a href="#services" className="btn-outline">
                  View All Services
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
