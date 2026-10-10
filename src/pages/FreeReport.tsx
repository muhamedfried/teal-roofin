import { useState, useEffect } from 'react';
import { Phone, Check, Camera, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { useSearchParams } from 'react-router-dom';
 
export default function FreeReport() {
  const [searchParams] = useSearchParams();
  const [address, setAddress] = useState('');
 
  useEffect(() => {
    const zip = searchParams.get('zip');
    if (zip) {
      setAddress(zip);
    }
  }, [searchParams]);
 
  return (
    <div className="bg-surface-dim pt-32 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <section className="mx-auto mb-14 max-w-3xl text-center">
          <h1 className="display-lg text-charcoal mb-6">Book Your Free Roof Inspection</h1>
          <p className="body-lg text-on-surface-variant">Find out exactly what's going on with your roof. No cost, no pressure.</p>
        </section>
 
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 rounded-2xl border border-surface-variant bg-white p-6 shadow-sm sm:p-10">
            <h2 className="headline-lg mb-8 text-charcoal">Tell Us About Your Roof</h2>
            <form className="space-y-5">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <label className="space-y-2 text-sm font-semibold text-charcoal">
                  <span>Full Name</span>
                  <input
                    required
                    autoComplete="name"
                    name="name"
                    type="text"
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-surface-variant p-4 font-normal outline-none transition-all focus:ring-2 focus:ring-primary/20"
                  />
                </label>
                <label className="space-y-2 text-sm font-semibold text-charcoal">
                  <span>Phone Number</span>
                  <input
                    required
                    autoComplete="tel"
                    name="phone"
                    type="tel"
                    placeholder="Your phone number"
                    className="w-full rounded-xl border border-surface-variant p-4 font-normal outline-none transition-all focus:ring-2 focus:ring-primary/20"
                  />
                </label>
              </div>
              <label className="block space-y-2 text-sm font-semibold text-charcoal">
                <span>Email</span>
                <input
                  required
                  autoComplete="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-surface-variant p-4 font-normal outline-none transition-all focus:ring-2 focus:ring-primary/20"
                />
              </label>
              <label className="block space-y-2 text-sm font-semibold text-charcoal">
                <span>Property Address</span>
                <input
                  required
                  autoComplete="street-address"
                  name="address"
                  type="text"
                  placeholder="Street, city, state, ZIP"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full rounded-xl border border-surface-variant p-4 font-normal outline-none transition-all focus:ring-2 focus:ring-primary/20"
                />
              </label>
              <label className="block space-y-2 text-sm font-semibold text-charcoal">
                <span>What's going on?</span>
                <select
                  required
                  name="roofConcern"
                  defaultValue=""
                  className="w-full rounded-xl border border-surface-variant bg-white p-4 font-normal text-on-surface-variant outline-none transition-all focus:ring-2 focus:ring-primary/20 [&>option:not([disabled])]:text-charcoal"
                >
                  <option value="" disabled>Select a reason for your inspection</option>
                  <option>Storm / hail / wind damage</option>
                  <option>Leak</option>
                  <option>Roof is getting old</option>
                  <option>Buying or selling a home</option>
                  <option>Just want a check-up</option>
                </select>
              </label>
              <label className="block space-y-2 text-sm font-semibold text-charcoal">
                <span>Preferred day and time</span>
                <input
                  required
                  name="preferredTime"
                  type="datetime-local"
                  className="w-full rounded-xl border border-surface-variant p-4 font-normal outline-none transition-all focus:ring-2 focus:ring-primary/20"
                />
              </label>
              <label className="block space-y-2 text-sm font-semibold text-charcoal">
                <span>Anything else we should know? <span className="font-normal text-on-surface-variant">(optional)</span></span>
                <textarea
                  name="additionalDetails"
                  rows={4}
                  placeholder="Share any other details about your roof or inspection."
                  className="w-full resize-y rounded-xl border border-surface-variant p-4 font-normal outline-none transition-all focus:ring-2 focus:ring-primary/20"
                />
              </label>
              <button
                type="button"
                disabled
                className="w-full cursor-not-allowed rounded-xl bg-primary/60 py-5 text-center text-lg font-bold text-white"
              >
                Book My Free Inspection
              </button>
              <p className="text-center text-sm leading-relaxed text-on-surface-variant">
                Online booking is not connected yet. Please use the direct contact details to schedule your inspection.
              </p>
            </form>
          </div>
 
          <motion.aside 
            className="lg:col-span-5 space-y-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="rounded-2xl bg-primary p-8 text-white">
              <h2 className="headline-md mb-7">What to Expect</h2>
              <ol className="space-y-6">
                <li className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15"><Phone size={18} /></span>
                  <p className="body-md"><strong>We confirm your appointment</strong><br />After you schedule by phone, we’ll confirm by call or text within 24 hours.</p>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15"><Camera size={18} /></span>
                  <p className="body-md"><strong>We inspect and take photos</strong><br />Most inspections take about 45 minutes.</p>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15"><MessageCircle size={18} /></span>
                  <p className="body-md"><strong>We walk you through what we find</strong><br />You’ll see the photos and get a straight answer about what your roof needs, if anything.</p>
                </li>
              </ol>
            </div>
            <div className="rounded-2xl border border-surface-variant bg-white p-7">
              <h2 className="headline-md mb-3 text-charcoal">Prefer to call?</h2>
              <p className="body-md mb-5 text-on-surface-variant">Talk with our team to schedule your free inspection.</p>
              <a
                href="tel:+18165007797"
                className="inline-flex items-center gap-2 font-bold text-primary hover:text-primary-container"
              >
                <Phone size={18} />
                (816) 500-7797
              </a>
            </div>
          </motion.aside>
        </div>

        <section className="mt-16 grid gap-10 rounded-2xl border border-surface-variant bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-2">
          <div>
            <span className="label-caps mb-3 block text-primary">A BETTER ROOFING EXPERIENCE</span>
            <h2 className="headline-lg mb-6 text-charcoal">Why Homeowners Choose Teal Roofing</h2>
            <ul className="space-y-4">
              {[
                '100% free inspection',
                'Photo documentation of every issue',
                "Honest answers, even when you don't need a new roof",
                'Help with insurance claims',
                'Local to Kansas City',
              ].map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-on-surface-variant">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary-container text-primary">
                    <Check size={15} />
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="headline-lg mb-6 text-charcoal">Common Questions</h2>
            <div className="divide-y divide-surface-variant">
              {[
                {
                  question: 'Is the inspection really free?',
                  answer: "Yes. There's no cost and no obligation.",
                },
                {
                  question: 'Do I need to be home?',
                  answer: 'It helps so we can show you what we find, but we can work around your schedule.',
                },
                {
                  question: 'What if I have storm damage?',
                  answer: "We'll document it and help you through the insurance claim from start to finish.",
                },
              ].map((faq) => (
                <details key={faq.question} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-charcoal marker:hidden">
                    {faq.question}
                    <span className="text-xl text-primary transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="body-md pt-3 text-on-surface-variant">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
