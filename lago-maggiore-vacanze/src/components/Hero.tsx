import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollY } = useScroll();
  
  // Parallax effect for content
  const contentOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const contentY = useTransform(scrollY, [0, 400], [0, -50]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 15,
        y: (e.clientY / window.innerHeight - 0.5) * 15,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToServices = () => {
    document.getElementById('servizi')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative">
      {/* Main Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
        
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80"
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source 
              src="/video/hero-video.mp4" 
              type="video/mp4" 
            />
          </video>
          
          {/* Fallback Image (shown if video fails) */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat -z-10"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80')`,
            }}
          />
        </div>

        {/* Dark Gradient Overlay with Backdrop Blur */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/50 via-black/40 to-black/60 backdrop-blur-[2px]" />

        {/* Floating Particles Effect */}
        <div className="absolute inset-0 z-[2] overflow-hidden pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                width: Math.random() * 250 + 80,
                height: Math.random() * 250 + 80,
                background: 'radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 70%)',
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                x: mousePosition.x * (i + 1) * 0.2,
                y: mousePosition.y * (i + 1) * 0.2,
              }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 8 + i * 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>

        {/* Content - Above video and overlay */}
        <motion.div 
          className="relative z-10 container mx-auto px-6 text-center flex flex-col items-center gap-y-12 py-24 md:py-32"
          style={{ opacity: contentOpacity, y: contentY }}
        >
          {/* Badge Premium */}
          <motion.div
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 border border-white/20"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            whileHover={{ scale: 1.05, borderColor: 'rgba(255,255,255,0.4)' }}
          >
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
            <span className="text-sm font-display font-medium text-white tracking-[0.15em] uppercase">Premium Concierge Service</span>
          </motion.div>

          {/* Main Title Block */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="space-y-4"
          >
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white leading-none drop-shadow-lg">
              Gestione e Pulizia
            </h1>
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight drop-shadow-lg">
              Seconde Case
            </h2>
          </motion.div>

          {/* Subtitle Block */}
          <motion.p
            className="text-lg md:text-2xl text-white/90 max-w-3xl leading-relaxed font-sans font-light drop-shadow-md"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
          >
            La tua oasi sul Lago Maggiore, curata in ogni dettaglio.
            <br className="hidden md:block" />
            <span className="text-cyan-300">Mentre tu sei lontano, noi ci prendiamo cura di tutto.</span>
          </motion.p>

          {/* CTA Buttons Block */}
          <motion.div
            className="flex flex-col sm:flex-row gap-5 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9 }}
          >
            {/* Primary CTA - White with glow */}
            <motion.a
              href="#contatti"
              className="bg-white text-gray-900 px-10 py-5 rounded-full font-display font-semibold text-lg shadow-lg hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all duration-300"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Richiedi Preventivo
            </motion.a>

            {/* Ghost CTA - Border white, fills on hover */}
            <motion.a
              href="#servizi"
              className="bg-transparent border-2 border-white text-white px-10 py-5 rounded-full font-display font-semibold text-lg hover:bg-white hover:text-gray-900 transition-all duration-300"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Scopri i Servizi
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white cursor-pointer z-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          onClick={scrollToServices}
          whileHover={{ y: -5 }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center"
          >
            <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
              <motion.div
                className="w-1.5 h-1.5 bg-white rounded-full"
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
            <p className="text-xs mt-3 font-medium text-white/70 tracking-wider uppercase">Scorri</p>
          </motion.div>
        </motion.div>
      </section>

      {/* Gradient transition to Services - minimal and smooth */}
      <div className="h-16 bg-gradient-to-b from-transparent to-stone-50 relative z-10 -mt-16 pointer-events-none" />
    </div>
  );
};

export default Hero;
