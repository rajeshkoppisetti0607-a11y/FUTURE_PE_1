import { Instagram, Facebook, Sparkles } from 'lucide-react';
import { footerCta, navLinks } from '@/data/content';

export default function Footer() {
  return (
    <footer className="relative border-t border-gold-400/10 px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
          <div className="text-center md:text-left">
            <a href="#home" className="inline-flex items-center gap-2.5 group">
              <Sparkles className="w-5 h-5 text-gold-400" />
              <span className="font-serif text-2xl font-medium tracking-wide gold-text">Lumière</span>
            </a>
            <p className="mt-3 max-w-xs text-sm font-sans font-light text-ivory/45 leading-relaxed">
              Premium beauty, skin, bridal, and wellness experiences in Indiranagar, Bangalore.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-sans font-light text-ivory/55 hover:text-gold-200 transition-colors">
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-full glass-light flex items-center justify-center text-ivory/60 hover:text-gold-200 hover:border-gold-400/40 transition-all">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" aria-label="Facebook" className="w-10 h-10 rounded-full glass-light flex items-center justify-center text-ivory/60 hover:text-gold-200 hover:border-gold-400/40 transition-all">
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-gold-400/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-sans font-light text-ivory/30">
          <p>© 2024 Lumière Beauty Studio. All rights reserved.</p>
          <p>{footerCta.address}</p>
        </div>
      </div>
    </footer>
  );
}
