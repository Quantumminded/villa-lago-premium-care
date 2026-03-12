import React from 'react';
import { motion } from 'framer-motion';
import { Star, Waves, Trees, Building, ArrowRight, Check } from 'lucide-react';

interface Location {
  name: string;
  description: string;
  highlights: string[];
  properties: number;
  image: string;
}

const Locations: React.FC = () => {
  const locations: Location[] = [
    {
      name: 'Luino',
      description: 'La città del mercato storico, ideale per case vacanza internazionali.',
      highlights: ['Mercato internazionale', 'Lungolago', 'Porto turistico', 'Oasi naturalistica'],
      properties: 38,
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    },
    {
      name: 'Laveno Mombello',
      description: 'Il principale scalo turistico con ville panoramiche mozzafiato.',
      highlights: ['Funivia Sasso del Ferro', 'Villa De Angeli', 'Imbarcadero', 'Pieve di San Lorenzo'],
      properties: 32,
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    },
    {
      name: 'Angera',
      description: 'Eleganza e storia all\'ombra della Rocca, perfetta per proprietà di prestigio.',
      highlights: ['Rocca Borromea', 'Giardini della Rocca', 'Lungolago', 'Museo delle bambole'],
      properties: 28,
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    },
    {
      name: 'Maccagno con Pino e Veddasca',
      description: 'Natura selvaggia e sport, meta preferita dai turisti del nord Europa.',
      highlights: ['Kitesurf', 'Sentieri trekking', 'Riserva naturale', 'Cascate'],
      properties: 24,
      image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    }
  ];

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

  const itemVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const
      }
    }
  };

  return (
    <section id="localita" className="py-28 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <span className="font-display text-sm font-medium text-lago-blue tracking-[0.2em] uppercase mb-6 block">
            Sponda Lombarda
          </span>
          
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl text-gray-900 mb-6">
            Località di Prestigio sulla
            <span className="block text-lago-blue mt-2 italic text-4xl md:text-5xl lg:text-6xl">Riviera del Lago Maggiore</span>
          </h2>
          
          <p className="font-sans text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed mt-8">
            Operiamo esclusivamente sulla sponda lombarda del Lago Maggiore, 
            offrendo gestione professionale nelle località più ricercate.
          </p>
        </motion.div>

        {/* Locations Grid - 4 columns on large screens */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {locations.map((location, index) => (
            <motion.div
              key={index}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-gray-300/50 transition-all duration-500"
              variants={itemVariants}
              whileHover={{ y: -12, transition: { duration: 0.4 } }}
            >
              {/* Image Container with hover label */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={location.image}
                  alt={location.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-night/40 group-hover:bg-night/20 transition-all duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                
                {/* Properties Badge */}
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-full px-3 py-1.5 shadow-lg">
                  <span className="font-sans text-sm font-medium text-lago-blue">
                    {location.properties} case
                  </span>
                </div>
                
                {/* City Name */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-serif text-2xl text-white mb-1">{location.name}</h3>
                  <div className="w-12 h-0.5 bg-cyan-400 transform origin-left group-hover:w-20 transition-all duration-500" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="font-sans text-gray-600 text-sm mb-4 leading-relaxed">
                  {location.description}
                </p>

                {/* Highlights */}
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <Star className="w-3.5 h-3.5 text-cyan-500" strokeWidth={1.5} />
                    <span className="font-sans">Highlights</span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {location.highlights.slice(0, 4).map((highlight, highlightIndex) => (
                      <div
                        key={highlightIndex}
                        className="flex items-center gap-1.5"
                      >
                        <div className="w-1 h-1 bg-lago-blue rounded-full" />
                        <span className="font-sans text-xs text-gray-600">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <motion.a
                  href="#contatti"
                  className="w-full flex items-center justify-center gap-2 bg-lago-blue text-white py-3 rounded-xl font-sans font-medium text-sm transition-all duration-300 hover:bg-night"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Scopri
                  <ArrowRight className="w-4 h-4" strokeWidth={2} />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Locations;
