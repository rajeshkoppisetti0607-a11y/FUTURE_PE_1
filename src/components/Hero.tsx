import { ArrowRight, Star } from 'lucide-react';
import { hero } from '@/data/content';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-6 pt-24">
      <div className="mx-auto max-w-5xl text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light mb-8 animate-fade-in">
          <Star className="w-3.5 h-3.5 text-gold-400 fill-gold-400" />
          <span className="text-xs font-sans font-light tracking-[0.25em] uppercase text-gold-200">
            Indiranagar · Bangalore
          </span>
        </div>

        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light leading-[1.05] text-balance animate-fade-up">
          Your Transformation Begins
          <br />
          with <span className="gold-text font-medium italic">Mastered Expertise</span>
        </h1>

        <p
          className="mt-8 max-w-2xl mx-auto text-lg sm:text-xl font-sans font-light text-ivory/70 leading-relaxed animate-fade-up"
          style={{ animationDelay: '200ms' }}
        >
          {hero.subHeadline}
        </p>

        <div
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up"
          style={{ animationDelay: '400ms' }}
        >
          <a href="#book" className="btn-gold group">
            {hero.primaryCta.label}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a href="#services" className="btn-outline group">
            Explore Our Services
          </a>
        </div>

        <div
          className="mt-20 flex items-center justify-center gap-8 text-ivory/40 animate-fade-in"
          style={{ animationDelay: '800ms' }}
        >
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse-glow" />
            <span className="text-xs font-sans tracking-widest uppercase">Premium Care</span>
          </div>
          <div className="w-px h-4 bg-gold-400/20" />
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse-glow" style={{ animationDelay: '1s' }} />
            <span className="text-xs font-sans tracking-widest uppercase">Certified Team</span>
          </div>
          <div className="w-px h-4 bg-gold-400/20" />
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse-glow" style={{ animationDelay: '2s' }} />
            <span className="text-xs font-sans tracking-widest uppercase">Trusted Since 2014</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 rounded-full border border-gold-400/30 flex items-start justify-center p-1.5">
          <div className="w-1 h-2 rounded-full bg-gold-400/60" />
        </div>
      </div>
    </section>
  );
}
