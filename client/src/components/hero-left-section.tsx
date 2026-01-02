import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';

export function HeroLeftSection() {
  const openWhatsApp = () => {
    const phoneNumber = '3104852837';
    const message = 'Hola, estoy interesado en los productos XTEER. ¿Podrían brindarme más información?';
    const url = `https://wa.me/57${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const [isInView, setIsInView] = useState(false);

  // OBSERVER PARA ANIMACIONES
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { 
        threshold: 0.1,
        rootMargin: '10px'
      }
    );

    const section = document.getElementById('hero-left-section');
    if (section) observer.observe(section);
    return () => section && observer.unobserve(section);
  }, []);

  return (
    <div 
      id="hero-left-section" 
      className="w-full lg:w-1/2 bg-white min-h-screen flex items-start justify-center relative"
      style={{ minHeight: '100vh', paddingTop: '7rem' }}
    >
      {/* SE ELIMINÓ COMPLETAMENTE LA LÍNEA IZQUIERDA */}

      {/* CONTENIDO */}
      <div className="w-full max-w-md px-4 sm:px-6 lg:px-8 pt-14 lg:pt-18">
        <motion.div 
          className="flex flex-col items-center lg:items-start space-y-4 sm:space-y-6 lg:space-y-6"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
          transition={{ duration: 0.5 }}
        >
          {/* LOGO */}
          <motion.div 
            className="flex justify-center lg:justify-start w-full lg:ml-4"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <img
              src="/images/HUNDAI_XTeer.png"
              alt="XTEER ULTRA PERFORMANCE"
              className="w-full max-w-[266px] sm:max-w-[332px] lg:max-w-[380px] object-contain hover:scale-105 transition-transform duration-200"
            />
          </motion.div>

          {/* INFORMACIÓN */}
          <motion.div 
            className="w-full space-y-3"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-light text-[10px] sm:text-[11px] tracking-wide">CERTIFICACIONES</span>
                <span className="text-gray-800 font-medium text-[10px] sm:text-[11px]">API SP • ACEA C3</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-light text-[10px] sm:text-[11px] tracking-wide">TECNOLOGÍA</span>
                <span className="text-gray-800 font-medium text-[10px] sm:text-[11px]">FULL SYNTHETIC</span>
              </div>
            </div>
          </motion.div>

          {/* BOTÓN */}
          <motion.div 
            className="w-full flex justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <button
              onClick={openWhatsApp}
              className="bg-white text-green-600 border border-green-500 hover:bg-green-50 px-6 py-3 rounded-lg font-medium text-base flex items-center gap-2 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
            >
              <MessageCircle className="w-5 h-5" />
              Contactar por WhatsApp
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
