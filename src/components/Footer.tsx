import { Facebook, Instagram, Linkedin, Mail, Twitter, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'motion/react';

export default function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="bg-surface-dim border-t border-surface-variant py-16" id="main-footer">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 items-start md:grid-cols-3 gap-12 mb-16">
          <div className="md:col-span-1 space-y-6">
            <motion.div whileHover={{ scale: 1.02 }} className="inline-block">
              <Link to="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
                {!logoError ? (
                  <img 
                    src="/logo.png" 
                    alt="Teal Roofing Logo" 
                    className="h-12 w-auto bg-transparent" 
                    onError={() => setLogoError(true)}
                  />
                ) : (
                  <>
                    <Sun className="text-tertiary" size={20} />
                    <h3 className="text-xl font-bold text-charcoal">Teal Roofing</h3>
                  </>
                )}
              </Link>
            </motion.div>
            <p className="text-on-surface-variant body-md max-w-xs">
              We help homes run on clean power and use less energy. Built to last.
            </p>
            <div className="flex gap-4 text-on-surface-variant">
              <motion.div whileHover={{ scale: 1.2, color: "var(--color-primary)" }} transition={{ duration: 0.2 }}>
                <Facebook className="cursor-pointer transition-colors" size={20} />
              </motion.div>
              <motion.div whileHover={{ scale: 1.2, color: "var(--color-primary)" }} transition={{ duration: 0.2 }}>
                <Twitter className="cursor-pointer transition-colors" size={20} />
              </motion.div>
              <motion.div whileHover={{ scale: 1.2, color: "var(--color-primary)" }} transition={{ duration: 0.2 }}>
                <Instagram className="cursor-pointer transition-colors" size={20} />
              </motion.div>
              <motion.div whileHover={{ scale: 1.2, color: "var(--color-primary)" }} transition={{ duration: 0.2 }}>
                <Linkedin className="cursor-pointer transition-colors" size={20} />
              </motion.div>
            </div>
          </div>
          
          <div className="flex flex-col items-start space-y-4">
            <h4 className="h-6 font-bold leading-6 text-charcoal">Company</h4>
            <ul className="w-full space-y-2 text-left leading-6 text-on-surface-variant body-md">
              <li><motion.div whileHover={{ x: 5 }}><Link to="/about" className="hover:text-primary transition-colors">Our Mission</Link></motion.div></li>
              <li><motion.div whileHover={{ x: 5 }}><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></motion.div></li>
              <li><motion.div whileHover={{ x: 5 }}><Link to="/about" className="hover:text-primary transition-colors">Careers</Link></motion.div></li>
              <li><motion.div whileHover={{ x: 5 }}><Link to="/report" className="hover:text-primary transition-colors">Contact</Link></motion.div></li>
            </ul>
          </div>

          <div className="flex flex-col items-start space-y-4">
            <h4 className="h-6 font-bold leading-6 text-charcoal">Legal</h4>
            <ul className="w-full space-y-2 text-left leading-6 text-on-surface-variant body-md">
              <li><motion.div whileHover={{ x: 5 }}><Link to="#" className="hover:text-primary transition-colors">Privacy Policy</Link></motion.div></li>
              <li><motion.div whileHover={{ x: 5 }}><Link to="#" className="hover:text-primary transition-colors">Terms of Service</Link></motion.div></li>
              <li>
                <motion.a 
                  whileHover={{ x: 5 }}
                  href="mailto:aiden@teal-roogin.com" 
                  className="flex items-center gap-2 hover:text-primary transition-colors"
                >
                  <Mail size={16} /> aiden@teal-roogin.com
                </motion.a>
              </li>
              <li className="pt-2 text-xs opacity-70">
                10910 Northridge Drive, <br />
                Kansas City, KS 66109
              </li>
              <li className="text-xs opacity-70">
                (475) 270-8861
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-surface-variant flex flex-col md:flex-row justify-between items-center gap-4 text-on-surface-variant text-xs">
          <p>© {new Date().getFullYear()} Teal Roofing. Licensed, bonded, and insured.</p>
        </div>
      </div>
    </footer>
  );
}
