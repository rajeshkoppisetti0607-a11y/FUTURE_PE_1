import { useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { services } from '@/data/content';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function BookingForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const phone = String(formData.get('phone') || '').trim();
    const service = String(formData.get('service') || '').trim();
    const preferredDate = String(formData.get('preferredDate') || '').trim();
    const preferredTime = String(formData.get('preferredTime') || '').trim();
    const message = String(formData.get('message') || '').trim();

    if (!name || !email || !phone || !service) {
      setStatus('error');
      setErrorMsg('Please fill in your name, email, phone, and preferred service.');
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    try {
      const { error } = await supabase.from('booking_requests').insert({
        name,
        email,
        phone,
        service,
        preferred_date: preferredDate || null,
        preferred_time: preferredTime || null,
        message: message || null,
      });

      if (error) throw error;

      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
      setErrorMsg('Something went wrong sending your request. Please try again or call us directly.');
    }
  };

  if (status === 'success') {
    return (
      <div className="glass rounded-3xl p-10 sm:p-12 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold-400/10 border border-gold-400/30 mb-6">
          <CheckCircle2 className="w-8 h-8 text-gold-300" />
        </div>
        <h3 className="font-serif text-3xl font-light mb-4">Request Received</h3>
        <p className="font-sans font-light text-ivory/70 leading-relaxed max-w-md mx-auto mb-8">
          Thank you for choosing Lumière. Our team will contact you within 24 hours to confirm
          your appointment and discuss the details.
        </p>
        <button onClick={() => setStatus('idle')} className="btn-outline">
          Book Another Appointment
        </button>
      </div>
    );
  }

  return (
    <div className="glass rounded-3xl p-8 sm:p-10">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="name" className="block text-xs font-sans font-medium tracking-wide text-gold-200 mb-2 uppercase">
              Full Name *
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              className="w-full bg-ink-900/50 border border-gold-400/15 rounded-xl px-4 py-3 text-ivory placeholder-ivory/30 font-sans font-light text-sm focus:outline-none focus:border-gold-400/50 focus:bg-ink-900/70 transition-all"
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="phone" className="block text-xs font-sans font-medium tracking-wide text-gold-200 mb-2 uppercase">
              Phone *
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              className="w-full bg-ink-900/50 border border-gold-400/15 rounded-xl px-4 py-3 text-ivory placeholder-ivory/30 font-sans font-light text-sm focus:outline-none focus:border-gold-400/50 focus:bg-ink-900/70 transition-all"
              placeholder="+91 98765 43210"
            />
          </div>
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-sans font-medium tracking-wide text-gold-200 mb-2 uppercase">
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full bg-ink-900/50 border border-gold-400/15 rounded-xl px-4 py-3 text-ivory placeholder-ivory/30 font-sans font-light text-sm focus:outline-none focus:border-gold-400/50 focus:bg-ink-900/70 transition-all"
            placeholder="you@email.com"
          />
        </div>

        <div>
          <label htmlFor="service" className="block text-xs font-sans font-medium tracking-wide text-gold-200 mb-2 uppercase">
            Preferred Service *
          </label>
          <select
            id="service"
            name="service"
            required
            defaultValue=""
            className="w-full bg-ink-900/50 border border-gold-400/15 rounded-xl px-4 py-3 text-ivory font-sans font-light text-sm focus:outline-none focus:border-gold-400/50 focus:bg-ink-900/70 transition-all [&>option]:bg-ink-900"
          >
            <option value="" disabled>Select a service</option>
            {services.map((s) => (
              <option key={s.id} value={s.name}>
                {s.name}
              </option>
            ))}
            <option value="Consultation">Free Consultation</option>
            <option value="Other">Other / Not Sure Yet</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="preferredDate" className="block text-xs font-sans font-medium tracking-wide text-gold-200 mb-2 uppercase">
              Preferred Date
            </label>
            <input
              id="preferredDate"
              name="preferredDate"
              type="date"
              className="w-full bg-ink-900/50 border border-gold-400/15 rounded-xl px-4 py-3 text-ivory font-sans font-light text-sm focus:outline-none focus:border-gold-400/50 focus:bg-ink-900/70 transition-all [color-scheme:dark]"
            />
          </div>
          <div>
            <label htmlFor="preferredTime" className="block text-xs font-sans font-medium tracking-wide text-gold-200 mb-2 uppercase">
              Preferred Time
            </label>
            <select
              id="preferredTime"
              name="preferredTime"
              defaultValue=""
              className="w-full bg-ink-900/50 border border-gold-400/15 rounded-xl px-4 py-3 text-ivory font-sans font-light text-sm focus:outline-none focus:border-gold-400/50 focus:bg-ink-900/70 transition-all [&>option]:bg-ink-900"
            >
              <option value="" disabled>Select a time</option>
              <option value="Morning (10 AM – 12 PM)">Morning (10 AM – 12 PM)</option>
              <option value="Afternoon (12 PM – 4 PM)">Afternoon (12 PM – 4 PM)</option>
              <option value="Evening (4 PM – 8 PM)">Evening (4 PM – 8 PM)</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="message" className="block text-xs font-sans font-medium tracking-wide text-gold-200 mb-2 uppercase">
            Notes (Optional)
          </label>
          <textarea
            id="message"
            name="message"
            rows={3}
            className="w-full bg-ink-900/50 border border-gold-400/15 rounded-xl px-4 py-3 text-ivory placeholder-ivory/30 font-sans font-light text-sm focus:outline-none focus:border-gold-400/50 focus:bg-ink-900/70 transition-all resize-none"
            placeholder="Tell us about your preferences or any questions..."
          />
        </div>

        {status === 'error' && (
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-rose-500/10 border border-rose-500/20">
            <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />
            <p className="font-sans text-sm font-light text-rose-200">{errorMsg}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="btn-gold w-full group disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Sending Your Request...
            </>
          ) : (
            'Send Booking Request'
          )}
        </button>

        <p className="text-center text-xs font-sans font-light text-ivory/40">
          We’ll confirm your appointment within 24 hours. No payment required to request.
        </p>
      </form>
    </div>
  );
}
