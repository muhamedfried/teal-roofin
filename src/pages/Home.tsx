import { useState, useEffect, useMemo } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Quote, ShieldCheck, Zap, Camera, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { MapContainer, GeoJSON } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import '../leaflet-overrides.css';

const highlightedStates = ['Kansas', 'Missouri'];
const coverageColors = {
  state: '#0E7C7B',
  stateOutline: '#0a5c5b',
  hover: '#C9A227',
  hoverOutline: '#a8871f',
};
const serviceAreas = [
  {
    name: 'Missouri',
    abbreviation: 'MO',
    cities: [
      'Kansas City', 'Independence', "Lee's Summit", 'Blue Springs', 'Raytown', 'Grandview',
      'Belton', 'Raymore', 'Liberty', 'Gladstone', 'North Kansas City', 'Parkville',
      'Riverside', 'Platte City', 'Kearney', 'Smithville', 'Grain Valley', 'Oak Grove', 'Peculiar',
    ],
  },
  {
    name: 'Kansas',
    abbreviation: 'KS',
    cities: [
      'Overland Park', 'Olathe', 'Lenexa', 'Shawnee', 'Leawood', 'Prairie Village',
      'Mission', 'Merriam', 'Kansas City, KS', 'Gardner', 'Spring Hill', 'Bonner Springs',
      'De Soto', 'Lansing', 'Basehor', 'Leavenworth', 'Tonganoxie',
    ],
  },
];
const roofPhotos = [
  {
    src: '/pics/img1.webp',
    alt: 'Close-up of asphalt shingles and flashing around a brick chimney',
  },
  {
    src: '/pics/img2.webp',
    alt: 'Completed shingle roof on a yellow two-story home',
  },
  {
    src: '/pics/img3.webp',
    alt: 'Roofing crew installing shingles on a home',
  },
  {
    src: '/pics/img4.webp',
    alt: 'Close-up of roof shingles and a roof ventilation turbine',
  },
  {
    src: '/pics/img5.webp',
    alt: 'Roofing crew working on a house roof',
  },
  {
    src: '/pics/img6.webp',
    alt: 'Aerial view of a completed gray shingle roof',
  },
  {
    src: '/pics/img7.webp',
    alt: 'Aerial view of a completed dark shingle roof',
  },
];

