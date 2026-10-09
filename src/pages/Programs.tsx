import { CheckCircle2, TrendingUp, ShieldCheck, Zap, ArrowRight, FileText, Landmark } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Programs() {
  return (
    <div className="pt-16">
      {/* Programs Hero */}
      <section className="bg-white py-24" id="programs-hero">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="order-2 lg:order-1"
          >
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative">
              <img 
                src="https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?q=80&w=1937&auto=format&fit=crop" 
                alt="Solar Powered House" 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-6 left-6 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4 border border-surface-variant max-w-xs">
                <ShieldCheck className="text-primary" size={40} />
                <p className="text-sm font-bold text-charcoal">depends on the answer below — see flag.</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <span className="label-caps text-primary mb-4 block">Plans Built For Your Home</span>
            <h1 className="display-lg text-charcoal mb-6">Custom Programs, Made For You</h1>
            <p className="body-lg text-on-surface-variant mb-10">
               We build a plan that fits your home. We use every tax credit and rebate you can get. That's how we get your cost down to $0.
            </p>
            <div className="flex gap-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link to="/report" className="bg-primary text-on-primary font-bold px-8 py-4 rounded-lg shadow-md block hover:bg-primary-container transition-colors">
                  Start Solar Estimate
                </Link>
              </motion.div>
              <motion.button 
                whileHover={{ scale: 1.05, backgroundColor: "#2E3236", color: "white" }}
                whileTap={{ scale: 0.95 }}
                className="border border-charcoal text-charcoal font-bold px-8 py-4 rounded-lg transition-colors"
              >
                View All Rebates
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* California Focus Section */}
      <section className="bg-primary text-white py-24" id="ca-focus">
        <div className="max-w-7xl mx-auto px-8">
          <motion.div 
            className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="max-w-2xl">
              <span className="text-secondary-container label-caps mb-2 block">CALIFORNIA FOCUS</span>
              <h2 className="headline-lg mb-4">For California Homes HEADING: Free AC + Solar BODY</h2>
              <p className="text-white/80 body-lg">
          you use, not the panels. A company owns the system, so you take on no risk. Your bill goes down right away. And we put a new heater and AC in your home. On us. STAT BOX: $0 / To Start
              </p>
            </div>
            <motion.div 
              className="bg-white/10 p-8 rounded-2xl backdrop-blur-md border border-white/20 text-center"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-4xl font-black text-white mb-1">0%</div>
              <div className="label-caps text-white">UPFRONT COST</div>
            </motion.div>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Eligibility', items: ['You own and live in the home', 'Credit score of 600 or more', 'Power bill over $100 a month       '] },
              { title: "What's Included", items: ['Tier 1 Solar Panels', '25-Year Maintenance', 'Real-time Monitoring'] },
              { title: 'The Benefit', items: ['Guaranteed 20-30% Savings', 'No Debt/No Liens', 'Future-proof rates'] },
            ].map((box, idx) => (
              <motion.div 
                key={box.title} 
                className="p-8 rounded-2xl bg-white/5 border border-white/10 border-t-4 border-t-tertiary"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.08)" }}
              >
                <h3 className="headline-md mb-6">{box.title}</h3>
                <ul className="space-y-4">
                  {box.items.map(item => (
                    <li key={item} className="flex items-center gap-3 text-white/80 body-md">
                      <CheckCircle2 size={18} className="text-tertiary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Regional Solutions */}
      <section className="py-24 bg-background" id="regional">
        <div className="max-w-7xl mx-auto px-8">
          <motion.h2 
            className="headline-lg text-charcoal text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Regional Energy Solutions
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              className="bg-white rounded-2xl border border-surface-variant overflow-hidden shadow-sm flex flex-col"
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="h-48 overflow-hidden">
                <motion.img 
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  src="https://images.unsplash.com/photo-1620052581237-5d36667be337?q=80&w=2072&auto=format&fit=crop" 
                  alt="Roof Shingles" 
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="p-8 flex-grow">
                <span className="label-caps text-primary mb-2 block">BUNDLE PROGRAM</span>
                <h3 className="headline-md text-charcoal mb-4">Solar + Free Roof</h3>
                <p className="body-md text-on-surface-variant mb-6">Need a new roof before solar? Our federal tax credit strategy often covers the entire roof replacement cost bundle.</p>
                <div className="flex justify-between items-center mt-auto pt-6 border-t border-surface-variant">
                  <span className="font-bold text-charcoal">$0 Down</span>
                  <Link to="/report" className="text-primary font-bold flex items-center gap-1 hover:gap-2 transition-all">Details <ArrowRight size={16} /></Link>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="bg-white rounded-2xl border border-surface-variant overflow-hidden shadow-sm flex flex-col"
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="h-48 overflow-hidden">
                <motion.img 
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  src="https://images.unsplash.com/photo-1681042803902-f79c240d8f03?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                  alt="HVAC Unit" 
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="p-8 flex-grow">
                <span className="label-caps text-primary mb-2 block">CLIMATE COMFORT</span>
                <h3 className="headline-md text-charcoal mb-4">Solar + Free HVAC</h3>
                <p className="body-md text-on-surface-variant mb-6">Upgrade to high-efficiency heat pump systems. Leverage the Inflation Reduction Act to offset nearly all installation costs.</p>
                <div className="flex justify-between items-center mt-auto pt-6 border-t border-surface-variant">
                  <span className="font-bold text-charcoal">Incentive Rich</span>
                  <Link to="/report" className="text-primary font-bold flex items-center gap-1 hover:gap-2 transition-all">Details <ArrowRight size={16} /></Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>


      {/* Rebate Management Info */}
      <section className="py-24 bg-white" id="paperwork">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="headline-lg text-charcoal mb-6">"We handle the paperwork. You get the check."</h2>
            <p className="body-lg text-on-surface-variant mb-10">The biggest barrier to energy savings isn't technology—it's bureaucracy. We specialize in navigating state and federal rebate systems.</p>
            
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="bg-secondary-container p-3 rounded-lg h-fit"><FileText className="text-primary" /></div>
                <div>
                  <h4 className="font-bold text-charcoal">Application Management</h4>
                  <p className="body-md text-on-surface-variant">We fill out every form for you. All of it.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-secondary-container p-3 rounded-lg h-fit"><motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2 }}><Landmark className="text-primary" /></motion.div></div>
                <div>
                  <h4 className="font-bold text-charcoal">Direct Cash Back</h4>
                  <p className="body-md text-on-surface-variant">Some homeowners get a check back. “Request a report to see what your home qualifies for.”</p>
                </div>
              </div>
            </div>
          </div>


        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-surface-dim">
        <div className="max-w-7xl mx-auto px-8 text-center bg-white p-16 rounded-[2.5rem] shadow-xl">
           <h2 className="display-lg text-charcoal mb-6">See What You Qualify For</h2>
           <p className="body-lg text-on-surface-variant mb-10 max-w-2xl mx-auto">Program eligibility is determined by location, utility provider, and home type. Get a personalized report in minutes.</p>
           <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4 mb-4">
              <input type="text" placeholder="Enter Zip Code" className="flex-grow p-4 rounded-xl border border-surface-variant focus:outline-none focus:ring-2 focus:ring-primary/20" />
              <button className="bg-primary text-on-primary font-bold px-8 py-4 rounded-xl hover:scale-105 transition-transform active:scale-95">Check Eligibility</button>
           </form>
           <p className="label-caps text-on-surface-variant opacity-60">Safe, secure, and no impact on credit score.</p>
        </div>
      </section>
    </div>
  );
}
