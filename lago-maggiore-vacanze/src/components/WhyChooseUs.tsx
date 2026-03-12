import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Shield, Eye, Key, Home, Users, Award, ArrowRight } from 'lucide-react';

const WhyChooseUs: React.FC = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  // Parallax for background image
  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  // Parallax for villa images in cards
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const features = [
    {
      icon: Shield,
      title: 'Affidabilità Locale',
      description: 'Siamo presenti sul territorio del Lago Maggiore da oltre 10 anni. Conosciamo ogni angolo di Luino, Laveno e Angera, e collaboriamo solo con fornitori e artigiani di fiducia locali.',
      highlight: '10+ Anni di Esperienza',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      icon: Eye,
      title: 'Cura del Dettaglio',
      description: 'Non lasciamo nulla al caso. Dalla disposizione dei cuscini al profumo dell\'ambiente, dalla pulizia dei vetri alla manutenzione del giardino: ogni dettaglio è curato con meticolosa precisione.',
      highlight: 'Standard Hotel 5 Stelle',
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      icon: Key,
      title: 'Gestione Chiavi Sicura',
      description: 'Utilizziamo un sistema di gestione chiavi professionale con casseforti certificate e codici di accesso univoci. La sicurezza della tua proprietà è la nostra priorità assoluta, 24 ore su 24.',
      highlight: 'Sicurezza Certificata',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    }
  ];

  const stats = [
    { number: '100+', label: 'Proprietà', icon: Home },
    { number: '98%', label: 'Soddisfazione', icon: Users },
    { number: '24/7', label: 'Assistenza', icon: Shield },
    { number: '15+', label: 'Partner', icon: Award },
  ];

  return (
    <section id="perche-noi" ref={sectionRef} className="relative py-28 bg-slate-900 overflow-hidden">
      {/* Background Lake Image with Parallax */}
      <motion.div 
        className="absolute inset-0 opacity-20"
        style={{ y: backgroundY }}
      >
        <img 
          src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80" 
          alt="Lago Maggiore"
          className="w-full h-[150%] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-night via-night/95 to-night" />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="font-display text-sm font-medium text-cyan-400 tracking-[0.2em] uppercase mb-6 block">
            Perché Scegliere Noi
          </span>
          
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl text-white mb-6">
            Tre Motivi per Scegliere
            <span className="block text-cyan-400 mt-3 italic text-4xl md:text-5xl lg:text-6xl">VillaLago Premium Care</span>
          </h2>
          
          <p className="font-sans text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed mt-8">
            Pilastri fondamentali che ci distinguono e garantiscono un servizio 
            impeccabile per la tua seconda casa sul Lago Maggiore.
          </p>
        </motion.div>

        {/* Features Grid - Cards with lighter background */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="group relative bg-slate-800/80 backdrop-blur-sm rounded-2xl overflow-hidden border border-slate-700 hover:border-cyan-400/30 transition-all duration-500"
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
              whileHover={{ y: -12, transition: { duration: 0.4 } }}
            >
              {/* Image with parallax effect */}
              <div className="h-60 overflow-hidden relative">
                <motion.img 
                  src={feature.image} 
                  alt={feature.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  style={{ y: imageY }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-8 relative">
                {/* Badge */}
                <div className="inline-flex items-center gap-1.5 bg-cyan-400/20 text-cyan-400 text-sm font-medium px-4 py-2 rounded-full mb-5 border border-cyan-400/30">
                  <feature.icon className="w-4 h-4" strokeWidth={1.5} />
                  {feature.highlight}
                </div>

                {/* Title */}
                <h3 className="font-serif text-2xl text-white mb-4">
                  {feature.title}
                </h3>

                {/* Description - Larger font */}
                <p className="font-sans text-gray-300 leading-relaxed text-base mb-6">
                  {feature.description}
                </p>

                {/* Link */}
                <motion.a
                  href="#contatti"
                  className="inline-flex items-center gap-2 text-cyan-400 text-sm font-medium group/link font-sans"
                  whileHover={{ x: 4 }}
                >
                  <span className="relative">
                    Approfondisci
                    <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-cyan-400 group-hover/link:w-full transition-all duration-300" />
                  </span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" strokeWidth={2} />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section - Modern Minimal Design */}
        <motion.div
          className="bg-[#020617] rounded-2xl p-10 md:p-12"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="relative flex items-center justify-center gap-4"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
                viewport={{ once: true }}
                whileHover={{ y: -3 }}
              >
                <stat.icon className="w-5 h-5 text-cyan-400" strokeWidth={1.5} />
                <div className="text-left">
                  <div className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">{stat.number}</div>
                  <div className="font-sans text-xs text-gray-400 uppercase tracking-wider">{stat.label}</div>
                </div>
                
                {/* Separator */}
                {index < stats.length - 1 && (
                  <div className="hidden md:block absolute right-0 top-1/2 transform -translate-y-1/2 w-px h-10 bg-gray-800" />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p className="font-sans text-gray-300 mb-8 text-xl">
            Unisciti ai proprietari esigenti che hanno già scelto l'eccellenza
          </p>
          <motion.a
            href="#contatti"
            className="inline-flex items-center gap-3 bg-gold text-night px-10 py-4 rounded-full font-sans font-semibold transition-all duration-300 hover:glow-gold"
            whileHover={{ scale: 1.03, y: -3 }}
            whileTap={{ scale: 0.98 }}
          >
            Inizia Oggi - Preventivo Gratuito
            <ArrowRight className="w-5 h-5" strokeWidth={2} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
