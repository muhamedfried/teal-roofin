import { useState, FormEvent, useEffect } from 'react';
import { Phone, Mail, MessageSquare, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useSearchParams } from 'react-router-dom';
 
export default function FreeReport() {
  const [searchParams] = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [address, setAddress] = useState('');
 
  useEffect(() => {
    const zip = searchParams.get('zip');
    if (zip) {
      setAddress(zip);
    }
  }, [searchParams]);
 
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };
 
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-8">
        <section className="mb-20 text-center max-w-3xl mx-auto">
          <h1 className="display-lg text-charcoal mb-6">Your High-Performance Energy Report</h1>
          <p className="body-lg text-on-surface-variant">Secure your legacy with a comprehensive analysis of your home's energy efficiency and solar potential.</p>
        </section>
 
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 bg-white p-10 rounded-2xl shadow-sm border border-surface-variant min-h-[500px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <h2 className="headline-lg text-charcoal mb-8">Book My Inspection</h2>
                  <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <motion.input 
                        whileFocus={{ scale: 1.01 }}
                        required type="text" placeholder="Full Name" className="w-full p-4 border border-surface-variant rounded-xl focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
                      />
                      <motion.input 
                        whileFocus={{ scale: 1.01 }}
                        required type="email" placeholder="Email Address" className="w-full p-4 border border-surface-variant rounded-xl focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
                      />
                    </div>
                    <motion.input 
                      whileFocus={{ scale: 1.01 }}
                      required 
                      type="text" 
                      placeholder="Property Address" 
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full p-4 border border-surface-variant rounded-xl focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <motion.input 
                        whileFocus={{ scale: 1.01 }}
                        required type="tel" placeholder="Phone Number" className="w-full p-4 border border-surface-variant rounded-xl focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
                      />
                      <motion.select 
                        whileFocus={{ scale: 1.01 }}
                        required defaultValue=""
                        className="w-full p-4 border border-surface-variant rounded-xl bg-white focus:ring-2 focus:ring-primary/20 outline-none transition-all text-on-surface-variant [&>option:not([disabled])]:text-charcoal">
                        <option value="" disabled hidden>What's your biggest need?</option>
                        <option value="lower-bill">Lower My Electric Bill</option>
                        <option value="roof-solar">New Roof With Solar</option>
                        <option value="hvac-solar">HVAC Upgrade With Solar</option>
                        <option value="business-solar">Solar for My Business</option>
                      </motion.select>
                    </div>
                    <button 
                      disabled={isSubmitting}
                      type="submit"
                      className="w-full bg-primary text-on-primary font-bold py-5 rounded-xl headline-md flex justify-center items-center gap-2 hover:bg-primary-container transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? 'Processing...' : (
                        <>Start Solar Estimate <ArrowRight size={20} /></>
                      )}
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={40} />
                  </div>
                  <h2 className="headline-lg text-charcoal mb-4">Request Received</h2>
                  <p className="body-lg text-on-surface-variant max-w-md mx-auto mb-8">
                    Your preliminary data has been sent to our engineering team. Aiden or a lead specialist will contact you within 24 hours to schedule your deep-dive assessment.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="text-primary font-bold hover:underline"
                  >
                    Submit another property
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
 
          <motion.div 
            className="lg:col-span-5 space-y-8"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="bg-primary text-white p-8 rounded-2xl">
              <h3 className="headline-md mb-8">Direct Channels</h3>
              <div className="space-y-6">
                <motion.div className="flex items-center gap-4" whileHover={{ x: 5 }}>
                  <div className="p-3 bg-white/10 rounded-full"><Phone size={20} /></div>
                  <div><p className="label-caps opacity-60">Call In</p><p className="font-bold">(816) 500-7797</p></div>
                </motion.div>
                <motion.div className="flex items-center gap-4" whileHover={{ x: 5 }}>
                  <div className="p-3 bg-white/10 rounded-full"><MessageSquare size={20} /></div>
                  <div><p className="label-caps opacity-60">Text Direct</p><p className="font-bold">Text In</p></div>
                </motion.div>
              </div>
            </div>
            <motion.div 
              className="bg-white border border-surface-variant p-8 rounded-2xl flex gap-4"
              whileHover={{ scale: 1.02 }}
            >
              <ShieldCheck className="text-primary" size={32} />
              <div>
                <h4 className="font-bold text-charcoal">Certified Legacy</h4>
                <p className="body-md text-on-surface-variant">Every report is reviewed by a structural engineer before delivery.</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
