import { CalendarCheck, Clock, Phone, Mail, MapPin, Navigation } from 'lucide-react';
import { footerCta } from '@/data/content';
import Reveal from './Reveal';
import BookingForm from './BookingForm';

export default function BookingSection() {
  return (
    <section id="book" className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="text-center mb-16">
            <span className="section-label">Book Your Visit</span>
            <h2 className="mt-6 font-serif text-4xl sm:text-5xl md:text-6xl font-light text-balance">
              Reserve Your Moment
              <br />
              <span className="gold-text font-medium italic">of Transformation</span>
            </h2>
            <p className="mt-6 max-w-2xl mx-auto text-lg font-sans font-light text-ivory/60 leading-relaxed">
              Book online anytime and choose a time that fits your schedule. Weekend slots fill
              quickly — secure yours before they’re gone.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <Reveal>
            <BookingForm />
          </Reveal>

          <Reveal delay={150}>
            <div id="visit" className="glass rounded-3xl p-8 sm:p-10 h-full">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light mb-8">
                <MapPin className="w-4 h-4 text-gold-400" />
                <span className="text-xs font-sans font-light tracking-[0.25em] uppercase text-gold-200">
                  Visit Us in Indiranagar
                </span>
              </div>

              <h3 className="font-serif text-3xl font-light mb-3">{footerCta.headline}</h3>
              <p className="font-sans font-light text-ivory/60 leading-relaxed mb-8">
                {footerCta.copy}
              </p>

              <div className="space-y-5 mb-8">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold-400/10 border border-gold-400/20 flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-gold-300" />
                  </div>
                  <div>
                    <p className="text-xs font-sans font-medium tracking-wide text-gold-200 uppercase mb-1">
                      Address
                    </p>
                    <p className="font-sans font-light text-ivory/70">{footerCta.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold-400/10 border border-gold-400/20 flex items-center justify-center">
                    <Clock className="w-4 h-4 text-gold-300" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-sans font-medium tracking-wide text-gold-200 uppercase mb-1">
                      Operating Hours
                    </p>
                    {footerCta.hours.map((h) => (
                      <div key={h.day} className="flex items-center justify-between gap-4">
                        <span className="font-sans font-light text-ivory/60 text-sm">{h.day}</span>
                        <span className="font-sans font-light text-ivory/80 text-sm">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold-400/10 border border-gold-400/20 flex items-center justify-center">
                    <Phone className="w-4 h-4 text-gold-300" />
                  </div>
                  <div>
                    <p className="text-xs font-sans font-medium tracking-wide text-gold-200 uppercase mb-1">
                      Phone
                    </p>
                    <a href={`tel:${footerCta.phone.replace(/\s/g, '')}`} className="font-sans font-light text-ivory/70 hover:text-gold-200 transition-colors">
                      {footerCta.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold-400/10 border border-gold-400/20 flex items-center justify-center">
                    <Mail className="w-4 h-4 text-gold-300" />
                  </div>
                  <div>
                    <p className="text-xs font-sans font-medium tracking-wide text-gold-200 uppercase mb-1">
                      Email
                    </p>
                    <a href={`mailto:${footerCta.email}`} className="font-sans font-light text-ivory/70 hover:text-gold-200 transition-colors">
                      {footerCta.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://maps.google.com/?q=Indiranagar+Bangalore"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold flex-1 group"
                >
                  <Navigation className="w-4 h-4" />
                  {footerCta.label}
                </a>
                <a href={`tel:${footerCta.phone.replace(/\s/g, '')}`} className="btn-outline flex-1">
                  <Phone className="w-4 h-4" />
                  Call Us
                </a>
              </div>

              <div className="mt-8 pt-8 border-t border-gold-400/10 flex items-center gap-3 text-ivory/40">
                <CalendarCheck className="w-4 h-4 text-gold-400/60" />
                <p className="text-xs font-sans font-light">
                  Walk-ins welcome based on availability. Booking ahead recommended for bridal and wellness services.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
