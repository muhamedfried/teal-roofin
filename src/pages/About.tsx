import { ShieldCheck, Target, Rocket, History, Quote, MapPin, House, Handshake } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="pt-16">
      <section className="bg-surface-dim pt-32 pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }}>
            <span className="label-caps text-primary mb-4 block uppercase tracking-widest">About Teal Roofing</span>
            <h1 className="display-lg text-charcoal mb-6">A Better Roofing Experience</h1>
            <p className="body-lg text-on-surface-variant max-w-xl mb-10">
              Teal Roofing is a Kansas City company built on a simple idea: getting a new roof shouldn't be stressful, confusing, or full of surprises.
            </p>
            <p className="body-lg text-on-surface-variant max-w-xl mb-10">
              Too many homeowners deal with pushy salespeople, vague quotes, and contractors who disappear once the check clears. We started Teal Roofing to do it differently, with straight answers, fair pricing, and real follow-through.
            </p>
            <div className="flex flex-wrap gap-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/programs"
                  className="inline-block rounded bg-primary px-8 py-4 font-bold text-on-primary shadow-lg transition-colors hover:bg-primary-container"
                >
                  View Services
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/report"
                  className="inline-block max-w-64 rounded border border-primary px-5 py-4 text-center text-sm font-bold leading-relaxed text-primary transition-colors hover:bg-primary/10"
                >
                  Schedule My Free Roof Check
                </Link>
              </motion.div>
            </div>
          </motion.div>
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1643509867448-57001e0c333d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Close-up of roof shingles"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 via-transparent to-transparent" />
              <img
                src="/pics/teal_solo_-removebg-preview.png"
                alt=""
                aria-hidden="true"
                className="absolute bottom-4 right-4 h-24 w-24 object-contain drop-shadow-lg sm:bottom-6 sm:right-6 sm:h-32 sm:w-32"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="label-caps text-primary mb-3 block">MEET THE FOUNDER</span>
              <h2 className="headline-lg text-charcoal mb-3">Meet Aiden Price</h2>
              <p className="mb-6 font-semibold italic text-primary">Local Roots. Real Experience. A Better Way to Roof.</p>
              <div className="space-y-5 body-md leading-relaxed text-on-surface-variant">
                <p>
                  Born out of a passion for helping homeowners, Teal Roofing was founded by Kansas City local Aiden Price with one simple mission: make roofing honest, straightforward, and stress-free.
                </p>
                <p>
                  With four years of experience in the roofing and solar industries, Aiden understands how overwhelming major home improvement projects can feel. From navigating storm damage to choosing the right materials, homeowners deserve clear answers and someone they can trust.
                </p>
                <p>
                  That's why he started Teal Roofing—a locally owned company built around honest inspections, quality workmanship, fair pricing, and treating every home like it's our own.
                </p>
                <p className="rounded-xl border border-primary/15 bg-surface-dim p-5 font-semibold text-charcoal">
                  <span className="text-primary">Our promise is simple:</span> We'll tell you what your roof actually needs, explain your options, and stand behind the work we do.
                </p>
                <div className="flex items-center gap-3 rounded-xl border border-surface-variant bg-white p-4">
                  <ShieldCheck className="shrink-0 text-primary" size={24} />
                  <p className="text-sm font-semibold text-charcoal">
                    Licensed and insured in Kansas and Missouri.
                  </p>
                </div>
              </div>
            </motion.div>
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
               <img src="/profile.jpeg" alt="Aiden Price, founder of Teal Roofing" className="rounded-3xl shadow-xl aspect-square object-cover" />
               <div className="mt-8">
                <h3 className="headline-md text-charcoal">Aiden Price</h3>
                <p className="text-primary font-bold">Founder · Kansas City local</p>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-surface-dim py-16" aria-labelledby="reviews-heading">
        <div className="mx-auto max-w-7xl px-8">
          <span className="label-caps mb-3 block text-primary">HOMEOWNER EXPERIENCES</span>
          <h2 id="reviews-heading" className="headline-lg mb-8 text-charcoal">What Homeowners Say</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              { name: 'Sarah J.', text: 'The team was professional, showed us pictures of everything they found, and explained our options without any pressure. It was refreshing to work with a company that genuinely puts homeowners first.' },
              { name: 'Michael D.', text: "After a big hailstorm, we weren't sure if our roof had damage. Aiden made the whole process easy to understand, answered all our questions, and kept us informed every step of the way." },
            ].map((review, idx) => (
              <motion.blockquote
                key={review.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.12 }}
                className="flex h-full flex-col rounded-2xl border border-surface-variant bg-white p-7 shadow-sm"
              >
                <Quote size={24} className="mb-4 text-primary" aria-hidden="true" />
                <p className="body-md flex-1 italic text-on-surface-variant">{review.text}</p>
                <footer className="mt-5 border-t border-surface-variant pt-4 font-bold text-charcoal">— {review.name}</footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-24" aria-label="What sets Teal Roofing apart">
        <div className="mx-auto max-w-7xl px-8">
          <div className="grid grid-cols-2 overflow-hidden rounded-2xl bg-primary text-center text-white lg:grid-cols-4">
          {[
            { title: 'Locally Owned', subtitle: 'Kansas City Proud', Icon: MapPin },
            { title: 'Honest Service', subtitle: 'No-Pressure Guidance', Icon: ShieldCheck },
            { title: 'Quality First', subtitle: 'Built to Last', Icon: House },
            { title: 'Here to Help', subtitle: 'From Start to Finish', Icon: Handshake },
          ].map(({ title, subtitle, Icon }, idx) => (
            <motion.div
              key={title}
              className="flex flex-col items-center px-4 py-8 sm:px-6 sm:py-10"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <Icon size={32} strokeWidth={2} className="mb-5 text-white" aria-hidden="true" />
              <h2 className="mb-3 text-lg font-bold sm:text-xl md:text-2xl">{title}</h2>
              <p className="text-sm tracking-wide text-white/80 sm:text-base">{subtitle}</p>
            </motion.div>
          ))}
          </div>
        </div>
      </section>

      {/* The Teal Roofing Standard */}
      <section className="py-32 bg-white" id="standard">
        <div className="max-w-7xl mx-auto px-8">
          <motion.h2 
            className="display-lg text-charcoal text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            The Teal Roofing Standard
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[650px]">
            <motion.div 
              className="md:col-span-8 bg-surface-dim p-10 rounded-3xl border border-surface-variant flex flex-col justify-between group hover:bg-white hover:shadow-xl transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
               <div>
                  <Target size={40} className="text-primary mb-6" />
                  <h3 className="headline-lg text-charcoal mb-4">Roofing Done Right</h3>
                  <p className="body-lg text-on-surface-variant max-w-xl">
                    From inspection through cleanup, we take care with the details that help make a roof you can feel good about.
                  </p>
               </div>
               <Link to="/report" className="flex items-center gap-2 text-primary font-bold transition-all group-hover:gap-3">
                  Book a Free Inspection <Rocket size={18} />
               </Link>
            </motion.div>
            
            <motion.div 
              className="md:col-span-4 bg-charcoal p-10 rounded-3xl text-white flex flex-col justify-center"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
               <ShieldCheck size={48} className="mb-6 text-secondary-container" />
               <h3 className="headline-md mb-4 text-white">Straight Answers</h3>
               <p className="body-md text-white/90">Clear explanations, fair pricing, and no pressure—so you can make the right decision for your home.</p>
            </motion.div>

            <motion.div 
              className="relative md:col-span-4 overflow-hidden bg-primary text-white p-10 rounded-3xl flex flex-col justify-center"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              whileHover={{ scale: 1.02 }}
            >
               <History size={48} className="mb-6 text-secondary-container" />
               <h3 className="headline-md mb-4 text-white">Local and Accountable</h3>
               <p className="body-md text-white/90 pr-10">Kansas City is home. We serve homeowners across Kansas and Missouri and stand behind the service we provide.</p>
               <img
                 src="/pics/teal_solo_-removebg-preview.png"
                 alt=""
                 aria-hidden="true"
                 loading="lazy"
                 className="absolute bottom-3 right-3 h-16 w-16 object-contain"
               />
            </motion.div>

            <motion.div 
              className="md:col-span-8 bg-white p-10 rounded-3xl border border-surface-variant shadow-sm flex items-center gap-10 overflow-hidden relative group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
               <div className="w-1/3 h-full rounded-2xl overflow-hidden shrink-0">
                  <motion.img 
                    src="/pics/inespect-Photoroom.png"
                    className="w-full h-full object-cover" 
                    alt="Teal Roofing duck mascot inspecting a roof"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.7 }}
                  />
               </div>
               <div>
                  <h3 className="headline-lg text-charcoal mb-4">Care for Every Detail</h3>
                  <p className="body-md text-on-surface-variant">We inspect carefully, explain what we find, and treat your home with respect throughout the project.</p>
               </div>
            </motion.div>
          </div>
        </div>
      </section>


      {/* CTA */}
      <section className="py-24 bg-white border-t border-surface-variant">
        <div className="max-w-7xl mx-auto px-8 text-center">
           <h2 className="display-lg text-charcoal mb-8 px-4">Ready to upgrade your home's legacy?</h2>
           <Link to="/report" className="inline-block max-w-sm bg-primary text-on-primary font-bold px-8 py-5 rounded-2xl shadow-2xl hover:scale-105 active:scale-95 transition-all text-base leading-relaxed hover:bg-primary-container">
              Schedule My Free Roof Check
           </Link>
        </div>
      </section>
    </div>
  );
}
