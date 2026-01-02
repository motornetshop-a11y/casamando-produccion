import { motion } from "framer-motion";
import { useRef, useEffect, useState } from "react";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [videoOpacity, setVideoOpacity] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleCanPlay = () => {
      setIsVideoLoaded(true);
      video.play().catch(console.error);
    };

    const handleTimeUpdate = () => {
      if (!video.duration) return;

      const transitionDuration = 2;
      const timeUntilEnd = video.duration - video.currentTime;

      if (timeUntilEnd <= transitionDuration) {
        if (!isTransitioning) {
          setIsTransitioning(true);
        }
        const fadeProgress = (transitionDuration - timeUntilEnd) / transitionDuration;
        const opacity = Math.max(0, 1 - fadeProgress);
        setVideoOpacity(opacity);
      }
      else if (video.currentTime <= transitionDuration && isTransitioning) {
        const fadeProgress = video.currentTime / transitionDuration;
        const opacity = Math.min(1, fadeProgress);
        setVideoOpacity(opacity);
        if (video.currentTime >= transitionDuration) {
          setIsTransitioning(false);
        }
      }
      else if (!isTransitioning) {
        setVideoOpacity(1);
      }
    };

    const handleEnded = () => {
      video.currentTime = 0;
      video.play().catch(console.error);
      setIsTransitioning(true);
      setVideoOpacity(0);
    };

    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);
    video.load();

    return () => {
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
    };
  }, [isTransitioning]);

  return (
    <footer className="relative overflow-hidden">
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="auto"
          className="w-full h-full object-cover transition-opacity duration-1000"
          style={{ opacity: videoOpacity }}
        >
          <source src="/images/FondoBlancoFooter.mp4" type="video/mp4" />
        </video>
        
        {isTransitioning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(circle at center, rgba(255,255,255,0.4) 0%, transparent 70%)',
              mixBlendMode: 'overlay'
            }}
            transition={{ duration: 1 }}
          />
        )}
        
        {/* FONDO GRIS MUY SUTIL - SOLO 10% OPACIDAD */}
        <div className="absolute inset-0 bg-gray-200/10" />
      </div>

      <div className="relative z-10">
        <div className="border-b border-gray-300/50">
          <div className="max-w-3xl mx-auto px-4 py-6">
            <motion.div 
              className="flex justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-white/95 backdrop-blur-sm rounded-xl p-3 shadow-sm">
                <img 
                  src="/images/casa-mando-logo.png" 
                  alt="Casa Mando Importaciones" 
                  className="h-8 w-auto"
                />
              </div>
            </motion.div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-4 py-8">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-left mb-6"
          >
            <h2 className="text-base font-bold text-gray-900 mb-2 text-left">Casa Mando Importaciones</h2>
            <p className="text-gray-800 text-xs leading-tight mb-1 text-left">
              Especialistas en repuestos automotrices para Hyundai y Kia. Ofrecemos productos de alta calidad 
              con respaldo técnico, atención ágil y procesos confiables para talleres, distribuidores y clientes particulares.
            </p>
            <p className="text-gray-900 font-semibold text-xs text-left">
              Distribuidores autorizados MANDO.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
            
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-1 text-left"
            >
              <h3 className="text-gray-900 text-xs font-semibold border-b border-gray-300/50 pb-1 text-left">Servicios Destacados</h3>
              <ul className="space-y-0.5 text-gray-800 text-xs">
                <li className="flex items-start leading-tight">
                  <span className="text-green-600 mr-1 mt-0.5 text-xs">•</span>
                  <span>Importación directa y suministro de repuestos automotrices</span>
                </li>
                <li className="flex items-start leading-tight">
                  <span className="text-green-600 mr-1 mt-0.5 text-xs">•</span>
                  <span>Identificación precisa de referencias</span>
                </li>
                <li className="flex items-start leading-tight">
                  <span className="text-green-600 mr-1 mt-0.5 text-xs">•</span>
                  <span>Envíos nacionales y entregas locales en Bogotá</span>
                </li>
                <li className="flex items-start leading-tight">
                  <span className="text-green-600 mr-1 mt-0.5 text-xs">•</span>
                  <span>Compras al por mayor y distribución</span>
                </li>
                <li className="flex items-start leading-tight">
                  <span className="text-green-600 mr-1 mt-0.5 text-xs">•</span>
                  <span>Cada compra incluye su respectiva garantía y facturación electrónica</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-1 text-left"
            >
              <h3 className="text-gray-900 text-xs font-semibold border-b border-gray-300/50 pb-1 text-left">Datos de Contacto</h3>
              <div className="space-y-0.5 text-gray-800 text-xs">
                <div>
                  <p className="font-semibold text-gray-900 text-left text-xs">Dirección</p>
                  <p className="text-left">Carrera 27 # 64-27, Bogotá</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-left text-xs">Teléfono / WhatsApp</p>
                  <p className="text-left">313 849 5684</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-left text-xs">Correo ventas</p>
                  <p className="text-left text-gray-900 font-medium text-[13px] leading-tight">ventas@casamandoimportaciones.com</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-left text-xs">Horario</p>
                  <p className="text-left">Lunes a viernes de 8:00 a 6:00 p.m.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="space-y-1 text-left"
            >
              <h3 className="text-gray-900 text-xs font-semibold border-b border-gray-300/50 pb-1 text-left">Información Adicional</h3>
              <div className="space-y-0.5 text-gray-800 text-xs">
                <p className="leading-tight text-left">
                  Los envíos en Bogotá están sujetos a disponibilidad horaria y de personal, 
                  respetando el horario de atención.
                </p>
                <div className="bg-white/30 backdrop-blur-sm rounded px-1 py-0.5 border border-gray-300/30">
                  <p className="text-gray-700 text-xs text-left leading-tight">
                    <span className="font-semibold">Nota:</span> Garantizamos productos originales 
                    con respaldo técnico especializado.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="border-t border-gray-300/50 mb-3"
          />

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-1 md:space-y-0 text-left"
          >
            <div className="text-gray-700 text-xs text-left">
              <p>© {currentYear} Casa Mando Importaciones. Todos los derechos reservados.</p>
            </div>

            <div className="flex space-x-2 text-gray-700 text-xs">
              <a href="#" className="hover:text-gray-900 transition-colors text-left">Política de Privacidad</a>
              <a href="#" className="hover:text-gray-900 transition-colors text-left">Términos de Uso</a>
              <a href="#" className="hover:text-gray-900 transition-colors text-left">Garantías</a>
            </div>
          </motion.div>
        </div>

        {/* ESPACIO EXTRA PARA EVITAR QUE WHATSAPP TAPE EL CONTENIDO */}
        <div className="h-16 md:h-20"></div>
      </div>
    </footer>
  );
}
