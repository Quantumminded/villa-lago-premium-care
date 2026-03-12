import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Servizi', href: '#servizi' },
    { label: 'Località', href: '#localita' },
    { label: 'Perché Noi', href: '#perche-noi' },
    { label: 'Contatti', href: '#contatti' },
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/80 backdrop-blur-xl shadow-lg border-b border-white/20' 
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <nav className="container mx-auto px-6 py-5">
        <div className="flex items-center justify-between">
          {/* Logo - Larger and more elegant */}
          <motion.div
            className={`text-3xl md:text-4xl font-bold ${isScrolled ? 'text-lago-blue' : 'text-white'}`}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <span className={`font-serif italic ${isScrolled ? 'text-lago-blue' : 'text-white'}`}>Villa</span>
            <span className="font-display text-acqua">Lago</span>
            <span className="text-xs block font-display font-medium text-white/80 tracking-[0.2em] mt-1">PREMIUM CARE</span>
          </motion.div>

          {/* Desktop Menu - More elegant font */}
          <div className="hidden md:flex items-center space-x-10">
            {menuItems.map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                className={`font-display font-medium transition-colors duration-200 tracking-[0.1em] text-sm uppercase ${
                  isScrolled 
                    ? 'text-gray-700 hover:text-lago-blue' 
                    : 'text-white/90 hover:text-cyan-300'
                }`}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                {item.label}
              </motion.a>
            ))}
            <motion.a
              href="#contatti"
              className="bg-[#1e3a8a] backdrop-blur-sm text-white px-8 py-3 rounded-full font-display font-semibold text-sm tracking-wide hover:bg-[#2dd4bf] transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contattaci
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className={`md:hidden ${isScrolled ? 'text-lago-blue' : 'text-white'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            whileTap={{ scale: 0.9 }}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            className="md:hidden mt-4 bg-white/95 backdrop-blur-xl rounded-2xl p-4 shadow-2xl border border-gray-100"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block py-3 text-gray-700 hover:text-lago-blue transition-colors duration-200 font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <button className="w-full mt-4 bg-[#1e3a8a] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#2dd4bf] hover:text-white transition-all duration-200">
              Contattaci Ora
            </button>
          </motion.div>
        )}
      </nav>
    </motion.header>
  );
};

export default Header;
