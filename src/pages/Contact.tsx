import { Mail, MapPin, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <main className="bg-surface-dim px-4 pb-20 pt-32 sm:px-8">
      <section className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-surface-variant bg-white shadow-sm">
        <div className="p-7 sm:p-10 lg:p-12">
            <span className="label-caps mb-3 block text-primary">CONTACT TEAL ROOFING</span>
            <h1 className="headline-lg mb-4 text-charcoal">Get in Touch</h1>
            <p className="body-lg mb-9 text-on-surface-variant">We&apos;re ready to help with your next project. Send us a text and we&apos;ll be happy to help.</p>

            <div className="space-y-8">
              <a
                href="sms:+18165007797?body=Hi%20Teal%20Roofing%2C%20I%27d%20like%20to%20get%20started."
                className="group flex items-start gap-4"
              >
                <span className="rounded-xl bg-secondary-container p-3 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <MessageCircle size={22} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-bold leading-6 text-charcoal">Text Us</span>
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
                  <span className="block font-bold leading-6 text-charcoal">6706 NW Lawson Ln</span>
                  <span className="body-md mt-1 block leading-6 text-on-surface-variant">Parkville, MO 64152</span>
                  <span className="body-md mt-1 block leading-6 text-on-surface-variant">Serving Greater Kansas City across Kansas and Missouri.</span>
                </span>
              </div>
            </div>
        </div>
      </section>
    </main>
  );
}
