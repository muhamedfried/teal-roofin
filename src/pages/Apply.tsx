import { ArrowRight, BriefcaseBusiness, HardHat, Phone, Sun } from 'lucide-react';
import { motion } from 'motion/react';

const opportunities = [
  {
    icon: BriefcaseBusiness,
    title: 'Roofing Sales Representatives',
    description: 'Help Kansas City homeowners understand their roofing needs, identify potential storm damage, and explore roof replacement options.',
  },
  {
    icon: Sun,
    title: 'Solar Sales Representatives',
    description: 'Help residential and commercial customers explore solar solutions and understand their potential long-term energy savings.',
  },
  {
    icon: HardHat,
    title: 'Roofing Crews & Installation Partners',
    description: 'We’re interested in connecting with experienced roofing professionals and installation teams who take pride in quality craftsmanship.',
  },
];

const benefits = [
  ['Local Opportunity', 'Work with a growing company based in Parkville, Missouri.'],
  ['Room to Grow', 'Be part of a business building its presence throughout Kansas City.'],
  ['Customer-First Approach', 'Represent a company focused on honest recommendations and dependable service.'],
  ['Supportive Team', 'Work alongside people who value accountability, communication, and results.'],
];

const applicationEmail = `mailto:aiden@teal-roofing.com?subject=${encodeURIComponent('Application to Join Teal Roofing')}&body=${encodeURIComponent('Tell us a little about yourself, your experience, and the type of opportunity you are interested in.')}`;

export default function Apply() {
  return (
    <main className="bg-surface-dim pt-28 pb-20">
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-4xl text-center"
        >
          <span className="label-caps mb-4 block text-primary">CAREERS AT TEAL ROOFING</span>
          <h1 className="display-lg mb-5 text-charcoal">Join the Teal Roofing Team!</h1>
          <p className="mb-8 text-lg font-semibold italic text-primary">
            Build Your Career. Make an Impact. Grow With Us.
          </p>
          <div className="space-y-4 text-left body-lg text-on-surface-variant sm:text-center">
            <p>At Teal Roofing, we&apos;re building something special right here in Kansas City.</p>
            <p>
              We&apos;re a locally owned roofing and solar company dedicated to honest service, quality workmanship, and helping homeowners protect what matters most.
            </p>
            <p>
              As we grow, we&apos;re looking to connect with motivated individuals who share our commitment to professionalism, integrity, and getting the job done right.
            </p>
          </div>
        </motion.div>
      </section>

      <section className="mx-auto mt-16 max-w-7xl px-5 sm:px-8" aria-labelledby="opportunities-heading">
        <h2 id="opportunities-heading" className="headline-lg mb-8 text-center text-charcoal">
          Opportunities With Teal Roofing
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {opportunities.map((opportunity, index) => {
            const Icon = opportunity.icon;

            return (
              <motion.article
                key={opportunity.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-surface-variant bg-white p-7 shadow-sm transition-shadow hover:shadow-lg"
              >
                <span className="mb-5 inline-flex rounded-xl bg-secondary-container p-3 text-primary">
                  <Icon size={26} aria-hidden="true" />
                </span>
                <h3 className="headline-md mb-3 text-charcoal">{opportunity.title}</h3>
                <p className="body-md text-on-surface-variant">{opportunity.description}</p>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-5xl px-5 sm:px-8" aria-labelledby="why-teal-heading">
        <div className="rounded-3xl bg-primary p-7 text-white sm:p-10">
          <h2 id="why-teal-heading" className="headline-lg mb-7">Why Teal Roofing?</h2>
          <ul className="grid gap-6 sm:grid-cols-2">
            {benefits.map(([title, description]) => (
              <li key={title} className="flex gap-3">
                <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-secondary-container" aria-hidden="true" />
                <p className="body-md text-white/90">
                  <strong className="text-white">{title}:</strong> {description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-5xl px-5 text-center sm:px-8" aria-labelledby="apply-heading">
        <div className="rounded-3xl border border-surface-variant bg-white p-8 shadow-sm sm:p-12">
          <h2 id="apply-heading" className="headline-lg mb-4 text-charcoal">Interested in Joining Us?</h2>
          <p className="body-lg mb-3 text-on-surface-variant">We&apos;d love to hear from you!</p>
          <p className="body-md mb-8 text-on-surface-variant">
            Tell us a little about yourself, your experience, and what type of opportunity you&apos;re interested in.
          </p>
          <div className="flex flex-col items-center justify-center gap-5 sm:flex-row">
            <motion.a
              href={applicationEmail}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-4 font-bold text-white shadow-md transition-colors hover:bg-primary-container"
            >
              Apply to Join Teal Roofing <ArrowRight size={18} />
            </motion.a>
            <a href="tel:+18165007797" className="inline-flex items-center gap-2 font-bold text-primary hover:text-primary-container">
              <Phone size={18} aria-hidden="true" />
              (816) 500-7797
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
