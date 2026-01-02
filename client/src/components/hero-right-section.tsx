import { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

export function HeroRightSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [currentFeature, setCurrentFeature] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [isMobileLoaded, setIsMobileLoaded] = useState(false);

  // Función para hacer scroll a la sección de aceites Xteer
  const scrollToOilSection = () => {
    const element = document.getElementById("aceites-xteer");
    if (element) {
      const navbarHeight = 64;
      const elementPosition = element.offsetTop;
      const offsetPosition = elementPosition - navbarHeight;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  // Detectar dispositivo y cargar inmediatamente el fondo - OPTIMIZADO
  useEffect(() => {
    const checkDevice = () => window.innerWidth < 1024;
    
    if (checkDevice()) {
      const timer = setTimeout(() => {
        setIsMobileLoaded(true);
      }, 50);
      return () => clearTimeout(timer);
    } else {
      setIsMobileLoaded(true);
    }
  }, []);

  // Observer optimizado
  useEffect(() => {
    if (!isMobileLoaded) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          setHasAnimated(true);
        } else {
          setIsInView(false);
        }
      },
      { 
        threshold: 0.3,
        rootMargin: '-50px 0px -50px 0px'
      }
    );

    const section = document.getElementById('hero-right-section');
    if (section) observer.observe(section);

    return () => {
      if (section) observer.unobserve(section);
    };
  }, [isMobileLoaded]);

  // Efecto de estrellas MEJORADO - MÁS ESTRELLAS Y GRADIENTE CÓSMICO ANIMADO
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const stars: Array<{
      x: number, 
      y: number, 
      size: number,
      baseBrightness: number,
      currentBrightness: number,
      pulseSpeed: number,
      pulsePhase: number,
      shape: number,
      rotation: number,
      rotationSpeed: number,
      isBrightStar: boolean,
      colorVariant: number
    }> = [];
    
    let animationId: number;
    let time = 0;

    const resizeCanvas = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      if (width < 1024) {
        canvas.width = width;
        canvas.height = height;
      } else {
        canvas.width = width / 2;
        canvas.height = height;
      }
      createStars();
    };

    const createStars = () => {
      stars.length = 0;
      // MUCHAS MÁS ESTRELLAS
      const starCount = window.innerWidth < 768 ? 200 : 
                       window.innerWidth < 1024 ? 300 : 450;
      
      for (let i = 0; i < starCount; i++) {
        const size = Math.random();
        let starSize, baseBrightness, pulseSpeed, isBrightStar, colorVariant;
        
        // 20% estrellas brillantes especiales
        isBrightStar = Math.random() < 0.2;
        colorVariant = Math.random();
        
        if (isBrightStar) {
          // Estrellas brillantes con variación de color
          starSize = Math.random() * 1.5 + 0.8;
          baseBrightness = Math.random() * 0.5 + 0.3;
          pulseSpeed = Math.random() * 0.001 + 0.0005;
        } else if (size > 0.9) {
          // Estrellas normales brillantes
          starSize = Math.random() * 1.0 + 0.5;
          baseBrightness = Math.random() * 0.4 + 0.2;
          pulseSpeed = Math.random() * 0.002 + 0.001;
        } else if (size > 0.7) {
          // Estrellas medianas
          starSize = Math.random() * 0.7 + 0.3;
          baseBrightness = Math.random() * 0.3 + 0.15;
          pulseSpeed = Math.random() * 0.003 + 0.0015;
        } else {
          // Estrellas tenues - la mayoría
          starSize = Math.random() * 0.5 + 0.1;
          baseBrightness = Math.random() * 0.2 + 0.05;
          pulseSpeed = Math.random() * 0.006 + 0.003;
        }

        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height, 
          size: starSize,
          baseBrightness: baseBrightness,
          currentBrightness: 0,
          pulseSpeed: pulseSpeed,
          pulsePhase: Math.random() * Math.PI * 2,
          shape: Math.floor(Math.random() * 4),
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.001,
          isBrightStar: isBrightStar,
          colorVariant: colorVariant
        });
      }
    };

    const getStarColor = (isBrightStar: boolean, colorVariant: number, alpha: number) => {
      if (isBrightStar) {
        if (colorVariant < 0.3) {
          return `rgba(255, 255, 220, ${alpha})`; // Amarillo cálido
        } else if (colorVariant < 0.6) {
          return `rgba(220, 240, 255, ${alpha})`; // Azul claro
        } else {
          return `rgba(255, 220, 180, ${alpha})`; // Naranja suave
        }
      } else {
        return `rgba(255, 255, 255, ${alpha})`; // Blanco para estrellas normales
      }
    };

    const drawStarShape = (
      ctx: CanvasRenderingContext2D, 
      x: number, 
      y: number, 
      size: number, 
      shape: number, 
      rotation: number,
      brightness: number,
      isBrightStar: boolean,
      colorVariant: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      
      const alpha = brightness;
      const starColor = getStarColor(isBrightStar, colorVariant, alpha);
      
      switch (shape) {
        case 0:
          ctx.beginPath();
          ctx.arc(0, 0, size * 0.4, 0, Math.PI * 2);
          ctx.fillStyle = starColor;
          ctx.fill();
          
          // Efecto de glow para estrellas brillantes (CORREGIDO)
          if (isBrightStar && brightness > 0.3) {
            ctx.beginPath();
            ctx.arc(0, 0, size * 1.5, 0, Math.PI * 2);
            const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 1.5);
            
            // Usar colores base sin alpha para el gradient
            let baseColor;
            if (colorVariant < 0.3) {
              baseColor = '255, 255, 220'; // Amarillo cálido
            } else if (colorVariant < 0.6) {
              baseColor = '220, 240, 255'; // Azul claro
            } else {
              baseColor = '255, 220, 180'; // Naranja suave
            }
            
            gradient.addColorStop(0, `rgba(${baseColor}, 0.3)`);
            gradient.addColorStop(1, 'transparent');
            ctx.fillStyle = gradient;
            ctx.fill();
          }
          break;
          
        case 1:
          ctx.beginPath();
          ctx.moveTo(-size, 0);
          ctx.lineTo(size, 0);
          ctx.moveTo(0, -size);
          ctx.lineTo(0, size);
          ctx.strokeStyle = starColor;
          ctx.lineWidth = size * 0.15;
          ctx.stroke();
          break;
          
        case 2:
          ctx.beginPath();
          ctx.moveTo(0, -size);
          ctx.lineTo(size * 0.6, 0);
          ctx.lineTo(0, size);
          ctx.lineTo(-size * 0.6, 0);
          ctx.closePath();
          ctx.fillStyle = starColor;
          ctx.fill();
          break;
          
        case 3:
          ctx.beginPath();
          for (let i = 0; i < 4; i++) {
            const angle = (i * Math.PI) / 2;
            ctx.moveTo(0, 0);
            ctx.lineTo(Math.cos(angle) * size, Math.sin(angle) * size);
          }
          ctx.strokeStyle = starColor;
          ctx.lineWidth = size * 0.12;
          ctx.stroke();
          break;
      }
      
      ctx.restore();
    };

    resizeCanvas();
    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(canvas);

    const animate = (currentTime: number) => {
      time = currentTime * 0.001; // Convertir a segundos
      
      // Limpiar canvas con negro espacial profundo
      ctx.fillStyle = '#0A0E1A';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // GRADIENTES CÓSMICOS ANIMADOS - EFECTO REALISTA
      
      // Nebulosa central azul profunda (animada)
      const centerX = canvas.width * 0.6;
      const centerY = canvas.height * 0.4;
      const pulse1 = Math.sin(time * 0.1) * 0.2 + 0.8;
      
      const nebula1 = ctx.createRadialGradient(
        centerX, centerY, 0,
        centerX, centerY, canvas.width * 0.6 * pulse1
      );
      nebula1.addColorStop(0, 'rgba(20, 40, 80, 0.4)');
      nebula1.addColorStop(0.5, 'rgba(15, 30, 60, 0.2)');
      nebula1.addColorStop(1, 'transparent');
      
      ctx.fillStyle = nebula1;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Nebulosa secundaria púrpura-azul (animada)
      const pulse2 = Math.sin(time * 0.15 + 1) * 0.3 + 0.7;
      const nebula2 = ctx.createRadialGradient(
        canvas.width * 0.3, canvas.height * 0.7, 0,
        canvas.width * 0.3, canvas.height * 0.7, canvas.width * 0.4 * pulse2
      );
      nebula2.addColorStop(0, 'rgba(40, 20, 80, 0.3)');
      nebula2.addColorStop(0.7, 'rgba(25, 10, 50, 0.15)');
      nebula2.addColorStop(1, 'transparent');
      
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = nebula2;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Nebulosa terciaria azul verdosa (animada)
      const pulse3 = Math.sin(time * 0.2 + 2) * 0.25 + 0.75;
      const nebula3 = ctx.createRadialGradient(
        canvas.width * 0.8, canvas.height * 0.2, 0,
        canvas.width * 0.8, canvas.height * 0.2, canvas.width * 0.3 * pulse3
      );
      nebula3.addColorStop(0, 'rgba(20, 60, 70, 0.25)');
      nebula3.addColorStop(0.6, 'rgba(15, 40, 50, 0.12)');
      nebula3.addColorStop(1, 'transparent');
      
      ctx.fillStyle = nebula3;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Restaurar modo de composición
      ctx.globalCompositeOperation = 'source-over';

      // Capa de polvo estelar sutil
      const dustGradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      dustGradient.addColorStop(0, 'rgba(30, 50, 90, 0.1)');
      dustGradient.addColorStop(0.5, 'rgba(40, 60, 110, 0.08)');
      dustGradient.addColorStop(1, 'rgba(25, 45, 80, 0.12)');
      
      ctx.fillStyle = dustGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Animación de estrellas
      stars.forEach(star => {
        // Pulso base natural
        const basePulse = Math.sin(currentTime * star.pulseSpeed + star.pulsePhase);
        
        // Pulso adicional para estrellas brillantes
        let extraPulse = 0;
        if (star.isBrightStar) {
          const brightPulse = Math.sin(currentTime * 0.002 + star.colorVariant * Math.PI * 2);
          extraPulse = brightPulse * 0.4;
        }
        
        const targetBrightness = star.baseBrightness * (
          (basePulse > 0 ? Math.pow(basePulse, 0.7) : 0) + extraPulse
        );
        
        star.currentBrightness += (targetBrightness - star.currentBrightness) * 0.1;
        star.rotation += star.rotationSpeed;

        if (star.currentBrightness > 0.005) {
          drawStarShape(
            ctx, 
            star.x, 
            star.y, 
            star.size, 
            star.shape, 
            star.rotation,
            star.currentBrightness,
            star.isBrightStar,
            star.colorVariant
          );
        }

        // Ocasionalmente, reiniciar fase para variación natural
        if (Math.random() < 0.0003) {
          star.pulsePhase = Math.random() * Math.PI * 2;
        }
      });

      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      resizeObserver.disconnect();
      cancelAnimationFrame(animationId);
    };
  }, []);

  // Rotación automática de features
  useEffect(() => {
    if (!isInView) return;

    const interval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % features.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isInView]);

  const features = [
    {
      title: "TECNOLOGÍA SYNTHETIC",
      description: "Protección superior para motores modernos"
    },
    {
      title: "EFICIENCIA COMPROBADA", 
      description: "+30% economía de combustible"
    },
    {
      title: "CERTIFICACIÓN API SP",
      description: "Máximo estándar de calidad internacional"
    }
  ];

  return (
    <motion.div
      id="hero-right-section"
      initial={{ opacity: 0, x: 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
      transition={{ duration: 0.8 }}
      className="relative w-full lg:w-1/2 h-full min-h-screen lg:min-h-screen"
      style={{
        background: 'transparent' // Usamos solo el canvas para efectos
      }}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/15" />

      {/* CONTENIDO - MÁS ESPACIO ENTRE MARGEN IZQUIERDO Y LÍNEA */}
      <div className="relative z-10 w-full h-full flex justify-start items-start px-8 lg:px-16 text-white">
        
        <div className="w-full max-w-md ml-12 lg:ml-4 flex flex-col justify-start items-start h-full py-20 lg:pt-48 lg:pb-8">
          
          {/* LÍNEA VERTICAL - MÁS SEPARADA DEL MARGEN IZQUIERDO */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="absolute left-10 lg:left-16 top-48 lg:top-48 bottom-8 w-0.5 bg-white/40 origin-top"
          />

          {/* CONTENIDO - ALINEADO A LA IZQUIERDA */}
          <div className="space-y-8 lg:space-y-8 text-left">
            
            <motion.div 
              className="w-full"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <motion.h2 
                className="text-3xl lg:text-4xl font-light mb-4 lg:mb-3 tracking-wide leading-tight"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: 0.7 }}
              >
                TECNOLOGÍA
                <motion.div 
                  className="block mt-3 lg:mt-2"
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                  transition={{ duration: 0.5, delay: 0.9 }}
                >
                  <img 
                    src="/images/Xteer-logo-black.png" 
                    alt="XTEER" 
                    className="h-8 lg:h-10 w-auto invert brightness-0"
                  />
                </motion.div>
              </motion.h2>
              
              <motion.p 
                className="text-gray-300 text-sm lg:text-sm font-light tracking-wide max-w-xs leading-relaxed mt-4 lg:mt-3"
                initial={{ opacity: 0, x: -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                transition={{ duration: 0.5, delay: 1.1 }}
              >
                Lubricantes sintéticos de última generación con tecnología coreana avanzada para máxima protección y rendimiento del motor.
              </motion.p>
            </motion.div>

            <motion.div 
              className="w-full max-w-xs"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.6, delay: 1.3 }}
            >
              <AnimatePresence mode="wait">
                {isInView && (
                  <motion.div
                    key={currentFeature}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.4 }}
                    className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10 w-full"
                  >
                    <div className="text-left">
                      <h3 className="font-light text-white text-sm tracking-wide mb-1 leading-tight">
                        {features[currentFeature].title}
                      </h3>
                      <p className="text-gray-400 text-xs font-light tracking-wide leading-tight">
                        {features[currentFeature].description}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Indicadores - ALINEADOS A LA IZQUIERDA */}
              {isInView && (
                <div className="flex justify-start gap-1.5 mt-4">
                  {features.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentFeature(index)}
                      className={`w-1.5 h-1.5 rounded-full transition-all ${
                        index === currentFeature 
                          ? 'bg-white' 
                          : 'bg-white/20 hover:bg-white/40'
                      }`}
                    />
                  ))}
                </div>
              )}
            </motion.div>

            {/* CTA - ALINEADO A LA IZQUIERDA */}
            <motion.div 
              className="w-full flex justify-start"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.6, delay: 1.5 }}
            >
              <motion.button
                onClick={scrollToOilSection}
                className="group bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-6 py-2.5 rounded-full border border-white/20 flex items-center gap-2 transition-all duration-300"
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="font-light text-sm tracking-wide">Ver Especificaciones</span>
                <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
