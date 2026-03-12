import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Sparkles, ShieldCheck, KeyRound, Waves, Home, HeartHandshake, ArrowRight } from 'lucide-react';

interface Service {
  icon: React.ElementType;
  title: string;
  shortDesc: string;
  color: string;
  bgColor: string;
}

const services: Service[] = [
  {
    icon: Sparkles,
    title: "Pulizia Profonda",
    shortDesc: "Pulizie meticolose ed eco-sostenibili per una casa sempre perfetta.",
    color: "text-cyan-600",
    bgColor: "bg-cyan-50"
  },
  {
    icon: ShieldCheck,
    title: "Manutenzione",
    shortDesc: "Controlli regolari per preservare il valore della tua proprietà.",
    color: "text-blue-600",
    bgColor: "bg-blue-50"
  },
  {
    icon: KeyRound,
    title: "Check-in Premium",
    shortDesc: "Accoglienza personalizzata con consegna chiavi e supporto dedicato.",
    color: "text-emerald-600",
    bgColor: "bg-emerald-50"
  },
  {
    icon: Waves,
    title: "Concierge Lago",
    shortDesc: "Prenotazioni ristoranti, attività ed esperienze esclusive.",
    color: "text-teal-600",
    bgColor: "bg-teal-50"
  },
  {
    icon: Home,
    title: "Gestione Completa",
    shortDesc: "Dalla A alla Z, ci occupiamo di ogni dettaglio della tua casa.",
    color: "text-indigo-600",
    bgColor: "bg-indigo-50"
  },
  {
    icon: HeartHandshake,
    title: "Assistenza 24/7",
    shortDesc: "Supporto sempre attivo per qualsiasi emergenza o necessità.",
    color: "text-amber-600",
    bgColor: "bg-amber-50"
  }
];

const Services: React.FC = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 80,
      scale: 0.9
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.9,
        ease: "easeOut" as const
      }
    }
  };

  return (
    <section 
      id="servizi" 
      ref={sectionRef}
      className="relative py-36 lg:py-48 overflow-hidden"
      style={{ 
        backgroundColor: '#f0f7ff',
      }}
    >
      {/* Radial Gradient for luminosity */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.8) 0%, transparent 60%)',
        }}
      />
      {/* Texture Background - Subtle stone/lino pattern using CSS */}
      <div 
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat'
        }}
      />

      {/* Champagne accent lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-700/15 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-700/15 to-transparent" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-28 lg:mb-36"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <motion.span 
            className="inline-block text-xs font-medium tracking-[0.35em] uppercase text-yellow-700/50 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            I Nostri Servizi
          </motion.span>
          
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl text-gray-900 mb-10 leading-[1.1]">
            Cura e Attenzione
            <span className="block text-gray-400 italic mt-4 text-4xl md:text-5xl lg:text-6xl">per la Tua Casa</span>
          </h2>
          
          <motion.p 
            className="font-sans text-lg text-gray-400 max-w-md mx-auto leading-relaxed tracking-wide"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
          >
            Un servizio su misura per chi desidera il meglio
          </motion.p>
        </motion.div>

        {/* Services Grid - Two Layer Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="group relative"
            >
              <motion.div
                className="relative h-[420px] rounded-[2rem] overflow-hidden cursor-pointer"
                whileHover={{ y: -10 }}
                transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                {/* Glassmorphism Background */}
                <div className="absolute inset-0 bg-white/60 backdrop-blur-2xl" />
                
                {/* Champagne/Bronze border */}
                <div className="absolute inset-0 rounded-[2rem] border border-yellow-700/10" />
                <div className="absolute inset-[1px] rounded-[2rem] border border-white/60" />

                {/* Content Container */}
                <div className="relative h-full flex flex-col items-center justify-center p-10 text-center">
                  
                  {/* Icon Circle - Base State */}
                  <motion.div 
                    className={`w-28 h-28 rounded-full ${service.bgColor} flex items-center justify-center mb-8 transition-all duration-700 group-hover:scale-110 group-hover:shadow-lg`}
                  >
                    <service.icon 
                      className={`w-14 h-14 ${service.color}`} 
                      strokeWidth={2}
                    />
                  </motion.div>

                  {/* Title - Always Visible */}
                  <h3 className="font-serif text-2xl md:text-3xl text-gray-900 mb-6 transition-all duration-500 group-hover:-translate-y-3">
                    {service.title}
                  </h3>

                  {/* Description - Hidden until hover */}
                  <p className="font-sans text-base text-gray-500 leading-relaxed max-w-xs opacity-0 translate-y-6 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                    {service.shortDesc}
                  </p>

                  {/* CTA Button - Hidden until hover */}
                  <div className="absolute bottom-10 left-0 right-0 flex justify-center opacity-0 translate-y-4 transition-all duration-500 delay-150 group-hover:opacity-100 group-hover:translate-y-0">
                    <span className="inline-flex items-center gap-3 text-sm font-medium tracking-[0.2em] uppercase text-gray-400 hover:text-gray-600 transition-colors duration-300">
                      Scopri di più
                      <ArrowRight className="w-4 h-4" strokeWidth={2} />
                    </span>
                  </div>
                </div>

                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-32 lg:mt-40"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.9, delay: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <motion.a
            href="#contatti"
            className="group inline-flex items-center gap-5 bg-[#1e3a8a] text-white px-14 py-6 rounded-full font-display font-semibold text-lg shadow-2xl hover:shadow-[0_20px_50px_rgba(45,212,191,0.3)] hover:bg-[#2563eb] transition-all duration-500"
            whileHover={{ scale: 1.03, y: -3 }}
            whileTap={{ scale: 0.98 }}
          >
            Richiedi Preventivo
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-2" strokeWidth={2} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
