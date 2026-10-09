import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Sun } from 'lucide-react';
import { motion } from 'motion/react';

export default function Navbar() {
  const location = useLocation();
  const [logoError, setLogoError] = useState(false);

  const scrollToTop = () => {
    window.scrollTo(0, 0);
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Programs', href: '/programs' },
    { name: 'About Us', href: '/about' },
    { name: 'Apply', href: '/apply' },
    { name: 'Book My Inspection', href: '/report' },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-white/95 border-b border-surface-variant shadow-sm backdrop-blur-md">
      <nav className="max-w-7xl mx-auto px-8 py-1.5 flex justify-between items-center" id="main-nav">
        <Link to="/" className="flex items-center gap-2 group transition-opacity" id="nav-logo" onClick={scrollToTop}>
          {!logoError ? (
            <img 
              src="/logo.png" 
              alt="Teal Roofing Logo" 
              className="h-16 md:h-17 w-auto bg-transparent" 
              onError={() => setLogoError(true)}
            />
          ) : (
            <div className="bg-tertiary/20 p-2 rounded-lg">
              <Sun className="text-tertiary" size={24} />
            </div>
          )}
        </Link>
        
        <div className="hidden md:flex items-center gap-8 font-semibold tracking-tight" id="nav-links">
          {navLinks.map((link) => (
            <motion.div key={link.name} whileHover={{ y: -2 }}>
              <Link
                to={link.href}
                onClick={scrollToTop}
                className={`transition-colors relative py-1 ${
                  location.pathname === link.href ? 'text-charcoal' : 'text-on-surface-variant hover:text-charcoal'
                }`}
              >
                {link.name}
                {location.pathname === link.href && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                  />
                )}
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a
            href="tel:475-270-8861"
            className="flex items-center gap-2 bg-primary text-on-primary px-5 py-2.5 rounded hover:bg-primary-container transition-all font-bold active:scale-95"
            id="nav-cta"
          >
            <Phone size={18} />
            <span className="hidden sm:inline">+1 (816) 500-7797</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
