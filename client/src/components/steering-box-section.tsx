import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Target, Shield, Zap, Award } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export function SteeringBoxSection() {
  const [activeFeature, setActiveFeature] = useState(0);
  const [videoError, setVideoError] = useState(false);
  const [videoOpacity, setVideoOpacity] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const features = [
    {
      icon: Target,
      title: "Precisión Superior",
      description: "Respuesta inmediata y exactitud milimétrica",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Shield, 
      title: "Durabilidad",
      description: "Materiales de alta resistencia - Larga vida útil",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Zap,
      title: "Alto Rendimiento", 
      description: "Tecnología de vanguardia - Máxima eficiencia",
      color: "from-orange-500 to-amber-500"
    },
    {
      icon: Award,
      title: "Calidad Certificada",
      description: "Estándares internacionales - Garantía de seguridad",
      color: "from-purple-500 to-pink-500"
    }
  ];

  const openWhatsApp = () => {
    const phoneNumber = "3104852837";
    const message = "Hola, estoy interesado en recibir información o una cotización para una caja de dirección en marca MANDO. ¿Podrían apoyarme?";
    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/57${phoneNumber}?text=${encodedMessage}`;
    window.open(url, "_blank");
  };

  // Configurar el video con transiciones suaves y velocidad reducida
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Configurar velocidad de reproducción más lenta (0.7x = 70% de velocidad)
    video.playbackRate = 0.7;

    const handleCanPlay = () => {
      // Fade in suave al iniciar
      setVideoOpacity(0);
      setTimeout(() => {
        setVideoOpacity(1);
      }, 100);
    };

    const handleTimeUpdate = () => {
      if (!video.duration) return;

      const transitionDuration = 2; // 2 segundos para la transición
      const timeUntilEnd = video.duration - video.currentTime;

      // Fade out gradual cuando se acerca el final
      if (timeUntilEnd <= transitionDuration) {
        if (!isTransitioning) {
          setIsTransitioning(true);
        }
        const fadeProgress = (transitionDuration - timeUntilEnd) / transitionDuration;
        const opacity = Math.max(0, 1 - fadeProgress);
        setVideoOpacity(opacity);
      }
      // Fade in gradual al inicio después del loop
      else if (video.currentTime <= transitionDuration && isTransitioning) {
        const fadeProgress = video.currentTime / transitionDuration;
        const opacity = Math.min(1, fadeProgress);
        setVideoOpacity(opacity);
        if (video.currentTime >= transitionDuration) {
          setIsTransitioning(false);
        }
      }
      // Mantener opacidad completa durante la mayor parte del video
      else if (!isTransitioning) {
        setVideoOpacity(1);
      }
    };

    const handleEnded = () => {
      // Reiniciar el video y aplicar fade in
      video.currentTime = 0;
      video.play().catch(console.error);
      setIsTransitioning(true);
      setVideoOpacity(0);
    };

    const playVideo = async () => {
      try {
        await video.play();
        setVideoError(false);
      } catch (error) {
        console.log("Error reproduciendo video:", error);
        setVideoError(true);
      }
    };

    // Event listeners
    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);
    video.addEventListener('error', () => {
      setVideoError(true);
    });

    // Configuración inicial
    video.load();
    playVideo();

    return () => {
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
      video.removeEventListener('error', () => setVideoError(true));
    };
  }, [isTransitioning]);

  return (
    <section 
      id="cajas-direccion" 
      className="w-full min-h-screen flex items-center justify-center relative overflow-hidden bg-slate-900"
    >
      {/* VIDEO COMO FONDO CON VELOCIDAD REDUCIDA */}
      <div className="absolute inset-0 w-full h-full z-0">
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="auto"
          className="w-full h-full object-cover transition-opacity duration-1000"
          style={{ opacity: videoOpacity }}
        >
          <source src="/images/gradiantemando.mp4" type="video/mp4" />
          Tu navegador no soporta videos HTML5.
        </video>
        
        {/* Overlay dinámico que se sincroniza con las transiciones del video */}
        <motion.div 
          className={`absolute inset-0 ${
            videoError 
              ? 'bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800' 
              : 'bg-slate-900/20'
          }`}
          animate={{ 
            opacity: videoError ? 1 : 0.2 + (1 - videoOpacity) * 0.6
          }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
        
        {/* Efecto de brillo sutil durante transiciones */}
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
      </div>

      {/* CONTENIDO PRINCIPAL */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-start">
          
          {/* COLUMNA IZQUIERDA */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* LOGO MANDO - AGREGADO ENCIMA DEL TEXTO, ALINEADO A LA IZQUIERDA */}
            <motion.div
              className="flex justify-start mb-2"
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.05 }}
            >
              <img 
                src="/images/Mando_Logo.png" 
                alt="Mando Logo" 
                className="h-10 w-auto"
              />
            </motion.div>

            {/* Header */}
            <motion.div
              className="space-y-2"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            >
              <motion.h1 
                className="text-xl lg:text-2xl font-bold text-white leading-tight"
                whileHover={{ x: 2 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                Cajas de Dirección <span className="text-cyan-400">MANDO</span>
              </motion.h1>
              
              <motion.p
                className="text-blue-100 text-xs leading-relaxed font-light"
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                Precisión absoluta en cada giro. Tecnología de vanguardia para Hyundai y Kia.
              </motion.p>
            </motion.div>

            {/* Características */}
            <motion.div
              className="space-y-1"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            >
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="relative cursor-pointer group"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ 
                    duration: 0.5, 
                    ease: "easeOut", 
                    delay: 0.3 + index * 0.1 
                  }}
                  whileHover={{ x: 4 }}
                  onHoverStart={() => setActiveFeature(index)}
                >
                  <div className={`
                    bg-white/10 backdrop-blur-sm border rounded-lg p-2 transition-all duration-300
                    ${activeFeature === index 
                      ? 'border-cyan-400/50 bg-white/15' 
                      : 'border-white/10 hover:border-white/20'
                    }
                  `}>
                    <div className="flex items-center gap-2">
                      <div className={`
                        w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 
                        bg-gradient-to-r ${feature.color} transition-transform duration-300
                        ${activeFeature === index ? 'scale-110' : ''}
                      `}>
                        <feature.icon className="w-3 h-3 text-white" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className={`
                          font-medium text-xs transition-colors duration-300
                          ${activeFeature === index ? 'text-cyan-300' : 'text-white'}
                        `}>
                          {feature.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA - SOLO BOTÓN COTIZAR */}
            <motion.div
              className="flex gap-2 pt-2"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.6 }}
            >
              <motion.button
                onClick={openWhatsApp}
                className="w-full px-3 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-semibold text-xs hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-1 backdrop-blur-sm"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <span>Cotizar</span>
                <ArrowRight className="w-3 h-3" />
              </motion.button>
            </motion.div>
          </motion.div>

          {/* COLUMNA DERECHA */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          >
            <motion.div
              className="relative group cursor-pointer"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-1 border border-white/20">
                <motion.img
                  src="/images/feature-3.png"
                  alt="Cajas de Dirección MANDO"
                  className="w-full h-auto rounded-lg"
                />
              </div>

              <motion.div
                className="absolute -top-1 -right-1 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-2 py-1 rounded text-[10px] font-bold backdrop-blur-sm"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, ease: "easeOut", delay: 0.4 }}
              >
                MANDO
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