export default function Home() {
  const [showSticky, setShowSticky] = useState(false);
  const [geoData, setGeoData] = useState<any>(null);
  const [activeRoofPhoto, setActiveRoofPhoto] = useState(0);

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
              Give us a call to schedule your free inspection. We proudly serve homeowners throughout Kansas and Missouri.
            </p>
            <div className="flex flex-col items-center gap-3 sm:gap-4">
              <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-6">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    to="/report"
                    className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary font-bold px-5 py-3 sm:px-8 sm:py-4 rounded-xl shadow-2xl text-center transition-all hover:bg-primary-container text-base sm:text-lg"
                  >
                    Schedule My Free Roof Check
                    <img
                      src="/pics/image%20(2).png"
                      alt=""
                      aria-hidden="true"
                      className="h-10 w-10 shrink-0 object-contain sm:h-12 sm:w-12"
                    />
                  </Link>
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
              <p className="max-w-xl text-center text-sm font-medium text-white/90">
                20-minute roof inspection + photo report. No cost, no pressure.
              </p>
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
            <Link
              to="/report"
              className="flex items-center gap-3 bg-primary text-on-primary font-bold px-6 py-4 rounded-full shadow-2xl hover:scale-105 transition-transform active:scale-95 group"
            >
              <img
                src="/pics/teal_solo_-removebg-preview.png"
                alt=""
                aria-hidden="true"
                className="h-9 w-9 shrink-0 object-contain transition-transform group-hover:-rotate-6 group-hover:scale-110"
              />
              <span>Schedule My Free Roof Check</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mission Section */}
      <section className="bg-white py-20 md:py-24" id="mission">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-8 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="label-caps mb-4 block text-primary">OUR MISSION</span>
            <p className="body-lg leading-relaxed text-on-surface-variant">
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
            <div className="col-span-2 flex items-center justify-center gap-4 rounded-xl bg-primary p-6 text-white">
              <motion.div whileHover={{ scale: 1.12, rotate: -6 }} transition={{ duration: 0.2 }}>
                <Camera size={32} className="text-secondary-container" />
              </motion.div>
              <span className="headline-md">Honest Roof Reports with Photos</span>
              <img
                src="/pics/teal_solo_-removebg-preview.png"
                alt="Teal Roofing duck mascot giving a thumbs-up"
                loading="lazy"
                className="h-14 w-14 shrink-0 object-contain"
              />
            </div>
            <div className="col-span-2">
              <div className="relative overflow-hidden rounded-2xl shadow-lg">
                {roofPhotos.map((photo, index) => (
                  <img
                    key={photo.src}
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className={`h-56 w-full object-cover transition-opacity duration-500 sm:h-64 ${
                      index === activeRoofPhoto ? 'block opacity-100' : 'hidden opacity-0'
                    }`}
                  />
                ))}
                <button
                  type="button"
                  onClick={() => setActiveRoofPhoto((activeRoofPhoto - 1 + roofPhotos.length) % roofPhotos.length)}
                  aria-label="Show previous roof photo"
                  className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-charcoal shadow transition-colors hover:bg-white"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveRoofPhoto((activeRoofPhoto + 1) % roofPhotos.length)}
                  aria-label="Show next roof photo"
                  className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-charcoal shadow transition-colors hover:bg-white"
                >
                  <ChevronRight size={22} />
                </button>
                <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
                  {roofPhotos.map((photo, index) => (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() => setActiveRoofPhoto(index)}
                      aria-label={`Show roof photo ${index + 1}`}
                      aria-pressed={index === activeRoofPhoto}
                      className={`h-2.5 rounded-full transition-all ${
                        index === activeRoofPhoto ? 'w-7 bg-white' : 'w-2.5 bg-white/65 hover:bg-white'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <p className="mt-3 text-center text-xs font-medium text-on-surface-variant">
                Real roof details, repairs, and finished projects—clearly documented with photos.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Simplified Process */}
      <section className="bg-white py-20 md:py-24" id="process">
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
      <section className="bg-surface-dim py-20 md:py-24" id="proof">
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
                { name: 'Sarah J.', text: 'The team was professional, showed us pictures of everything they found, and explained our options without any pressure. It was refreshing to work with a company that genuinely puts homeowners first.' },
                { name: 'Michael D.', text: "After a big hailstorm, we weren't sure if our roof had damage. Aiden made the whole process easy to understand, answered all our questions, and kept us informed every step of the way." },
              ].map((review) => (
                <motion.div
                  key={review.name}
                  whileHover={{ scale: 1.02 }}
                  className="flex h-full flex-col rounded-xl border border-surface-variant bg-white p-8 shadow-sm"
                >
                  <Quote size={24} className="mb-4 text-primary" aria-hidden="true" />
                  <blockquote className="body-md flex-1 italic text-on-surface-variant">{review.text}</blockquote>
                  <footer className="mt-6 border-t border-surface-variant pt-4 font-bold text-charcoal">— {review.name}</footer>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Regional Coverage Map Section */}
      <section className="bg-white py-20 md:py-24" id="coverage">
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

            </MapContainer>
            
            {/* Subtle Glow */}
            <div className="absolute top-0 left-0 z-10 opacity-20 pointer-events-none">
              <div className="w-64 h-64 bg-primary/20 blur-[100px] rounded-full" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 text-left lg:grid-cols-2">
            {serviceAreas.map((state) => (
              <motion.div
                key={state.abbreviation}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-surface-variant bg-surface-dim p-6 shadow-sm sm:p-8"
              >
                <div className="mb-5 flex items-center gap-3 border-b border-surface-variant pb-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-sm font-extrabold text-white">
                    {state.abbreviation}
                  </span>
                  <h3 className="text-xl font-bold text-charcoal">{state.name}</h3>
                </div>
                <ul className="flex flex-wrap gap-2" aria-label={`${state.name} service cities`}>
                  {state.cities.map((city) => (
                    <li
                      key={city}
                      className="rounded-full border border-surface-variant bg-white px-3 py-1.5 text-sm font-medium text-on-surface-variant"
                    >
                      {city}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-background py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-8">
          <motion.div
            className="bg-white rounded-3xl p-10 shadow-xl border border-surface-variant flex flex-col items-center text-center"
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 100 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-charcoal mb-6">You Deserve a Free Roof Check!</h2>
            <p className="body-lg text-on-surface-variant mb-10 max-w-xl">
              Not sure what condition your roof is in? We're here to help! Proudly serving homeowners throughout the Kansas City metro on both sides of the state line.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-lg justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/report"
                  className="block max-w-xs bg-primary text-on-primary font-bold px-6 py-4 rounded-lg shadow-lg hover:bg-primary-container transition-colors text-sm leading-relaxed"
                >
                  Schedule My Free Roof Check
                </Link>
              </motion.div>
            </div>

          </motion.div>
        </div>
      </section>
    </div>
  );
}