import { FormEvent } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') ?? '');
    const phone = String(formData.get('phone') ?? '');
    const service = String(formData.get('service') ?? '');
    const body = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service needed: ${service}`,
    ].join('\n');
    const subject = encodeURIComponent(`Website inquiry from ${name}`);
    window.location.href = `mailto:aiden@teal-roofing.com?subject=${subject}&body=${encodeURIComponent(body)}`;
  };

  return (
    <main className="bg-surface-dim px-4 pb-20 pt-32 sm:px-8">
      <section className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-surface-variant bg-white shadow-sm">
        <div className="grid lg:grid-cols-2">
          <div className="p-7 sm:p-10 lg:p-12">
            <span className="label-caps mb-3 block text-primary">CONTACT TEAL ROOFING</span>
            <h1 className="headline-lg mb-4 text-charcoal">Get in Touch</h1>
            <p className="body-lg mb-9 text-on-surface-variant">We&apos;re ready to help with your next project.</p>

            <div className="space-y-10">
              <a href="tel:+18165007797" className="group flex items-start gap-4">
                <span className="rounded-xl bg-secondary-container p-3 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <Phone size={22} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-bold leading-6 text-charcoal">Call Us</span>
                  <span className="body-md mt-1 block leading-6 text-on-surface-variant">(816) 500-7797</span>
                </span>
              </a>
              <a href="mailto:aiden@teal-roofing.com" className="group flex items-start gap-4">
                <span className="rounded-xl bg-secondary-container p-3 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <Mail size={22} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-bold leading-6 text-charcoal">Email Us</span>
                  <span className="body-md mt-1 block leading-6 text-on-surface-variant">aiden@teal-roofing.com</span>
                </span>
              </a>
              <div className="flex items-start gap-4">
                <span className="rounded-xl bg-secondary-container p-3 text-primary">
                  <MapPin size={22} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-bold leading-6 text-charcoal">Based in Parkville, MO</span>
                  <span className="body-md mt-1 block leading-6 text-on-surface-variant">Serving Greater Kansas City across Kansas and Missouri.</span>
                </span>
              </div>
            </div>
          </div>

          <div className="bg-surface-dim p-7 sm:p-10 lg:p-12">
            <h2 className="headline-lg mb-7 text-charcoal">How Can We Help?</h2>
            <form className="space-y-5" onSubmit={handleSubmit}>
              <label className="block space-y-2 font-semibold text-charcoal">
                <span>Full Name</span>
                <input
                  required
                  autoComplete="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded-full border border-surface-variant bg-white px-5 py-4 font-normal outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                />
              </label>
              <label className="block space-y-2 font-semibold text-charcoal">
                <span>Phone Number</span>
                <input
                  required
                  autoComplete="tel"
                  name="phone"
                  type="tel"
                  placeholder="(816) 555-0123"
                  className="w-full rounded-full border border-surface-variant bg-white px-5 py-4 font-normal outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                />
              </label>
              <label className="block space-y-2 font-semibold text-charcoal">
                <span>Service Needed</span>
                <select
                  required
                  name="service"
                  defaultValue=""
                  className="w-full rounded-full border border-surface-variant bg-white px-5 py-4 font-normal text-on-surface-variant outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15 [&>option:not([disabled])]:text-charcoal"
                >
                  <option value="" disabled>Select a service</option>
                  <option>Roof Replacement</option>
                  <option>Gutters</option>
                  <option>Residential Solar</option>
                  <option>Commercial Solar</option>
                  <option>Free Roof Inspection</option>
                  <option>Other</option>
                </select>
              </label>
              <motion.button
                type="submit"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 font-bold text-white transition-colors hover:bg-primary-container"
              >
                Send My Message <Send size={18} aria-hidden="true" />
              </motion.button>
              <p className="text-center text-sm text-on-surface-variant">
                Submitting opens an email draft in your email app for you to send.
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
