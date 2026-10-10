import { useState, useEffect, useMemo } from 'react';
import { ArrowRight, CheckCircle2, Star, ShieldCheck, Zap, Leaf, Building2, MapPin, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { MapContainer, TileLayer, GeoJSON, CircleMarker, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import '../leaflet-overrides.css';

const highlightedStates = ['Kansas', 'Missouri'];
const coverageColors = {
  state: '#0E7C7B',
  stateOutline: '#0a5c5b',
  hover: '#C9A227',
  hoverOutline: '#a8871f',
};

export default function Home() {
  const [showSticky, setShowSticky] = useState(false);
  const [geoData, setGeoData] = useState<any>(null);

  useEffect(() => {
    fetch('https://raw.githubusercontent.com/PublicaMundi/MappingAPI/master/data/geojson/us-states.json')
      .then(res => res.json())
      .then(data => setGeoData(data));
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowSticky(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden bg-charcoal" id="hero">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-60"
          >
            <source src="/vidoe2.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-primary/20 to-charcoal/70" />
          <div className="absolute inset-0 bg-charcoal/40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-8 w-full flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl text-white flex flex-col items-center"
          >
            <img
              src="/logo.png"
              alt="Teal Roofing"
              className="mb-7 h-20 w-auto rounded-xl   shadow-lg sm:h-24"
            />
            <h1 className="mb-5 text-4xl font-bold leading-[1.1] tracking-tight md:text-6xl">
              Roof Looking Rough? <span className="text-primary drop-shadow-sm">Call the Duck.</span>
            </h1>
            <p className="mb-10 max-w-2xl text-base font-medium leading-relaxed text-surface-dim opacity-90 md:text-xl">
              Give us a call to schedule your free roof check! We're proud to serve homeowners throughout the entire Kansas City metro area, on both sides of the state line.
            </p>
            <div className="flex items-center justify-center gap-3 sm:gap-5">
              <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-6">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <a
                    href="tel:475-270-8861"
                    className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary font-bold px-5 py-3 sm:px-8 sm:py-4 rounded-xl shadow-2xl text-center transition-all hover:bg-primary-container text-base sm:text-lg"
                  >
                    Get My Free Roof Check
                    <img
                      src="/pics/image%20(2).png"
                      alt=""
                      aria-hidden="true"
                      className="h-10 w-10 shrink-0 object-contain sm:h-12 sm:w-12"
                    />
                  </a>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    to="/programs"
                    className="border-2 border-white/30 text-white font-bold px-5 py-4 sm:px-10 sm:py-5 rounded-xl hover:bg-white/10 transition-all backdrop-blur-md block text-center text-base sm:text-lg"
                  >
                    View Services
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sticky Floating CTA */}
      <AnimatePresence>
        {showSticky && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed bottom-8 right-8 z-50"
          >
            <a
              href="tel:475-270-8861"
              className="flex items-center gap-3 bg-primary text-on-primary font-bold px-6 py-4 rounded-full shadow-2xl hover:scale-105 transition-transform active:scale-95 group"
            >
              <img
                src="/pics/teal_solo_-removebg-preview.png"
                alt=""
                aria-hidden="true"
                className="h-9 w-9 shrink-0 object-contain transition-transform group-hover:-rotate-6 group-hover:scale-110"
              />
              <span>Book My Inspection</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mission Section */}
      <section className="py-16 bg-white" id="mission">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="label-caps text-primary mb-4 block">OUR MISSION</span>
            {/* <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-6">Lower Bills. Better Homes. For Everyone.</h2> */}
            <p className="body-lg text-on-surface-variant leading-relaxed">
             Teal Roofing exists to give Kansas City homeowners a roof they can trust and a process they don't have to worry about. We tell people the truth about their roof, explain their options plainly, and stand with them through every step, insurance claims included. Every job is done right the first time, and we treat every home like it's our own.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 gap-4"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-surface-dim p-8 rounded-xl flex flex-col items-center text-center border border-surface-variant"
            >
              <span className="text-4xl font-bold text-charcoal mb-2">15k+</span>
              <span className="label-caps text-primary">Tons CO2 Saved</span>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-surface-dim p-8 rounded-xl flex flex-col items-center text-center border border-surface-variant"
            >
              <span className="text-4xl font-bold text-charcoal mb-2">2.4k</span>
              <span className="label-caps text-primary">Homes Modernized</span>
            </motion.div> */}
            <div className="col-span-2 bg-primary p-6 rounded-xl flex items-center justify-center gap-4 text-white">
              <motion.div animate={{ rotate: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 3 }}>
                <Leaf size={32} className="text-secondary-container" />
              </motion.div>
              <span className="headline-md">Industry Leading Efficiency</span>
              <img
                src="/pics/teal_solo_-removebg-preview.png"
                alt="SF Construction duck mascot giving a thumbs-up"
                loading="lazy"
                className="h-14 w-14 shrink-0 object-contain"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Simplified Process */}
      <section className="py-20 bg-white" id="process">
        <div className="max-w-7xl mx-auto px-8">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="label-caps text-primary mb-2 block">A SIMPLE, FOUR-STEP PROCESS</span>
              <h2 className="text-3xl md:text-4xl font-bold text-charcoal">Getting Started Is Easy</h2>
            </motion.div>
            <p className="body-md max-w-sm text-on-surface-variant sm:text-right">
              From your first inspection to your new roof, we’ll guide you through every step.
            </p>
          </div>

          <motion.div
            className="grid grid-cols-1 gap-5 md:grid-cols-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {[
              { step: '01', title: 'Book Your Free Inspection', desc: "Schedule online or give us a call. We'll pick a time that works for you, usually within a few days.", image: '/pics/image.png', alt: 'Duck mascot giving a thumbs-up beside a home' },
              { step: '02', title: 'We Inspect Your Roof', desc: "We'll walk your roof, document any damage with photos, and explain exactly what we find, with no pressure and no guesswork.", image: '/pics/inespect-Photoroom.png', alt: 'Duck mascot inspecting a rooftop' },
              { step: '03', title: 'Get Your Plan', desc: "You'll get a clear recommendation and price. If storm damage is involved, we'll help you through your insurance claim from start to finish.", image: '/pics/Free-Report-Photoroom.png', alt: 'Duck mascot reviewing a home-efficiency checklist' },
              { step: '04', title: 'Enjoy Your New Roof', desc: "Our crew installs your roof quickly and cleans up after themselves. When we're done, you'll have a roof you don't have to think about again.", image: '/pics/image (3)-Photoroom.png', alt: 'Duck mascot celebrating a successful home upgrade' },
            ].map((item, idx) => (
              <motion.div
                key={item.step}
                className="group relative min-h-64 overflow-hidden rounded-2xl border border-surface-variant bg-surface-dim/60 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl sm:p-8"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2 -top-8 text-[9rem] font-black leading-none text-primary/[0.045] transition-transform duration-500 group-hover:scale-110"
                >
                  {item.step}
                </span>
                <div className="relative z-10 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-sm font-extrabold text-white shadow-md shadow-primary/20">
                    {item.step}
                  </span>
                  <span className="h-px flex-1 bg-surface-variant" />
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Step {idx + 1} of 4</span>
                </div>
                <div className="relative z-10 mt-6 max-w-[calc(100%-4rem)]">
                  <h3 className="mb-3 text-xl font-bold leading-tight text-charcoal sm:text-2xl">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-on-surface-variant">{item.desc}</p>
                </div>
                <div className="absolute bottom-4 right-4 flex h-20 w-20 items-center justify-center rounded-full border border-white bg-white/90 p-2 shadow-lg transition-transform duration-300 group-hover:rotate-3 group-hover:scale-110 sm:bottom-5 sm:right-5 sm:h-24 sm:w-24 sm:p-2.5">
                  <motion.img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-contain mix-blend-multiply"
                    whileHover={{ scale: 1.08, rotate: 3 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials and Social Proof */}
      <section className="py-16 bg-surface-dim" id="proof">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-6">Trusted by Hundreds of Homeowners</h2>
              <p className="body-md text-on-surface-variant mb-8">
                Licensed and insured in Kansas and Missouri. A+ rated for craftsmanship and customer transparency.
              </p>
              <div className="flex flex-wrap gap-6 items-center">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={32} className="text-primary" />
                  <span className="font-bold text-charcoal">BBB ACCREDITED</span>
                </div>
                <div className="h-10 w-px bg-surface-variant hidden sm:block" />
                <img
                  src="/pics/teal_solo_-removebg-preview.png"
                  alt="Teal Roofing duck mascot giving a thumbs-up"
                  loading="lazy"
                  className="h-12 w-12 object-contain"
                />
              </div>
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { name: 'Sarah J.', loc: 'New Haven CT', text: 'SF Construction handled everything. From the initial HVAC inspection to the final solar tile, the communication was flawless.' },
                { name: 'Michael D.', loc: 'San Jose CA', text: 'The $0 down program was actually true. I thought there was a catch, but the team walked me through every incentive.' },
              ].map((t) => (
                <motion.div
                  key={t.name}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white p-8 rounded-xl shadow-sm border border-surface-variant"
                >
                  <div className="flex text-tertiary mb-4 gap-1">
                    {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <p className="body-md italic mb-6 text-on-surface-variant">"{t.text}"</p>
                  <div className="font-bold text-charcoal">— {t.name}, {t.loc}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Regional Coverage Map Section */}
      <section className="bg-white py-16" id="coverage">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-4">Where We Serve</h2>
            <p className="body-md text-on-surface-variant max-w-2xl mx-auto">
              We proudly serve homeowners across Kansas and Missouri.
            </p>
          </motion.div>

          <div className="relative h-[500px] mb-12 z-10">
            <MapContainer 
              center={[37.8, -96]} 
              zoom={4.5} 
              scrollWheelZoom={false} 
              zoomControl={false} 
              style={{ width: '100%', height: '100%', background: 'transparent' }}
            >
              {geoData && (
                <GeoJSON 
                  data={geoData} 
                  style={(feature) => {
                    const isHighlighted = highlightedStates.includes(feature?.properties.name);
                    return {
                      fillColor: isHighlighted ? coverageColors.state : '#ffffff',
                      weight: isHighlighted ? 2 : 1,
                      opacity: 1,
                      color: isHighlighted ? coverageColors.stateOutline : '#e5d9c4',
                      fillOpacity: isHighlighted ? 0.9 : 1,
                    };
                  }}
                  onEachFeature={(feature, layer) => {
                    const isHighlighted = highlightedStates.includes(feature.properties.name);
                    
                    if (isHighlighted) {
                      layer.on({
                        mouseover: (e) => {
                          const l = e.target;
                          l.bringToFront();
                          l.setStyle({
                            fillColor: coverageColors.hover,
                            fillOpacity: 1,
                            weight: 3.5,
                            color: coverageColors.hoverOutline,
                          });
                        },
                        mouseout: (e) => {
                          const l = e.target;
                          l.setStyle({
                            fillColor: coverageColors.state,
                            fillOpacity: 0.9,
                            weight: 2,
                            color: coverageColors.stateOutline,
                          });
                        }
                      });
                    }
                  }}
                />
              )}

              {/* Pulsing Service Hubs */}
              {[
                { name: 'Kansas City Hub', pos: [39.1142, -94.6275] as L.LatLngExpression },
                { name: 'Missouri Hub', pos: [38.627, -90.1994] as L.LatLngExpression },
              ].map((hub) => (
                <CircleMarker 
                  key={hub.name}
                  center={hub.pos}
                  radius={8}
                  pathOptions={{
                    color: '#C9A227',
                    fillColor: '#C9A227',
                    fillOpacity: 1,
                    weight: 2,
                    className: 'pulsing-marker'
                  }}
                >
                  <Tooltip sticky className="custom-tooltip">{hub.name}</Tooltip>
                </CircleMarker>
              ))}
            </MapContainer>
            
            {/* Subtle Glow */}
            <div className="absolute top-0 left-0 z-10 opacity-20 pointer-events-none">
              <div className="w-64 h-64 bg-primary/20 blur-[100px] rounded-full" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
            {[
              { abbr: 'KS', name: 'Kansas' },
              { abbr: 'MO', name: 'Missouri' },
            ].map((state) => (
              <motion.div
                key={state.abbr}
                whileHover={{
                  y: -5,
                  backgroundColor: "rgba(201, 162, 39, 0.16)",
                  borderColor: coverageColors.hover,
                  boxShadow: "0 12px 24px rgba(168, 135, 31, 0.18)",
                }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                className="group bg-white p-6 rounded-2xl border border-surface-variant shadow-sm flex flex-col items-start text-left transition-colors"
              >
                <span className="text-[10px] font-black text-primary uppercase tracking-widest mb-1 transition-colors group-hover:text-charcoal">{state.abbr}</span>
                <span className="text-sm font-bold text-charcoal">{state.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-8">
          <motion.div
            className="bg-white rounded-3xl p-10 shadow-xl border border-surface-variant flex flex-col items-center text-center"
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 100 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-charcoal mb-6">You Deserve a Free Roof Check!?</h2>
            <p className="body-lg text-on-surface-variant mb-10 max-w-xl">
              Not sure what condition your roof is in? We're here to help! Proudly serving homeowners throughout the Kansas City metro on both sides of the state line.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-lg justify-center">
              <motion.a
                href="tel:475-270-8861"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-on-primary font-bold px-10 py-4 rounded-lg shadow-lg whitespace-nowrap hover:bg-primary-container transition-colors"
              >
                Book My Inspection
              </motion.a>
            </div>

          </motion.div>
        </div>
      </section>
    </div>
  );
}