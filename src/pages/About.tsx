import { ShieldCheck, Target, Rocket, Award, History, Users, Heart, Quote, Zap } from 'lucide-react';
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
              <motion.a
                href="tel:475-270-8861"
                whileHover={{ scale: 1.05, backgroundColor: "rgba(14, 124, 123, 0.08)" }}
                whileTap={{ scale: 0.95 }}
                className="inline-block rounded border border-primary px-8 py-4 font-bold text-primary"
              >
                Book My Inspection
              </motion.a>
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
              <h2 className="headline-lg text-charcoal mb-5">Founded by Aiden Price</h2>
              <div className="space-y-6 body-lg text-on-surface-variant">
                <p>
                  A Kansas City local, Aiden founded Teal Roofing to make getting a new roof simpler and more straightforward for homeowners across the area.
                </p>
                <p>
                  His approach is simple: give homeowners clear answers, fair pricing, and dependable follow-through from the first inspection to the final cleanup.
                </p>
                <div className="flex items-center gap-3 rounded-xl border border-surface-variant bg-surface-dim p-4">
                  <ShieldCheck className="shrink-0 text-primary" size={28} />
                  <p className="body-md font-semibold text-charcoal">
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
        <div className="mx-auto max-w-4xl px-8 text-center">
          <span className="label-caps mb-3 block text-primary">HOMEOWNER EXPERIENCES</span>
          <h2 id="reviews-heading" className="headline-lg mb-4 text-charcoal">What Homeowners Say</h2>
          <p className="body-md text-on-surface-variant">
            We’re looking forward to sharing feedback from our first Teal Roofing customers here.
          </p>
        </div>
      </section>

      <section className="py-24 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {[
            { icon: Zap, val: '1.2M+', label: 'KWh Generated' },
            { icon: Heart, val: '850t', label: 'Carbon Offset' },
            { icon: Users, val: '450+', label: 'Homes Reimagined' },
            { icon: Award, val: '4.9/5', label: 'Satisfaction' },
          ].map((stat, idx) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <stat.icon size={40} className="mx-auto mb-6 text-secondary-container" />
              <p className="text-4xl font-black mb-2">{stat.val}</p>
              <p className="label-caps text-white/70">{stat.label}</p>
            </motion.div>
          ))}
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
               <a href="tel:475-270-8861" className="flex items-center gap-2 text-primary font-bold transition-all group-hover:gap-3">
                  Book a Free Inspection <Rocket size={18} />
               </a>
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
           <a href="tel:475-270-8861" className="inline-block bg-primary text-on-primary font-bold px-12 py-5 rounded-2xl shadow-2xl hover:scale-105 active:scale-95 transition-all headline-md hover:bg-primary-container">
              Book My Inspection
           </a>
        </div>
      </section>
    </div>
  );
}
