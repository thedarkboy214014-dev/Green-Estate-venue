import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { siteContent } from '../content';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Photos', path: '/photos' },
    { name: 'Journal', path: '/journal' },
    { name: 'FAQs', path: '/faq' },
    { name: 'Directions', path: '/directions' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav 
      id="main-nav"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 pt-4 pointer-events-none`}
    >
      <div className={`max-w-7xl mx-auto px-6 py-2 flex justify-between items-center transition-all duration-500 pointer-events-auto rounded-full border ${
        isScrolled 
          ? 'glass-nav border-white/20 shadow-2xl scale-95' 
          : 'bg-brand-green-dark border-white/10 shadow-lg'
      }`}>
        <NavLink to="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 border border-white/40 rounded-full flex items-center justify-center">
             <span className="text-white font-serif text-sm">E</span>
          </div>
          <span className="font-serif text-xl tracking-[0.2em] text-white">
            {siteContent.venueName.toUpperCase()}
          </span>
        </NavLink>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) => `
                text-[10px] uppercase tracking-[0.25em] transition-all duration-200 hover-letter-spacing
                ${isActive ? 'text-white border-b border-white/60 pb-1' : 'text-white/60 hover:text-white pb-1'}
              `}
            >
              {link.name}
            </NavLink>
          ))}
          <NavLink 
            to="/contact"
            className="px-6 py-2 bg-white text-brand-green-dark rounded-full text-[10px] uppercase tracking-widest font-bold hover:bg-white/90 transition-all shadow-lg ml-4 btn-hover"
          >
            Inquire
          </NavLink>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full glass-nav shadow-2xl py-8 flex flex-col items-center space-y-6 md:hidden px-6 text-center"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) => `
                  text-[10px] uppercase tracking-[0.25em] block w-full py-2
                  ${isActive ? 'text-white font-medium' : 'text-white/60'}
                `}
              >
                {link.name}
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
