import { motion } from "framer-motion";
import { Shield, Zap, Globe, CheckCircle } from "lucide-react";

export function MandoPromoDesktop() {
  const openWhatsApp = () => {
    const phoneNumber = '3104852837';
    const message = "Hola, estoy interesado en conocer más sobre los productos MANDO. ¿Podrían brindarme información?";
    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/57${phoneNumber}?text=${encodedMessage}`;
    window.open(url, '_blank');
  };  return (
    <section id="mando" className="relative w-full h-screen bg-gradient-to-br from-white to-blue-50 overflow-hidden">
      
      {/* LÍNEA ELÉCTRICA AZUL ARRIBA */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-1 z-30 overflow-visible"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              "linear-gradient(90deg, transparent 0%, #60a5fa 20%, #3b82f6 50%, #60a5fa 80%, transparent 100%)",
              "linear-gradient(90deg, transparent 0%, #3b82f6 20%, #60a5fa 50%, #3b82f6 80%, transparent 100%)",
              "linear-gradient(90deg, transparent 0%, #60a5fa 20%, #3b82f6 50%, #60a5fa 80%, transparent 100%)"
            ],
            boxShadow: [
              "0 0 20px #3b82f6, 0 0 40px #60a5fa, 0 0 60px #3b82f6",
              "0 0 25px #60a5fa, 0 0 50px #3b82f6, 0 0 75px #60a5fa", 
              "0 0 20px #3b82f6, 0 0 40px #60a5fa, 0 0 60px #3b82f6"
            ]
          }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            repeatType: "reverse"
          }}
          style={{
            filter: "blur(0.3px) brightness(1.5)"
          }}
        />
        
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-3 w-1 bg-gradient-to-br from-white to-blue-50 rounded-full"
            style={{
              left: `${10 + i * 10}%`,
              filter: "blur(1px) drop-shadow(0 0 8px #60a5fa) drop-shadow(0 0 12px #3b82f6) drop-shadow(0 0 16px #1d4ed8)"
            }}
            animate={{
              y: [0, -12, 0],
              opacity: [0, 1, 0],
              scale: [1, 1.8, 1],
              rotate: [0, 180, 360]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.4,
              ease: "easeInOut"
            }}
          />
        ))}
      </motion.div>

      {/* LÍNEA ELÉCTRICA AZUL ABAJO */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-1 z-30 overflow-visible"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
      >
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              "linear-gradient(90deg, transparent 0%, #60a5fa 20%, #3b82f6 50%, #60a5fa 80%, transparent 100%)",
              "linear-gradient(90deg, transparent 0%, #3b82f6 20%, #60a5fa 50%, #3b82f6 80%, transparent 100%)",
              "linear-gradient(90deg, transparent 0%, #60a5fa 20%, #3b82f6 50%, #60a5fa 80%, transparent 100%)"
            ],
            boxShadow: [
              "0 0 20px #3b82f6, 0 0 40px #60a5fa, 0 0 60px #3b82f6",
              "0 0 25px #60a5fa, 0 0 50px #3b82f6, 0 0 75px #60a5fa", 
              "0 0 20px #3b82f6, 0 0 40px #60a5fa, 0 0 60px #3b82f6"
            ]
          }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            repeatType: "reverse"
          }}
          style={{
            filter: "blur(0.3px) brightness(1.5)"
          }}
        />
        
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-3 w-1 bg-gradient-to-br from-white to-blue-50 rounded-full"
            style={{
              left: `${10 + i * 10}%`,
              filter: "blur(1px) drop-shadow(0 0 8px #60a5fa) drop-shadow(0 0 12px #3b82f6) drop-shadow(0 0 16px #1d4ed8)"
            }}
            animate={{
              y: [0, 12, 0],
              opacity: [0, 1, 0],
              scale: [1, 1.8, 1],
              rotate: [0, -180, -360]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.4,
              ease: "easeInOut"
            }}
          />
        ))}
      </motion.div>

      {/* Fondo dividido - IMAGEN CON EFECTO CINEMATOGRÁFICO ÉPICO */}
      <div className="absolute inset-0 flex">
        {/* Lado izquierdo - FONDO BLANCO TOTAL */}
        <div className="w-[30%] h-full bg-gradient-to-br from-white to-blue-50" />
        
        {/* Lado derecho - IMAGEN CON EFECTO ÉPICO */}
        <div 
          className="w-[70%] h-full bg-cover bg-center bg-no-repeat relative"
          style={{
            backgroundImage: "url('/images/feature-2.png')",
            backgroundPosition: "90% center",
          }}
        >
          {/* SOMBRADO DRAMÁTICO DESDE IZQUIERDA */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
          
          {/* LUZ CÁLIDA DESDE DERECHA */}
          <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-yellow-200/20 via-orange-300/10 to-transparent" />
          
          {/* REFLEJO AZUL EN INFERIOR */}
          <div className="absolute bottom-0 left-0 w-full h-1/4 bg-gradient-to-t from-blue-400/25 via-transparent to-transparent" />
          
          {/* EFECTO DE VIÑETA */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40" />
        </div>
      </div>

      {/* Contenido principal */}
      <div className="relative z-10 w-full h-full">
        <div className="mx-auto max-w-7xl px-8 h-full">
          <div className="flex items-center h-full">
            <div className="w-full max-w-6xl mx-auto">
              <div className="grid grid-cols-2 gap-6 items-center h-full">
                
                {/* Columna izquierda - CAJA LIMPIA Y SIMÉTRICA */}
                <motion.div 
                  className="h-full flex items-center"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                >
                  <div className="bg-gradient-to-br from-white to-blue-50 rounded-2xl p-6 shadow-xl border border-gray-200 w-full max-w-md mx-auto">
                    
                    {/* CONTENIDO SIMPLIFICADO */}
                    <div className="space-y-6">
                      {/* HEADER COMPACTO */}
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="space-y-4"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-0.5 bg-blue-500 rounded-full" />
                          <span className="text-blue-600 text-sm font-semibold tracking-wide">
                            AMORTIGUADORES MANDO
                          </span>
                        </div>
                        
                        <h2 className="text-2xl font-light text-gray-900 leading-tight">
                          AMORTIGUADORES GENUINOS
                          <br />
                          <span className="font-medium text-gray-800">
                            TECNOLOGÍA COREANA
                          </span>
                        </h2>
                        
                        <p className="text-gray-600 text-sm leading-relaxed">
                          Sistemas coreanos adaptados para carreteras colombianas.
                        </p>
                      </motion.div>

                      {/* CARACTERÍSTICAS COMPACTAS */}
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="space-y-3"
                      >
                        {[
                          "Sistema de suspensión de larga duración",
                          "Garantía en cada compra", 
                          "Cobertura nacional completa",
                          "Tecnología OEM certificada"
                        ].map((feature, index) => (
                          <motion.div
                            key={feature}
                            initial={{ opacity: 0, x: -5 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.2, delay: 0.5 + index * 0.05 }}
                            className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-50 transition-all duration-200"
                          >
                            <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                              <CheckCircle className="w-2.5 h-2.5 text-white" />
                            </div>
                            <span className="text-gray-700 text-xs font-medium">
                              {feature}
                            </span>
                          </motion.div>
                        ))}
                      </motion.div>

                      {/* TARJETAS SIMPLIFICADAS */}
                      <motion.div 
                        className="grid grid-cols-3 gap-3"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.4, delay: 0.8 }}
                      >
                        {[
                          {
                            icon: Zap,
                            title: "TECNOLOGÍA",
                            color: "from-blue-500 to-blue-600"
                          },
                          {
                            icon: Shield,
                            title: "GARANTÍA", 
                            color: "from-green-500 to-green-600"
                          },
                          {
                            icon: Globe,
                            title: "COBERTURA",
                            color: "from-purple-500 to-purple-600"
                          }
                        ].map((feature, index) => (
                          <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: 0.9 + index * 0.08 }}
                            className="group p-3 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer text-center"
                            whileHover={{ scale: 1.03 }}
                          >
                            <div className="flex flex-col items-center space-y-2">
                              <div className={`p-2 bg-gradient-to-br ${feature.color} rounded-lg shadow-sm`}>
                                <feature.icon className="w-4 h-4 text-white" />
                              </div>
                              <h3 className="text-gray-900 font-bold text-[10px] uppercase tracking-wide">
                                {feature.title}
                              </h3>
                            </div>
                          </motion.div>
                        ))}
                      </motion.div>

                      {/* CTA SIMPLIFICADO */}
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 1.2 }}
                      >
                        <motion.button onClick={openWhatsApp}
                          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white py-3 px-6 rounded-xl font-semibold text-sm shadow-md hover:shadow-lg transition-all duration-300"
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.99 }}
                        >
                          CONOCER MANDO
                        </motion.button>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>

                {/* Columna derecha - LOGO SOBRE IMAGEN */}
                <motion.div 
                  className="h-full flex items-center justify-start"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                >
                  <div className="text-left space-y-4 ml-10">
                    {/* Logo MANDO con EFECTO NEON */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                    >
                      <motion.div 
                        className="bg-gradient-to-br from-white to-blue-50/95 backdrop-blur-lg rounded-2xl p-5 shadow-2xl border border-white/40 relative group cursor-pointer inline-block"
                        whileHover={{ 
                          scale: 1.03,
                          boxShadow: "0 0 25px rgba(59, 130, 246, 0.3), 0 0 50px rgba(59, 130, 246, 0.2)"
                        }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        <img 
                          src="/images/Mandologo.png" 
                          alt="MANDO" 
                          className="h-16 w-auto object-contain"
                        />
                      </motion.div>
                    </motion.div>
                    
                    {/* Badge compacto */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: 0.4 }}
                      className="inline-flex items-center gap-2 bg-gradient-to-br from-white to-blue-50/90 backdrop-blur-sm rounded-full px-4 py-2 border border-white/40 shadow-lg"
                    >
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-gray-800 text-xs font-semibold">
                        Distribuidor Autorizado
                      </span>
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
