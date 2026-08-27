import { useEffect, useState } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { navLinks } from '@/data/content';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3' : 'py-6'
      }`}
    >
      <div
        className={`mx-auto max-w-7xl px-6 transition-all duration-500 ${
          scrolled ? 'glass rounded-full mx-4 sm:mx-6' : ''
        }`}
      >
        <nav className="flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2.5 group">
            <Sparkles className="w-5 h-5 text-gold-400 group-hover:text-gold-200 transition-colors" />
            <span className="font-serif text-2xl font-medium tracking-wide gold-text">Lumière</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-sans font-light tracking-wide text-ivory/70 hover:text-gold-200 transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold-400 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
            <a href="#book" className="btn-gold text-sm !px-6 !py-2.5">
              Book Now
            </a>
          </div>

          <button
            className="md:hidden text-gold-200 p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
      </div>

      {open && (
        <div className="md:hidden mx-4 mt-2 glass rounded-2xl p-6 animate-fade-in">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm font-sans font-light tracking-wide text-ivory/80 hover:text-gold-200 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#book"
              onClick={() => setOpen(false)}
              className="btn-gold text-sm !px-6 !py-2.5 mt-2 self-start"
            >
              Book Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
