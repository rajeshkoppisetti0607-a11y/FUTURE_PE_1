import { ArrowRight, Check } from 'lucide-react';
import { services } from '@/data/content';
import Reveal from './Reveal';

export default function Services() {
  return (
    <section id="services" className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="text-center mb-20">
            <span className="section-label">Our Services</span>
            <h2 className="mt-6 font-serif text-4xl sm:text-5xl md:text-6xl font-light text-balance">
              Crafted Experiences for
              <br />
              <span className="gold-text font-medium italic">Every Kind of Beauty</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <Reveal key={service.id} delay={(i % 2) * 150}>
              <article className="group glass rounded-3xl overflow-hidden h-full transition-all duration-500 hover:border-gold-400/40 hover:-translate-y-1.5">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
                  <div className="absolute bottom-4 left-6">
                    <span className="text-xs font-sans font-medium tracking-[0.2em] uppercase text-gold-300">
                      {service.tagline}
                    </span>
                  </div>
                </div>

                <div className="p-8">
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-ivory mb-3">
                    {service.name}
                  </h3>
                  <p className="font-sans font-light text-ivory/60 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <ul className="space-y-3 mb-6">
                    {service.included.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-gold-400/10 border border-gold-400/20 flex items-center justify-center">
                          <Check className="w-3 h-3 text-gold-300" />
                        </span>
                        <span className="font-sans text-sm font-light text-ivory/70 leading-relaxed">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="border-t border-gold-400/10 pt-5 mb-6">
                    <p className="font-sans text-sm font-light text-ivory/60 leading-relaxed">
                      <span className="text-gold-300 font-medium">The Lumière Advantage — </span>
                      {service.advantage}
                    </p>
                  </div>

                  <a
                    href="#book"
                    className="inline-flex items-center gap-2 font-sans text-sm font-medium tracking-wide text-gold-200 hover:text-gold-100 transition-colors group/btn"
                  >
                    {service.cta}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
