import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Send, MapPin, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim() || formData.name.length < 2) {
      newErrors.name = 'Inserisci il tuo nome completo (min. 2 caratteri)';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'L\'email è obbligatoria';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Inserisci un\'email valida';
    }
    
    if (!formData.message.trim() || formData.message.length < 10) {
      newErrors.message = 'Descrivi brevemente le tue esigenze (min. 10 caratteri)';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: ''
      });
      
      // Hide success message after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 2000);
  };

  const services = [
    'Gestione Completa',
    'Solo Pulizie',
    'Manutenzione',
    'Check-in/Check-out',
    'Servizio Personalizzato'
  ];

  return (
    <section id="contatti" className="py-20 bg-gradient-to-b from-silk-white to-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center gap-2 bg-lago-blue bg-opacity-10 rounded-full px-4 py-2 mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <Mail className="w-4 h-4 text-lago-blue" />
            <span className="text-sm font-semibold text-lago-blue">Contattaci</span>
          </motion.div>
          
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl text-gray-900 mb-6">
            Iniziamo a Gestire la Tua
            <span className="block text-lago-blue mt-2 italic text-4xl md:text-5xl lg:text-6xl">Casa sul Lago</span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Compila il modulo sottostante o contattaci direttamente per un preventivo personalizzato 
            e senza impegno.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Success Message */}
                {submitSuccess && (
                  <motion.div
                    className="bg-green-50 border border-green-200 rounded-lg p-4 text-green-800"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <p className="font-medium">✓ Messaggio inviato con successo!</p>
                    <p className="text-sm">Ti risponderemo entro 24 ore.</p>
                  </motion.div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Nome e Cognome <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-acqua focus:border-transparent transition-all duration-200 ${
                        errors.name ? 'border-red-500 focus:ring-red-200' : 'border-gray-300'
                      }`}
                      placeholder="Mario Rossi"
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-500">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-acqua focus:border-transparent transition-all duration-200 ${
                        errors.email ? 'border-red-500 focus:ring-red-200' : 'border-gray-300'
                      }`}
                      placeholder="mario@esempio.it"
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Telefono
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-acqua focus:border-transparent transition-all duration-200"
                      placeholder="+39 333 1234567"
                    />
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                      Servizio Richiesto
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-acqua focus:border-transparent transition-all duration-200"
                    >
                      <option value="">Seleziona un servizio</option>
                      {services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Messaggio <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-acqua focus:border-transparent transition-all duration-200 resize-none ${
                      errors.message ? 'border-red-500 focus:ring-red-200' : 'border-gray-300'
                    }`}
                    placeholder="Descrivi le tue esigenze per la tua casa sul Lago Maggiore..."
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-500">{errors.message}</p>
                  )}
                </div>

                <p className="text-xs text-gray-500">* Campi obbligatori</p>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gray-900 text-white py-6 rounded-full font-display font-semibold text-lg shadow-lg hover:shadow-[0_0_30px_rgba(30,58,138,0.3)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 border-2 border-gray-900"
                  whileHover={{ scale: isSubmitting ? 1 : 1.03, y: isSubmitting ? 0 : -2 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      />
                      Invio in corso...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Invia Messaggio
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Contact Cards */}
            {[
              {
                icon: Phone,
                title: 'Telefono',
                content: '+39 0323 123456',
                subtitle: 'Lun-Ven: 9:00-18:00',
                action: 'Chiama ora'
              },
              {
                icon: Mail,
                title: 'Email',
                content: 'info@lagomaggiorecase.it',
                subtitle: 'Risposta entro 24 ore',
                action: 'Scrivi email'
              },
              {
                icon: MapPin,
                title: 'Sede Operativa',
                content: 'Via Roma 123, Stresa (VB)',
                subtitle: 'Lago Maggiore, Italia',
                action: 'Su Google Maps'
              }
            ].map((info, index) => (
              <motion.div
                key={index}
                className="glass-dark rounded-xl p-6 text-white"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-start gap-4">
                  <motion.div
                    className="w-12 h-12 bg-acqua rounded-full flex items-center justify-center flex-shrink-0"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <info.icon className="w-6 h-6 text-lago-blue" />
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-1">{info.title}</h3>
                    <p className="text-white text-opacity-90 font-medium mb-1">{info.content}</p>
                    <p className="text-white text-opacity-70 text-sm mb-3">{info.subtitle}</p>
                    <motion.button
                      className="text-acqua text-sm font-medium hover:text-opacity-80 transition-colors duration-200"
                      whileHover={{ x: 5 }}
                    >
                      {info.action} →
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Emergency Contact */}
            <motion.div
              className="bg-red-50 border border-red-200 rounded-xl p-6"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-3">
                <Clock className="w-6 h-6 text-red-600" />
                <h3 className="text-lg font-semibold text-red-900">Emergenze 24/7</h3>
              </div>
              <p className="text-red-700 mb-3">
                Per urgenze immediate fuori dall'orario di lavoro:
              </p>
              <motion.a
                href="tel:+393331234567"
                className="inline-flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-700 transition-colors duration-200"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Phone className="w-5 h-5" />
                +39 333 1234567
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
