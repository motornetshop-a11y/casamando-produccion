import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, MessageCircle, RotateCcw } from "lucide-react";

const oilProducts = [
  {
    id: 1,
    name: "ULTRA SYNTHETIC",
    viscosity: "5W-30",
    type: "Sintético Completo",
    description: "Tecnología avanzada para motores Hyundai/Kia modernos con sistemas GDI y turbo",
    features: ["Protección superior", "Rendimiento combustible", "15,000 km"],
    images: {
      front: "/images/oil-front-1.png",
      back: "/images/oil-back-1.png"
    },
    gradient: "from-blue-500/10 to-blue-600/20"
  },
  {
    id: 2,
    name: "HIGH MILEAGE", 
    viscosity: "10W-40",
    type: "Semi-Sintético Premium",
    description: "Formulación especial para vehículos con alto kilometraje (+80,000 km)",
    features: ["Protección desgaste", "Sellado mejorado", "+80,000 km"],
    images: {
      front: "/images/oil-front-2.png",
      back: "/images/oil-back-2.png"
    },
    gradient: "from-blue-500/10 to-blue-600/20"
  },
  {
    id: 3,
    name: "EURO",
    viscosity: "5W-30 C3",
    type: "Sintético Premium",
    description: "Tecnología Low SAPS para alto rendimiento y bajas emisiones",
    features: ["Tecnología Low SAPS", "Protección emisiones", "Euro 5/6"],
    images: {
      front: "/images/oil-front-3.png",
      back: "/images/oil-back-3.png"
    },
    gradient: "from-blue-500/10 to-blue-600/20"
  }
];

