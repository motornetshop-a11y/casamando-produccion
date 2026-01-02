import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, CheckCircle, MessageCircle, RotateCcw, X, Zap, Shield, Fuel } from "lucide-react";
import { Button } from "@/components/ui/button";

const oilProducts = [
  {
    id: 1,
    name: "XTEER ULTRA SYNTHETIC 10W-40",
    description: "Aceite sintético premium con excelente protección para motores de alto rendimiento y condiciones exigentes.",
    features: [
      "Excelente protección del motor",
      "Excelente protección contra el desgaste",
      "Prevención de LSPI", 
      "Estabilidad térmica superior",
      "Específico para motores GDI/T-GDI"
    ],
    specifications: {
      viscosidad: "10W-40",
      tipo: "Sintético",
      api: "SP",
      acea: "No especificado",
      presentaciones: "1L, 4L, 6L, 200L",
      puntoInflamacion: "214°C",
      puntoFluidez: "-36°C",
      viscosidadCinematica: "85.4 cSt",
      viscosidadIndice: "161",
      garantia: "Certificación API SP"
    },
    images: {
      front: "/images/oil-front-1.png",
      back: "/images/oil-back-1.png"
    },
    icon: Shield,
    color: "from-blue-500 to-blue-700",
    recommended: ["Hyundai Tucson", "Kia Sportage", "Hyundai Creta", "Kia Seltos"]
  },
  {
    id: 2,
    name: "XTEER G700 SP", 
    description: "Aceite sintético premium de última generación desarrollado específicamente por HYUNDAI para motores modernos con tecnología GDI y turboalimentación.",
    features: [
      "Excelente protección del motor",
      "Excelente protección contra el desgaste",
      "Prevención de LSPI",
      "Específico para motores GDI",
      "Certificación API SP/GF-6"
    ],
    specifications: {
      viscosidad: "10W-30", 
      tipo: "Sintético Premium",
      api: "SP/GF-6",
      acea: "No especificado",
      presentaciones: "1L, 4L, 5L, 6L, 200L", 
      densidad: "0.865 g/cm³",
      puntoInflamacion: "230°C",
      puntoFluidez: "-35°C",
      viscosidadCinematica: "85.3 cSt", 
      viscosidadIndice: "155",
      garantia: "Aprobado HYUNDAI"
    },
    images: {
      front: "/images/oil-front-2.png",
      back: "/images/oil-back-2.png" 
    },
    icon: Zap,
    color: "from-green-500 to-green-700",
    recommended: ["Hyundai Accent", "Kia Rio", "Hyundai Elantra", "Kia Cerato"]
  },
  {
    id: 3,
    name: "XTEER HEAVY DUTY 15W-40",
    description: "Aceite sintético para vehículos diésel pesados con excelente protección y rendimiento.",
    features: [
      "Prevención mejorada de hollín",
      "Rendimiento mejorado en arranque",
      "Limpieza excelente del motor",
      "Extiende la vida de motores de alto kilometraje",
      "Protección excepcional contra el desgaste"
    ],
    specifications: {
      viscosidad: "15W-40",
      tipo: "Sintético",
      api: "CI-4/SL", 
      acea: "E7",
      presentaciones: "1L, 4L, 5L, 6L, 18L, 20L, 200L, Bulk",
      puntoInflamacion: "228°C",
      puntoFluidez: "-30°C",
      viscosidadCinematica: "116.9 cSt",
      viscosidadIndice: "135", 
      garantia: "MB 228.3, Volvo VDS-3"
    },
    images: {
      front: "/images/oil-front-3.png",
      back: "/images/oil-back-3.png"
    },
    icon: Fuel,
    color: "from-purple-500 to-purple-700", 
    recommended: ["Camiones pesados", "Buses", "Maquinaria industrial", "Vehículos diésel comerciales"]
  }
];

