import React from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Facebook, 
  Instagram, 
  Twitter,
  Heart
} from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Servizi',
      links: [
        { name: 'Gestione Completa', href: '#servizi' },
        { name: 'Pulizie Professionali', href: '#servizi' },
        { name: 'Manutenzione', href: '#servizi' },
        { name: 'Check-in/Check-out', href: '#servizi' }
      ]
    },
    {
      title: 'Località',
      links: [
        { name: 'Stresa', href: '#localita' },
        { name: 'Verbania', href: '#localita' },
        { name: 'Arona', href: '#localita' },
        { name: 'Tutte le località', href: '#localita' }
      ]
    },
    {
      title: 'Azienda',
      links: [
        { name: 'Chi Siamo', href: '#chi-siamo' },
        { name: 'Testimonianze', href: '#' },
        { name: 'Lavora con noi', href: '#' },
        { name: 'Privacy Policy', href: '#' }
      ]
    }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' }
  ];

  return (
    <footer className="bg-lago-blue text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-2">
                <span className="text-white">Lago</span>
                <span className="text-acqua">Maggiore</span>
              </h3>
              <p className="text-white text-opacity-80 text-sm">
                Case Vacanza
              </p>
            </div>
            <p className="text-white text-opacity-80 leading-relaxed mb-6">
              Gestione professionale di seconde case sul Lago Maggiore. 
              Servizi premium per garantire il massimo comfort e tranquillità.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <motion.div
                className="flex items-center gap-3 text-white text-opacity-80"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <MapPin className="w-4 h-4 text-acqua" />
                <span className="text-sm">Via Roma 123, Stresa (VB)</span>
              </motion.div>
              <motion.div
                className="flex items-center gap-3 text-white text-opacity-80"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <Phone className="w-4 h-4 text-acqua" />
                <span className="text-sm">+39 0323 123456</span>
              </motion.div>
              <motion.div
                className="flex items-center gap-3 text-white text-opacity-80"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <Mail className="w-4 h-4 text-acqua" />
                <span className="text-sm">info@lagomaggiorecase.it</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Footer Links */}
          {footerSections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <motion.li
                    key={linkIndex}
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <a
                      href={link.href}
                      className="text-white text-opacity-80 hover:text-acqua transition-colors duration-200 text-sm"
                    >
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter Section */}
        <motion.div
          className="mt-12 pt-8 border-t border-white border-opacity-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h4 className="text-lg font-semibold mb-2">Resta aggiornato</h4>
              <p className="text-white text-opacity-80 text-sm">
                Iscriviti alla nostra newsletter per ricevere offerte esclusive e consigli sul Lago Maggiore.
              </p>
            </div>
            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="La tua email"
                className="flex-1 px-4 py-3 rounded-lg bg-white bg-opacity-10 border border-white border-opacity-20 text-white placeholder-white placeholder-opacity-60 focus:outline-none focus:ring-2 focus:ring-acqua focus:border-transparent"
              />
              <motion.button
                type="submit"
                className="bg-acqua text-lago-blue px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-200 whitespace-nowrap"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Iscriviti
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-lago-blue bg-opacity-50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <motion.div
              className="text-white text-opacity-80 text-sm flex items-center gap-2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <span>© {currentYear} Lago Maggiore Case Vacanza. Tutti i diritti riservati.</span>
              <span className="flex items-center gap-1">
                Made with <Heart className="w-4 h-4 text-red-500 fill-current" /> sul Lago Maggiore
              </span>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="flex items-center gap-4"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-white bg-opacity-10 rounded-full flex items-center justify-center hover:bg-acqua hover:text-lago-blue transition-all duration-200"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