export function OilMobileSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [showBack, setShowBack] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const touchStartX = useRef(0);
  const autoPlayRef = useRef<NodeJS.Timeout>();

  // Auto-play cada 6 segundos
  useEffect(() => {
    if (isAutoPlaying) {
//       autoPlayRef.current = setInterval(() => {
//         setDirection(1);
//         setCurrentIndex((prev) => (prev + 1) % oilProducts.length);
//         setShowBack(false);
//       }, 6000);
    }

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setIsAutoPlaying(false);
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % oilProducts.length);
    setShowBack(false);
  };

  const prevSlide = () => {
    setIsAutoPlaying(false);
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + oilProducts.length) % oilProducts.length);
    setShowBack(false);
  };

  const goToSlide = (index: number) => {
    setIsAutoPlaying(false);
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
    setShowBack(false);
  };

  const toggleImageSide = () => {
    setShowBack(!showBack);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setIsAutoPlaying(false);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  };

  const openWhatsApp = () => {
    const phoneNumber = '3104852837';
    const product = oilProducts[currentIndex];
    const message = `Hola, estoy interesado en el aceite XTEER ${product.name} ${product.viscosity}. ¿Podrían brindarme más información y cotización?`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  // Animaciones principales del slide
  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 400 : -400,
      opacity: 0,
      scale: 0.9,
      rotateY: direction > 0 ? 15 : -15,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 40,
        duration: 0.8
      }
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -400 : 400,
      opacity: 0,
      scale: 0.9,
      rotateY: direction > 0 ? -15 : 15,
      transition: {
        duration: 0.6
      }
    })
  };

  // Animación de flip para la imagen
  const imageFlipVariants = {
    front: {
      rotateY: 0,
      transition: {
        duration: 0.8,
        ease: [0.4, 0, 0.2, 1]
      }
    },
    back: {
      rotateY: 180,
      transition: {
        duration: 0.8,
        ease: [0.4, 0, 0.2, 1]
      }
    }
  };

  // Animaciones de aparición escalonada para los elementos internos
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 15,
      scale: 0.95
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 15,
        duration: 0.5
      }
    }
  };

  const featureVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.8,
      y: 8
    },
    visible: { 
      opacity: 1, 
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 250,
        damping: 15
      }
    }
  };

  // Animaciones continuas
  const floatAnimation = {
    y: [0, -6, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  const subtleGlow = {
    background: [
      "linear-gradient(90deg, rgba(30,58,138,0.3) 0%, rgba(37,99,235,0.35) 100%)",
      "linear-gradient(90deg, rgba(30,58,138,0.35) 0%, rgba(37,99,235,0.4) 100%)",
      "linear-gradient(90deg, rgba(30,58,138,0.3) 0%, rgba(37,99,235,0.35) 100%)"
    ],
    transition: {
      duration: 2,
      repeat: Infinity
    }
  };

  const pulseAnimation = {
    scale: [1, 1.02, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  return (
    <section className="w-full h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 relative overflow-hidden">
      {/* Base de glassmorphism azul oscuro */}
      <div className="absolute inset-0">
        {/* Capa base azul oscuro */}
        <div className="absolute inset-0 bg-blue-950/95" />
        
        {/* Gradiente principal azul oscuro */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-800/40 via-blue-700/35 to-blue-900/45 backdrop-blur-3xl" />
        
        {/* Efecto metálico oscuro con brillos */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-500/8 via-transparent to-blue-400/10" />
        
        {/* Patrón de ruido metálico */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            mixBlendMode: 'overlay'
          }}
        />
        
        {/* Reflejos metálicos animados */}
        <div 
          className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-400/30 to-transparent"
          style={{
            animation: 'lightSweep 8s ease-in-out infinite'
          }}
        />
      </div>

      {/* Efecto glassmorphism azul oscuro */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Capas de azul oscuro */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-blue-500/15 to-blue-700/25 backdrop-blur-4xl" />
        
        {/* Brillos metálicos oscuros flotantes */}
        <div 
          className="absolute w-80 h-80 bg-gradient-to-r from-blue-400/15 to-blue-500/10 rounded-full blur-3xl"
          style={{
            animation: 'metalFloat 25s ease-in-out infinite',
            left: '5%',
            top: '15%'
          }}
        />
        
        <div 
          className="absolute w-68 h-68 bg-gradient-to-r from-blue-500/12 to-blue-600/8 rounded-full blur-2xl"
          style={{
            animation: 'metalFloat 20s ease-in-out infinite',
            animationDelay: '8s',
            right: '10%',
            bottom: '25%'
          }}
        />
      </div>

      {/* Efectos de partículas azules oscuras */}
      <div className="absolute inset-0">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-blue-400/15"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 1.2 + 0.3}px`,
              height: `${Math.random() * 1.2 + 0.3}px`,
            }}
            animate={{
              opacity: [0.05, 0.3, 0.05],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: Math.random() * 4 + 3,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>

      {/* Línea de progreso azul oscuro */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-blue-900/40 z-30">
        <motion.div
          className="h-full bg-gradient-to-r from-blue-500 to-blue-400"
          animate={{
            width: isAutoPlaying ? ["0%", "100%"] : "0%"
          }}
          transition={{
            duration: 6,
            repeat: isAutoPlaying ? Infinity : 0,
            ease: "linear"
          }}
        />
      </div>

      {/* Estilos de animación */}
      <style>{`
        @keyframes metalFloat {
          0%, 100% { 
            transform: translate(0, 0) scale(1) rotate(0deg);
            opacity: 0.2;
          }
          25% { 
            transform: translate(20px, -15px) scale(1.1) rotate(45deg);
            opacity: 0.3;
          }
          50% { 
            transform: translate(-15px, 10px) scale(0.95) rotate(90deg);
            opacity: 0.25;
          }
          75% { 
            transform: translate(10px, 15px) scale(1.05) rotate(135deg);
            opacity: 0.28;
          }
        }

        @keyframes lightSweep {
          0%, 100% { 
            transform: translateX(-100%);
            opacity: 0;
          }
          50% { 
            transform: translateX(100%);
            opacity: 0.4;
          }
        }
      `}</style>

      <div className="relative z-10 w-full h-full flex flex-col">
        
        {/* Header más compacto */}
        <motion.div 
          className="pt-8 px-6 text-center"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            type: "spring",
            stiffness: 120,
            damping: 15,
            duration: 0.6
          }}
        >
          <motion.h1 
            className="text-white text-base font-light tracking-wider mb-1"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.5 }}
          >
            ACEITES XTEER
          </motion.h1>
          <motion.p 
            className="text-white/70 text-xs font-light"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
          >
            Tecnología avanzada para Hyundai & Kia
          </motion.p>
        </motion.div>

        {/* Slider principal - MÁS COMPACTO */}
        <div className="flex-1 flex items-center justify-center px-3">
          <div 
            className="relative w-full max-w-sm"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full"
              >
                {/* Tarjeta del producto - MÁS COMPACTA */}
                <motion.div 
                  className="bg-blue-600/15 backdrop-blur-2xl rounded-2xl border border-blue-500/25 p-6 shadow-2xl shadow-blue-600/25 w-full"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  
                  {/* Contenido redistribuido y más compacto */}
                  <div className="space-y-6">
                    
                    {/* Header compacto - Logo y nombre juntos */}
                    <motion.div variants={itemVariants} className="text-center space-y-2">
                      <motion.div 
                        className="text-white/60 text-[10px] font-light tracking-wider uppercase"
                        variants={itemVariants}
                      >
                        TECNOLOGÍA AVANZADA
                      </motion.div>
                      
                      {/* Logo XTEER + Nombre más compacto */}
                      <motion.div 
                        className="flex items-center justify-center gap-1.5 mb-1"
                        variants={itemVariants}
                      >
                        <motion.img 
                          src="/images/Xteer-logo-black.png" 
                          alt="XTEER" 
                          className="h-5 w-auto invert brightness-0"
                          whileHover={{ scale: 1.03 }}
                          transition={{ type: "spring", stiffness: 400 }}
                        />
                        <motion.h2 
                          className="text-white text-lg font-light leading-tight"
                          whileHover={{ scale: 1.01 }}
                        >
                          {oilProducts[currentIndex].name}
                        </motion.h2>
                      </motion.div>
                      
                      <motion.div 
                        className="text-white/90 text-base font-light"
                        variants={itemVariants}
                      >
                        {oilProducts[currentIndex].viscosity}
                      </motion.div>
                      <motion.div 
                        className="text-white/60 text-xs font-light"
                        variants={itemVariants}
                      >
                        {oilProducts[currentIndex].type}
                      </motion.div>
                    </motion.div>

                    {/* Imagen más compacta */}
                    <motion.div variants={itemVariants} className="flex justify-center">
                      <motion.div
                        className="relative cursor-pointer"
                        onClick={toggleImageSide}
                        animate={floatAnimation}
                        whileHover={{ scale: 1.01 }}
                      >
                        <motion.div
                          className="relative"
                          animate={showBack ? "back" : "front"}
                          variants={imageFlipVariants}
                          style={{ transformStyle: "preserve-3d" }}
                        >
                          {/* Frente */}
                          <motion.div className="w-44 h-44" style={{ backfaceVisibility: "hidden" }}>
                            <img
                              src={oilProducts[currentIndex].images.front}
                              alt="Frente del producto"
                              className="w-full h-full object-contain drop-shadow-xl"
                            />
                          </motion.div>
                          {/* Reverso */}
                          <motion.div 
                            className="w-44 h-44 absolute top-0"
                            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                          >
                            <img
                              src={oilProducts[currentIndex].images.back}
                              alt="Reverso del producto"
                              className="w-full h-full object-contain drop-shadow-xl"
                            />
                          </motion.div>
                        </motion.div>

                        {/* Botón de voltear más compacto */}
                        <motion.button
                          onClick={toggleImageSide}
                          className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-white/95 text-blue-900 px-2.5 py-1 rounded-full text-[9px] font-medium border border-blue-300 shadow flex items-center gap-1"
                          whileHover={{ scale: 1.04, y: -1 }}
                          whileTap={{ scale: 0.95 }}
                          animate={pulseAnimation}
                        >
                          <RotateCcw className="w-2.5 h-2.5" />
                          {showBack ? "Frontal" : "Reverso"}
                        </motion.button>
                      </motion.div>
                    </motion.div>

                    {/* Información compacta */}
                    <motion.div variants={containerVariants} className="space-y-4">
                      
                      {/* Descripción más compacta */}
                      <motion.div variants={itemVariants} className="text-center">
                        <motion.p 
                          className="text-white/70 text-xs leading-relaxed font-light px-1"
                          whileHover={{ scale: 1.005 }}
                        >
                          {oilProducts[currentIndex].description}
                        </motion.p>
                      </motion.div>

                      {/* Features más compactos */}
                      <motion.div 
                        className="flex justify-center gap-2"
                        variants={containerVariants}
                      >
                        {oilProducts[currentIndex].features.map((feature, index) => (
                          <motion.span
                            key={feature}
                            variants={featureVariants}
                            className="bg-blue-500/20 text-white px-2.5 py-1 rounded text-[10px] border border-blue-400/25 backdrop-blur-sm whitespace-nowrap"
                            whileHover={{ 
                              scale: 1.04, 
                              backgroundColor: "rgba(59, 130, 246, 0.3)",
                              transition: { type: "spring", stiffness: 400 }
                            }}
                          >
                            {feature}
                          </motion.span>
                        ))}
                      </motion.div>

                      {/* Botón de WhatsApp compacto */}
                      <motion.button
                        onClick={openWhatsApp}
                        className="w-full bg-gradient-to-r from-blue-700 to-blue-800 hover:from-blue-600 hover:to-blue-700 text-white py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-all duration-300 shadow-lg shadow-blue-600/40 relative overflow-hidden"
                        whileHover={{ 
                          scale: 1.008, 
                          y: -1,
                          transition: { type: "spring", stiffness: 400 }
                        }}
                        whileTap={{ scale: 0.99 }}
                        animate={subtleGlow}
                      >
                        {/* Efecto de brillo más sutil */}
                        <motion.div 
                          className="absolute inset-0 bg-gradient-to-r from-blue-300/0 via-blue-200/10 to-blue-300/0"
                          initial={{ x: "-100%" }}
                          whileHover={{ x: "100%" }}
                          transition={{ duration: 0.6 }}
                        />
                        <MessageCircle className="w-3.5 h-3.5 relative z-10" />
                        <span className="font-medium text-xs relative z-10">Cotizar por WhatsApp</span>
                      </motion.button>
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Indicadores de navegación más compactos */}
            <motion.div 
              className="absolute -bottom-5 left-1/2 transform -translate-x-1/2 flex gap-1.5"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              {oilProducts.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'bg-white scale-110' 
                      : 'bg-white/40 hover:bg-white/60'
                  }`}
                  whileHover={{ scale: 1.3 }}
                  whileTap={{ scale: 0.9 }}
                />
              ))}
            </motion.div>
          </div>
        </div>

        {/* Controles de navegación más compactos */}
        <motion.div 
          className="absolute left-2 right-2 top-1/2 transform -translate-y-1/2 flex justify-between pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <motion.button
            onClick={prevSlide}
            className="w-9 h-9 rounded-full bg-blue-600/15 backdrop-blur-sm border border-blue-500/25 text-white flex items-center justify-center pointer-events-auto shadow-lg shadow-blue-600/25"
            whileHover={{ 
              scale: 1.06, 
              backgroundColor: "rgba(37, 99, 235, 0.2)",
              transition: { type: "spring", stiffness: 400 }
            }}
            whileTap={{ scale: 0.95 }}
            animate={pulseAnimation}
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </motion.button>
          <motion.button
            onClick={nextSlide}
            className="w-9 h-9 rounded-full bg-blue-600/15 backdrop-blur-sm border border-blue-500/25 text-white flex items-center justify-center pointer-events-auto shadow-lg shadow-blue-600/25"
            whileHover={{ 
              scale: 1.06, 
              backgroundColor: "rgba(37, 99, 235, 0.2)",
              transition: { type: "spring", stiffness: 400 }
            }}
            whileTap={{ scale: 0.95 }}
            animate={pulseAnimation}
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </motion.button>
        </motion.div>

        {/* Footer más compacto */}
        <motion.div 
          className="pb-8 px-6 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <motion.div 
            className="text-white/40 text-[10px] font-light"
            animate={{ opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {currentIndex + 1} / {oilProducts.length}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
