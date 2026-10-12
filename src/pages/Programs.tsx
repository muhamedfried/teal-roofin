import { ArrowRight, Check, Droplets, House } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const roofServices = [
  'Free roof inspections',
  'Thorough roof evaluations and photo documentation',
  'Quality roofing materials',
  'Professional roof replacement',
  'Clear communication from start to finish',
  'Assistance understanding the roof insurance claim process when applicable',
];

const gutterServices = [
  'New gutter installations',
  'Existing gutter replacements',
  'Gutter solutions for roof replacement projects',
  'Downspout installation and replacement',
];

export default function Programs() {
  return (
    <div className="pt-16">
      <section className="bg-white py-20 md:py-24" id="programs-hero">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 sm:px-8 lg:grid-cols-2">
          <motion.div
            className="order-2 overflow-hidden rounded-3xl shadow-xl lg:order-1"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1635424824849-1b09bdcc55b1?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                alt="Recently installed residential roof"
                className="aspect-[4/3] h-full w-full object-cover"
              />
              <img
                src="/pics/image.png"
                alt=""
                aria-hidden="true"
                className="absolute bottom-2 right-2 h-28 w-28 object-contain drop-shadow-xl sm:bottom-4 sm:right-4 sm:h-36 sm:w-36"
              />
            </div>
          </motion.div>

          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="label-caps mb-4 block text-primary">Our Services</span>
            <h1 className="display-lg mb-6 text-charcoal">Protect Your Property. Power Your Future.</h1>
            <p className="body-lg mb-6 text-on-surface-variant">
              At Teal Roofing, we believe taking care of your property should be simple. That's why we offer quality residential roof replacements, dependable gutter systems, and solar solutions for both homes and businesses—all under one roof.
            </p>
            <p className="body-md mb-8 text-on-surface-variant">
              Locally based in Parkville, Missouri, we're proud to serve homeowners and businesses throughout the Greater Kansas City metro, on both sides of the state line.
            </p>
            <Link
              to="/report"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-4 font-bold text-on-primary shadow-md transition-colors hover:bg-primary-container"
            >
              Get My Free Roof Check <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="bg-surface-dim py-20 md:py-24" id="roof-replacements">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-8 lg:grid-cols-2">
          <div>
            <span className="label-caps mb-3 block text-primary">Residential Roofing</span>
            <h2 className="display-lg mb-4 text-charcoal">Roof Replacements</h2>
            <h3 className="headline-md mb-5 text-charcoal">A Better Roof. A Better Peace of Mind.</h3>
            <p className="body-md mb-5 text-on-surface-variant">
              Your roof is your home's first line of defense against the elements. Between Kansas City's hailstorms, high winds, heavy rain, and changing seasons, your roof takes a beating.
            </p>
            <p className="body-md mb-8 text-on-surface-variant">
              At Teal Roofing, we specialize in residential roof replacements designed to protect your home for years to come. Whether your roof has experienced storm damage or simply reached the end of its lifespan, we'll help you understand its condition and explore your replacement options.
            </p>

            <h4 className="mb-4 text-lg font-bold text-charcoal">What You Can Expect</h4>
            <ul className="mb-8 space-y-3">
              {roofServices.map((service) => (
                <li key={service} className="flex items-start gap-3 text-on-surface-variant">
                  <Check size={19} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                  <span>{service}</span>
                </li>
              ))}
            </ul>
            <div className="rounded-2xl border border-primary/15 bg-white p-6">
              <h4 className="mb-2 font-bold text-charcoal">Not Sure If Your Roof Needs Replacing?</h4>
              <p className="body-md mb-5 text-on-surface-variant">
                That's what we're here for. We'll inspect your roof, show you what we find, and give you an honest recommendation.
              </p>
              <Link
                to="/report"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-4 font-bold text-on-primary shadow-md transition-colors hover:bg-primary-container"
              >
                Get My Free Roof Check <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <motion.div
            className="relative min-h-[360px] overflow-hidden rounded-3xl shadow-xl"
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img
              src="https://images.unsplash.com/photo-1643509867448-57001e0c333d?q=80&w=1200&auto=format&fit=crop"
              alt="Residential roof shingles showing a home's protective roofing"
              loading="lazy"
              className="absolute inset-0 h-full min-h-[360px] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 z-10 max-w-[70%] rounded-xl bg-white/95 p-4 shadow-lg">
              <p className="font-bold text-charcoal">Honest inspections. Quality work.</p>
              <p className="mt-1 text-sm text-on-surface-variant">We show you what we find and explain your options.</p>
            </div>
            <img
              src="/pics/inespect-Photoroom.png"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute bottom-0 right-0 z-10 h-36 w-36 object-contain drop-shadow-lg sm:h-44 sm:w-44"
            />
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-24" id="gutters">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-8 lg:grid-cols-2">
          <motion.div
            className="order-2 relative flex min-h-[360px] flex-col items-center justify-center overflow-hidden rounded-3xl bg-surface-dim p-10 text-center lg:order-1"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative z-10 flex flex-col items-center pb-12">
              <Droplets size={64} strokeWidth={1.5} className="text-primary" aria-hidden="true" />
              <p className="mt-6 max-w-sm text-2xl font-bold text-charcoal">Keep water moving away from your home.</p>
              <p className="mt-3 max-w-sm text-on-surface-variant">Gutter and downspout solutions tailored to your home's needs.</p>
            </div>
            <img
              src="/pics/Free-Report-Photoroom.png"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute bottom-0 right-1 h-28 w-28 object-contain drop-shadow-lg sm:bottom-2 sm:right-3 sm:h-36 sm:w-36"
            />
          </motion.div>

          <div className="order-1 lg:order-2">
            <span className="label-caps mb-3 block text-primary">Home Protection</span>
            <h2 className="display-lg mb-4 text-charcoal">Gutter Installation &amp; Replacement</h2>
            <h3 className="headline-md mb-5 text-charcoal">Keep the Water Flowing. Keep Your Home Protected.</h3>
            <p className="body-md mb-5 text-on-surface-variant">
              Your gutters do more than catch rainwater. They help protect your home's siding, landscaping, and foundation by directing water safely away from your property.
            </p>
            <p className="body-md mb-8 text-on-surface-variant">
              When gutters are damaged, improperly installed, or worn out, water can end up where it doesn't belong. At Teal Roofing, we provide residential gutter installation and replacement to help keep your home protected.
            </p>
            <h4 className="mb-4 text-lg font-bold text-charcoal">Our Gutter Services Include</h4>
            <ul className="mb-8 space-y-3">
              {gutterServices.map((service) => (
                <li key={service} className="flex items-start gap-3 text-on-surface-variant">
                  <Check size={19} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                  <span>{service}</span>
                </li>
              ))}
            </ul>
            <p className="body-md mb-6 text-on-surface-variant">
              Whether you're getting a new roof or your gutters have seen better days, we'll help you find the right solution for your home.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-4 font-bold text-on-primary shadow-md transition-colors hover:bg-primary-container"
            >
              <Droplets size={19} /> Request a Free Gutter Estimate
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-primary px-6 py-16 text-center text-white sm:px-8">
        <div className="mx-auto max-w-3xl">
          <House size={36} className="mx-auto mb-4 text-white" aria-hidden="true" />
          <h2 className="headline-lg mb-4">Let's Protect Your Home</h2>
          <p className="body-lg mb-8 text-white/85">
            Get in touch with our local team for straightforward guidance on your roof or gutters.
          </p>
          <Link
            to="/report"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 font-bold text-primary transition-colors hover:bg-surface-dim"
          >
            Get My Free Roof Check <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