export function OilBrochureSection() {
  const [currentProduct, setCurrentProduct] = useState(0);
  const [showSpecs, setShowSpecs] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showBack, setShowBack] = useState(false);
  const [direction, setDirection] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const autoPlayRef = useRef(null);

  // Efecto universo con canvas - SOLO PARA MÓVIL
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let stars: Array<{x: number, y: number, size: number, brightness: number}> = [];
    const resizeCanvas = () => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const createStars = () => {
      stars.length = 0;
      const starCount = 15;
      
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height, 
          size: Math.random() * 1.5,
          brightness: Math.random() * 0.8
        });
      }
    };

    createStars();

    const animate = () => {
      ctx.fillStyle = 'rgba(15, 15, 35, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      stars.forEach(star => {
        star.brightness = 0.4 + Math.sin(Date.now() * 0.002 + star.x) * 0.4;
        
        ctx.fillStyle = `rgba(255, 255, 255, ${star.brightness})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      });

      setTimeout(animate, 33);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  // Auto-play para el slider
  useEffect(() => {
    // autoPlayRef.current = setInterval(() => {
      setDirection(1);
      setCurrentProduct((prev) => (prev + 1) % oilProducts.length);
    // }, 5000);

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, []);

  const nextProduct = () => {
    console.log('🎯 NEXT BUTTON - FORZANDO RERENDER');
    const newIndex = (currentProduct + 1) % oilProducts.length;
    console.log('🔄 Cambiando:', currentProduct, '→', newIndex);
    
    // Resetear estados primero
    setShowSpecs(false);
    setShowBack(false);
    setDirection(1);
    
    // Forzar rerender con timeout
    setTimeout(() => {
      setCurrentProduct(newIndex);
      console.log('✅ Estado actualizado a:', newIndex);
    }, 0);
    
    resetAutoPlay();
  };

  const prevProduct = () => {
    console.log('🎯 PREV BUTTON - FORZANDO RERENDER');
    const newIndex = (currentProduct - 1 + oilProducts.length) % oilProducts.length;
    console.log('🔄 Cambiando:', currentProduct, '→', newIndex);
    
    // Resetear estados primero
    setShowSpecs(false);
    setShowBack(false);
    setDirection(-1);
    
    // Forzar rerender con timeout
    setTimeout(() => {
      setCurrentProduct(newIndex);
      console.log('✅ Estado actualizado a:', newIndex);
    }, 0);
    
    resetAutoPlay();
  };

  const selectProduct = (index: number) => {
    setDirection(index > currentProduct ? 1 : -1);
    setCurrentProduct(index);
    setShowSpecs(false);
    setShowBack(false);
    resetAutoPlay();
  };

  const resetAutoPlay = () => {
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
    }
    // autoPlayRef.current = setInterval(() => {
      setDirection(1);
      setCurrentProduct((prev) => (prev + 1) % oilProducts.length);
    // }, 5000);
  };

  const openWhatsApp = () => {
    const phoneNumber = '3104852837';
    const product = oilProducts[currentProduct];
    const message = `Hola, estoy interesado en el aceite ${product.name}. ¿Podrían brindarme más información, recomendación para mi vehículo y cotización?`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const openModal = () => {
    setShowModal(true);
    setShowBack(false);
  };

  const closeModal = () => {
    setShowModal(false);
    setShowBack(false);
  };

  const toggleImageSide = () => {
    setShowBack(!showBack);
  };

  const formatSpecKey = (key: string) => {
    const formatMap: { [key: string]: string } = {
      viscosidad: "VISCOSIDAD",
      tipo: "TIPO",
      api: "API",
      acea: "ACEA", 
      presentaciones: "PRESENTACIONES",
      densidad: "DENSIDAD",
      puntoInflamacion: "P. INFLAMACIÓN",
      puntoFluidez: "P. FLUIDEZ",
      viscosidadCinematica: "VISC. CINEMÁTICA",
      viscosidadIndice: "ÍNDICE VISC.",
      garantia: "GARANTÍA"
    };
    return formatMap[key] || key;
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 200 : -200,
      opacity: 0,
      scale: 0.9
    }),
    center: {
      x: 0,
      opacity: 1, 
      scale: 1
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -200 : 200,
      opacity: 0,
      scale: 0.9
    })
  };

  const modalVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: {
        duration: 0.2
      }
    }
  };

  const imageFlipVariants = {
    front: {
      rotateY: 0,
      transition: {
        duration: 0.6,
        ease: "easeInOut"
      }
    },
    back: {
      rotateY: 180,
      transition: {
        duration: 0.6,
        ease: "easeInOut"
      }
    }
  };

  const IconComponent = oilProducts[currentProduct].icon;

  return (
    <section id="aceites-xteer" className="relative w-full h-screen overflow-hidden">
      {/* FONDO DIVIDIDO: UNIVERSO EN MÓVIL - CARRETERA EN DESKTOP */}
      <div className="absolute inset-0">
        {/* PARA MÓVIL: FONDO UNIVERSO COMPLETO CON OVERLAY MÁS CLARO */}
        <div className="absolute inset-0 lg:hidden bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900">
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none"
          />
          {/* OVERLAY MÁS CLARO PARA MEJOR VISIBILIDAD */}
          <div className="absolute inset-0 bg-black/10" />
        </div>
        
        {/* PARA DESKTOP: CARRETERA IZQUIERDA - BLANCO DERECHA */}
        <div className="hidden lg:block absolute inset-0">
          <div 
            className="absolute inset-0 lg:w-1/2 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('/images/carretera2.JPG')",
            }}
          >
            <div className="absolute inset-0 bg-black/20" />
          </div>
          <div className="absolute inset-0 lg:left-1/2 lg:w-1/2 bg-white" />
        </div>
      </div>

      {/* LÍNEA NEON INFERIOR */}
      {/* CONTENIDO PRINCIPAL - ESTRUCTURA MÁS COMPACTA PARA MÓVIL */}
      <div className="relative z-10 w-full h-screen">
        <div className="container mx-auto px-3 sm:px-4 lg:px-8 h-full">
          <div className="flex flex-col lg:flex-row h-full items-center justify-center">
            
            {/* LADO IZQUIERDO - SLIDER COMPACTO PARA MÓVIL */}
            <div className="w-full lg:w-1/2 flex items-center justify-center pt-0 pb-60 lg:pt-2 lg:pb-72">
              <div className="relative w-full max-w-[280px] sm:max-w-sm lg:max-w-md text-left pl-6">
                <div className="relative h-60 sm:h-68 lg:h-76">
                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                      key={currentProduct}
                      custom={direction}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{
                        x: { type: "spring", stiffness: 200, damping: 25 },
                        opacity: { duration: 0.3 },
                        scale: { duration: 0.3 }
                      }}
                      className="w-full h-full"
                    >
                      {/* CARD DEL PRODUCTO - MÁS COMPACTA */}
                      <motion.div
                        className="bg-white/20 backdrop-blur-sm rounded-xl p-3 sm:p-4 shadow-2xl border border-white/30 relative overflow-hidden cursor-pointer group"
                        onClick={openModal}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {/* BOTÓN VER DETALLES - MÁS COMPACTO */}

                        {/* IMAGEN DEL ACEITE - MÁS PEQUEÑA EN MÓVIL */}
                        <motion.div
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ type: "tween", duration: 0.4 }}
                          className="flex justify-center mb-2 sm:mb-3 group-hover:scale-105 transition-transform duration-300"
                        >
                                                  <motion.div
                          className="relative w-40 h-52 sm:w-48 sm:h-60 lg:w-52 lg:h-64 mx-auto"
                          animate={{ rotateY: showBack ? 180 : 0 }}
                          transition={{ duration: 0.6 }}
                          style={{ transformStyle: "preserve-3d" }}
                        >
                          <div className="absolute inset-0 w-full h-full" style={{ backfaceVisibility: "hidden" }}>
                            <img 
                              src={oilProducts[currentProduct].images.front}
                              alt={oilProducts[currentProduct].name}
                              className="w-full h-full object-contain drop-shadow-2xl"
                            />
                          </div>
                          <div className="absolute inset-0 w-full h-full" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
                            <img 
                              src={oilProducts[currentProduct].images.back}
                              alt={`Reverso ${oilProducts[currentProduct].name}`}
                              className="w-full h-full object-contain drop-shadow-2xl"
                            />
                          </div>
                        </motion.div>
                          <motion.button onClick={(e) => { e.stopPropagation(); setShowBack(!showBack); }} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="absolute bottom-2 right-2 bg-white/90 backdrop-blur-sm text-gray-700 px-3 py-1.5 rounded-full text-[10px] sm:text-[11px] font-medium border border-gray-300 shadow-lg flex items-center gap-1.5 hover:bg-white transition-colors duration-200 z-10"><RotateCcw className="w-3 h-3" />{showBack ? "Vista Frontal" : "Vista Posterior"}</motion.button>                        </motion.div>

                        {/* INFORMACIÓN COMPACTA - TEXTO MÁS PEQUEÑO */}
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.6 }}
                          className="text-center"
                        >
                          <div className="text-[12px] text-gray-100 font-medium mb-1">PRESENTACIONES</div>
                          <div className="text-[13px] text-white font-bold">
                            {oilProducts[currentProduct].specifications.presentaciones}
                          </div>
                        </motion.div>
                        {/* BOTÓN VER DETALLES - DEBAJO DE PRESENTACIONES */}
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="flex justify-center mt-3 z-20"
                        >
                          <div className="bg-white/95 text-gray-900 px-4 py-2 rounded-full text-[12px] font-bold backdrop-blur-sm border border-white/40 shadow-lg">
                            VER DETALLES
                          </div>
                        
                        </motion.div>
                      </motion.div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* INDICADORES - MÁS COMPACTOS */}
                <div className="flex justify-center gap-1 ">
                  {oilProducts.map((_, index) => (
                    <motion.button
                      key={index}
                      onClick={() => selectProduct(index)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        index === currentProduct 
                          ? 'bg-white shadow-lg' 
                          : 'bg-gray-400 hover:bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* LADO DERECHO - INFORMACIÓN ULTRA COMPRIMIDA */}
            <div className="w-full lg:w-1/2 bg-white lg:bg-transparent flex items-center justify-center pt-12 pb-40 lg:pt-20 lg:pb-48">
              <div className="relative w-full max-w-[280px] sm:max-w-sm lg:max-w-md text-left pl-6">
                    <motion.div
                      className="absolute left-0 top-0 bottom-0 w-0.5 bg-black"
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                    />
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  className="space-y-0.5 sm:space-y-1"
                >
                  {/* LOGO XTEER Y TEXTO - COMPRIMIDO */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="flex items-baseline justify-start gap-2"
                  >
                    <img 
                      src="/images/Xteer-logo-black.png"
                      alt="XTEER"
                      className="h-[26px] object-contain filter contrast-125"
                    />
                    <h3 className="text-[15px] sm:text-[17px] lg:text-[20px] font-bold text-gray-900 lg:text-gray-800 leading-tight ">
                      {oilProducts[currentProduct].name.replace("XTEER ", "")}
                    </h3>
                  </motion.div>

                  {/* DESCRIPCIÓN - COMPRIMIDA */}
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-[12px] sm:text-[13px] text-gray-800 lg:text-gray-700 leading-tight font-medium mb-2 text-left"
                  >
                    {oilProducts[currentProduct].description}
                  </motion.p>

                  {/* VEHÍCULOS RECOMENDADOS - COMPRIMIDO */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="mb-2"
                  >
                    <h4 className="text-[12px] font-semibold text-gray-800 lg:text-gray-700 tracking-wide mb-1 text-left">
                      RECOMENDADO PARA:
                    </h4>
                    <div className="flex flex-wrap gap-1 justify-start">
                      {oilProducts[currentProduct].recommended.map((vehicle, index) => (
                        <motion.span
                          key={vehicle}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.2, delay: 0.7 + index * 0.1 }}
                          className="inline-block bg-blue-100 text-blue-800 px-2 py-1 rounded text-[10px] font-semibold border border-blue-200"
                        >
                          {vehicle}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>

                  {/* CARACTERÍSTICAS - COMPRIMIDAS */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="mb-2"
                  >
                    <h4 className="text-[13px] sm:text-[14px] font-bold text-gray-900 lg:text-gray-800 tracking-wide border-b border-gray-300 lg:border-gray-200 pb-1 mb-1 text-left">
                      BENEFICIOS PRINCIPALES
                    </h4>
                    <div className="space-y-1">
                      {oilProducts[currentProduct].features.map((feature, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.2, delay: 1.0 + index * 0.1 }}
                          className="flex items-start gap-2 p-1.5 rounded hover:bg-blue-50 transition-colors duration-200"
                        >
                          <div className="w-3 h-3 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <CheckCircle className="w-2 h-2 text-white" />
                          </div>
                          <span className="text-[11px] sm:text-[12px] text-gray-800 leading-tight font-medium flex-1">
                            {feature}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>

                  {/* QR CODE AL LADO DERECHO DE BENEFICIOS */}
                  <div className="hidden lg:flex justify-start mt-4">
                    <div className="bg-white p-1.5 rounded shadow border border-gray-200">
                      <img 
                        src="/images/QR.png" 
                        alt="QR Code Casa Mando"
                        className="w-16 h-16 object-contain"
                      />
                      <p className="text-[9px] text-gray-600 text-center mt-1 font-medium">
                        Escanear QR
                      </p>
                    </div>
                  </div>

                  {/* BOTÓN ESPECIFICACIONES - COMPRIMIDO */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.4 }}
                    className="pt-1"
                  >
                    <Button
                      onClick={() => setShowSpecs(!showSpecs)}
                      variant="outline"
                      size="sm"
                      className="w-full border border-gray-400 text-gray-800 hover:bg-gray-100 px-2 py-1.5 text-[11px] font-bold rounded transition-all duration-300 text-left"
                    >
                      {showSpecs ? "▲ ESPECIFICACIONES" : "▼ ESPECIFICACIONES"}
                    </Button>
                  </motion.div>

                  {/* ESPECIFICACIONES TÉCNICAS - COMPRIMIDAS */}
                  <AnimatePresence>
                    {showSpecs && (
                      <motion.div
                        initial={{ opacity: 0, maxHeight: 0 }}
                        animate={{ opacity: 1, maxHeight: 200 }}
                        exit={{ opacity: 0, maxHeight: 0 }}
                        transition={{ duration: 0.15 }}
                        className="overflow-hidden"
                      >
                        <div className="bg-white rounded-lg p-2 shadow border border-gray-200 ">
                          <h4 className="text-[12px] font-bold text-gray-900 mb-2 text-center border-b border-gray-300 pb-1">
                            ESPECIFICACIONES TÉCNICAS
                          </h4>
                          <div className="space-y-1 max-h-28 overflow-y-auto">
                            {Object.entries(oilProducts[currentProduct].specifications).map(([key, value], index) => (
                              <motion.div
                                key={key}
                                initial={{ opacity: 0, x: -5 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.1, delay: index * 0.01 }}
                                className="flex justify-between items-center py-1 px-2 bg-gray-50 rounded hover:bg-blue-100 transition-colors duration-150 border border-gray-200 text-[10px]"
                              >
                                <span className="font-bold text-gray-800 truncate pr-1">
                                  {formatSpecKey(key)}
                                </span>
                                <span className="font-bold text-blue-800 bg-blue-100 px-1 py-0.5 rounded shadow-sm whitespace-nowrap">
                                  {value}
                                </span>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* BOTÓN WHATSAPP - COMPRIMIDO */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.6 }}
                    className="pt-2"
                  >
                    <motion.button
                      onClick={openWhatsApp}
                      className="w-full bg-green-600 hover:bg-green-700 text-white font-bold px-3 py-2 rounded text-[13px] flex items-center gap-1 justify-start shadow hover:shadow transition-all duration-300 border border-green-700"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <MessageCircle className="w-3 h-3" />
                      <span className="font-bold tracking-wide">COTIZAR POR WHATSAPP</span>
                    </motion.button>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* CONTROLES DE NAVEGACIÓN */}
        <div className="absolute bottom-32 lg:bottom-36 left-[49.9%] transform -translate-x-1/2 z-50">
          <div className="flex gap-3">
            <motion.button
              onClick={prevProduct}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-7 h-7 lg:w-9 lg:h-9 rounded-full bg-white border-2 border-gray-400 text-gray-800 hover:bg-white hover:border-gray-500 transition-all duration-300 shadow-lg flex items-center justify-center z-50"
            >
              <ChevronLeft className="w-3.5 h-3.5 lg:w-4.5 lg:h-4.5" />
            </motion.button>
            <motion.button
              onClick={nextProduct}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-7 h-7 lg:w-9 lg:h-9 rounded-full bg-white border-2 border-gray-400 text-gray-800 hover:bg-white hover:border-gray-500 transition-all duration-300 shadow-lg flex items-center justify-center z-50"
            >
              <ChevronRight className="w-3.5 h-3.5 lg:w-4.5 lg:h-4.5" />
            </motion.button>
          </div>
        </div>
      </div>

                  {/* MODAL ULTRA COMPACTO - DOS COLUMNAS */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-2"
            onClick={closeModal}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", damping: 30 }}
              className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden border border-gray-200"
              onClick={(e) => e.stopPropagation()}
            >
              {/* HEADER MINIMALISTA */}
              <div className="flex justify-between items-center p-3 border-b border-gray-100 bg-white">
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-gray-900 truncate">
                    {oilProducts[currentProduct].name}
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5 truncate">
                    {oilProducts[currentProduct].specifications.viscosidad} • {oilProducts[currentProduct].specifications.tipo}
                  </p>
                </div>
                <motion.button
                  onClick={closeModal}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-6 h-6 rounded flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors ml-2 flex-shrink-0"
                >
                  <X className="w-3 h-3" />
                </motion.button>
              </div>

              {/* CONTENIDO EN DOS COLUMNAS ULTRA COMPACTO */}
              <div className="flex flex-col lg:flex-row max-h-[calc(90vh-50px)]">
                {/* COLUMNA IZQUIERDA - IMAGEN */}
                <div className="lg:w-2/5 p-3 bg-gradient-to-br from-gray-50 to-white border-b lg:border-b-0 lg:border-r border-gray-100">
                  <div className="flex flex-col items-center h-full">
                    <motion.div
                      className="relative w-32 h-40 sm:w-36 sm:h-48 cursor-pointer"
                      onClick={toggleImageSide}
                      whileHover={{ scale: 1.02 }}
                    >
                      <motion.div
                        className="w-full h-full"
                        animate={showBack ? "back" : "front"}
                        variants={imageFlipVariants}
                        style={{ transformStyle: "preserve-3d" }}
                      >
                        <motion.div className="absolute inset-0 w-full h-full" style={{ backfaceVisibility: "hidden" }}>
                          <img 
                            src={oilProducts[currentProduct].images.front}
                            alt={`Vista Frontal ${oilProducts[currentProduct].name.replace("XTEER ", "")}`}
                            className="w-full h-full object-contain drop-shadow-md"
                          />
                        </motion.div>
                        <motion.div className="absolute inset-0 w-full h-full" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
                          <img 
                            src={oilProducts[currentProduct].images.back}
                            alt={`Vista Posterior ${oilProducts[currentProduct].name.replace("XTEER ", "")}`}
                            className="w-full h-full object-contain drop-shadow-md"
                          />
                        </motion.div>
                      </motion.div>
                      <motion.button
                        onClick={toggleImageSide}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="absolute bottom-1 right-1 bg-white/95 text-gray-700 px-2 py-0.5 rounded text-[9px] font-medium border border-gray-300 shadow-sm flex items-center gap-1 hover:bg-white transition-colors"
                      >
                        <RotateCcw className="w-2.5 h-2.5" />
                        {showBack ? "Frontal" : "Posterior"}
                      </motion.button>
                    </motion.div>
                    <div className="mt-2 text-center">
                      <span className="inline-block bg-blue-50 text-blue-700 px-2 py-0.5 rounded text-[9px] font-medium border border-blue-200">
                        {showBack ? "POSTERIOR" : "FRONTAL"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* COLUMNA DERECHA - INFORMACIÓN ULTRA COMPACTA */}
                <div className="lg:w-3/5 flex flex-col max-h-[calc(90vh-100px)]">
                  <div className="flex-1 overflow-y-auto p-3 space-y-3">
                    {/* DESCRIPCIÓN ULTRA COMPACTA */}
                    <div>
                      <h4 className="text-xs font-semibold text-gray-900 mb-1 flex items-center gap-1">
                        <div className="w-1 h-1 bg-blue-500 rounded-full flex-shrink-0"></div>
                        DESCRIPCIÓN
                      </h4>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        {oilProducts[currentProduct].description}
                      </p>
                    </div>

                    {/* VEHÍCULOS ULTRA COMPACTOS */}
                    <div>
                      <h4 className="text-xs font-semibold text-gray-900 mb-1 flex items-center gap-1">
                        <div className="w-1 h-1 bg-green-500 rounded-full flex-shrink-0"></div>
                        VEHÍCULOS
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {oilProducts[currentProduct].recommended.map((vehicle, index) => (
                          <span
                            key={vehicle}
                            className="inline-block bg-green-50 text-green-700 px-1.5 py-0.5 rounded text-[9px] font-medium border border-green-200"
                          >
                            {vehicle}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* CARACTERÍSTICAS ULTRA COMPACTAS */}
                    <div>
                      <h4 className="text-xs font-semibold text-gray-900 mb-1 flex items-center gap-1">
                        <div className="w-1 h-1 bg-purple-500 rounded-full flex-shrink-0"></div>
                        CARACTERÍSTICAS
                      </h4>
                      <div className="space-y-1">
                        {oilProducts[currentProduct].features.map((feature, index) => (
                          <div
                            key={index}
                            className="flex items-start gap-1.5 p-1.5 rounded bg-gray-50 border border-gray-200"
                          >
                            <CheckCircle className="w-2.5 h-2.5 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-xs text-gray-700 leading-tight flex-1">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* BOTÓN WHATSAPP COMPACTO */}
                  <div className="p-3 border-t border-gray-100 bg-white sticky bottom-0">
                    <motion.button
                      onClick={openWhatsApp}
                      className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold px-3 py-2 rounded text-xs flex items-center gap-1.5 justify-center shadow-sm hover:shadow transition-all"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      <MessageCircle className="w-3 h-3" />
                      <span>Cotizar por WhatsApp</span>
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
