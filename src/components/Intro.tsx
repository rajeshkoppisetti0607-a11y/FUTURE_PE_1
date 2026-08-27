import { Award, Calendar, ShieldCheck, Quote } from 'lucide-react';
import { intro } from '@/data/content';
import Reveal from './Reveal';

const iconMap = { Award, Calendar, ShieldCheck };

export default function Intro() {
  return (
    <section id="about" className="relative py-32 px-6">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="text-center mb-16">
            <span className="section-label">Why Lumière</span>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <p className="text-xl sm:text-2xl font-serif font-light leading-relaxed text-ivory/80 text-balance text-center max-w-3xl mx-auto">
            {intro.body}
          </p>
        </Reveal>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
          {intro.badges.map((badge, i) => {
            const Icon = iconMap[badge.icon as keyof typeof iconMap];
            return (
              <Reveal key={badge.title} delay={i * 150}>
                <div className="group glass rounded-2xl p-8 text-center h-full transition-all duration-500 hover:border-gold-400/40 hover:-translate-y-1">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold-400/10 border border-gold-400/20 mb-5 group-hover:bg-gold-400/20 transition-all duration-500">
                    <Icon className="w-6 h-6 text-gold-300 group-hover:text-gold-200 transition-colors" />
                  </div>
                  <p className="font-sans font-medium tracking-wide text-ivory/90">{badge.title}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={200}>
          <div className="mt-20 max-w-3xl mx-auto">
            <div className="glass rounded-3xl p-10 sm:p-12 relative overflow-hidden">
              <Quote className="absolute top-6 left-6 w-12 h-12 text-gold-400/15" />
              <div className="relative">
                <p className="font-serif text-xl sm:text-2xl font-light italic leading-relaxed text-ivory/85 text-balance">
                  “{intro.testimonial.quote}”
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-300 to-gold-500 flex items-center justify-center font-serif text-ink-950 font-medium">
                    P
                  </div>
                  <div>
                    <p className="font-sans font-medium text-gold-200">{intro.testimonial.name}</p>
                    <p className="font-sans text-sm text-ivory/50 font-light">{intro.testimonial.location}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
