import { Mail, MapPin, Phone, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'motion/react';

export default function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="border-t border-surface-variant bg-surface-dim py-16" id="main-footer">
      <div className="mx-auto max-w-7xl px-8">
        <div className="mb-16 grid grid-cols-1 items-start gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 transition-opacity hover:opacity-90">
              {!logoError ? (
                <img
                  src="/logo.png"
                  alt="Teal Roofing"
                  className="h-12 w-auto"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <>
                  <Sun className="text-primary" size={24} />
                  <span className="text-xl font-bold text-charcoal">Teal Roofing</span>
                </>
              )}
            </Link>
            <h2 className="text-lg font-extrabold text-charcoal">Roof Looking Rough? Call the Duck!</h2>
            <p className="max-w-sm text-on-surface-variant body-md">
              Proudly serving Kansas City homeowners with honest roof inspections, quality repairs, and dependable roof replacements. Locally owned, built on trust, and committed to doing the job right.
            </p>
          </div>

          <nav aria-label="Company">
            <h2 className="mb-4 font-bold text-charcoal">Company</h2>
            <ul className="space-y-2 text-on-surface-variant body-md">
              <li><Link to="/about" className="transition-colors hover:text-primary">Our Mission</Link></li>
              <li><Link to="/about" className="transition-colors hover:text-primary">About Us</Link></li>
              <li><Link to="/programs" className="transition-colors hover:text-primary">Roofing Services</Link></li>
              <li><Link to="/apply" className="transition-colors hover:text-primary">Apply to Join the Team</Link></li>
              <li><Link to="/contact" className="transition-colors hover:text-primary">Contact Us</Link></li>
            </ul>
          </nav>

          <div>
            <h2 className="mb-4 font-bold text-charcoal">Contact</h2>
            <ul className="space-y-3 text-on-surface-variant body-md">
              <li>
                <a href="tel:+18165007797" className="inline-flex items-center gap-2 font-semibold text-charcoal transition-colors hover:text-primary">
                  <Phone size={17} aria-hidden="true" />
                  (816) 500-7797
                </a>
              </li>
              <li>
                <a href="mailto:aiden@teal-roofing.com" className="inline-flex items-center gap-2 transition-colors hover:text-primary">
                  <Mail size={17} aria-hidden="true" />
                  aiden@teal-roofing.com
                </a>
              </li>
              <li className="inline-flex items-start gap-2">
                <MapPin size={17} className="mt-1 shrink-0" aria-hidden="true" />
                6706 NW Lawson Ln, Parkville, MO 64152
              </li>
              <li className="pt-1 text-sm">
                Serving the Greater Kansas City Metro, including Kansas &amp; Missouri.
              </li>
            </ul>
          </div>

          <nav aria-label="Legal">
            <h2 className="mb-4 font-bold text-charcoal">Legal</h2>
            <ul className="space-y-2 text-on-surface-variant body-md">
              <li><Link to="/privacy-policy" className="transition-colors hover:text-primary">Privacy Policy</Link></li>
              <li><Link to="/terms-of-service" className="transition-colors hover:text-primary">Terms of Service</Link></li>
            </ul>
          </nav>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-surface-variant pt-8 text-center text-xs text-on-surface-variant md:flex-row md:text-left">
          <p>© {new Date().getFullYear()} Teal Roofing. All rights reserved.</p>
          <motion.img
            src="/pics/teal_solo_-removebg-preview.png"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="h-12 w-12 object-contain"
            whileHover={{ y: -3, rotate: 4 }}
            transition={{ duration: 0.2 }}
          />
        </div>
      </div>
    </footer>
  );
}
