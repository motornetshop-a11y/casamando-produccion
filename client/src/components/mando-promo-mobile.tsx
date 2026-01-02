import { motion } from "framer-motion";
import { Shield, Zap, Globe } from "lucide-react";

export function MandoPromoMobile() {
  return (
    <section id="mando" className="w-full h-screen relative overflow-hidden bg-black lg:hidden">
      {/* Versión móvil/tablet - Ultra compacta y legible */}
      <div className="relative w-full h-full flex items-center justify-center p-4">
        
        {/* Fondo móvil con overlay mejorado */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/images/feature-2.png')",
          }}
        />
        
        {/* OVERLAY PROFESIONAL PARA LEGIBILIDAD */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/80" />
        
        {/* EFECTO DE VIÑETA EN LOS BORDES PARA ENFOCAR CONTENIDO */}
        <div className="absolute inset-0 bg-radial-gradient(circle at center, transparent 30%, black 100%)" />

        {/* Contenido móvil - Con contraste profesional */}
        <div className="relative z-10 w-full max-w-sm mx-auto">
          <div className="space-y-4">
            
            {/* Header móvil - Con fondo sutil para contraste */}
            <motion.div 
              className="space-y-3 text-center"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Logo y título con contraste mejorado */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="flex items-center justify-center gap-3 bg-white/5 backdrop-blur-md rounded-xl p-3 border border-white/10"
              >
                <div className="bg-white/10 rounded-lg p-1.5">
                  <img 
                    src="/images/Mandologo.png" 
                    alt="MANDO" 
                    className="h-6 w-auto brightness-0 invert"
                  />
                </div>
                <div className="text-left">
                  <h1 className="text-white text-lg font-black uppercase leading-none drop-shadow-lg">
                    MANDO
                  </h1>
                  <p className="text-blue-300 text-xs font-light tracking-wide drop-shadow">
                    SUSPENSION
                  </p>
                </div>
              </motion.div>

              {/* Título principal con mejor contraste */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-white/5"
              >
                <div className="w-10 h-0.5 bg-blue-400 mx-auto mb-2" />
                <h2 className="text-white text-xl font-bold drop-shadow-lg">
                  Tecnología <span className="text-blue-300 drop-shadow">Coreana</span>
                </h2>
                <p className="text-white/90 text-xs mt-1 font-medium drop-shadow">
                  en Colombia
                </p>
              </motion.div>
            </motion.div>

            {/* Indicadores con fondo semitransparente */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="grid grid-cols-2 gap-1.5"
            >
              {[
                { value: "100%", label: "Original" },
                { value: "OEM", label: "Certificado" },
                { value: "2 Años", label: "Garantía" },
                { value: "Nacional", label: "Cobertura" }
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.4 + index * 0.05 }}
                  className="text-center p-2 bg-white/10 backdrop-blur-sm rounded-lg border border-white/10"
                >
                  <div className="text-white text-sm font-bold leading-none drop-shadow-lg">
                    {item.value}
                  </div>
                  <div className="text-white/80 text-xs font-light mt-0.5 drop-shadow">
                    {item.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Características con mejor contraste */}
            <motion.div 
              className="space-y-1.5"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.5 }}
            >
              {[
                {
                  icon: Zap,
                  title: "TECNOLOGÍA AVANZADA",
                  description: "Suspensión electrónica",
                  color: "from-blue-500 to-cyan-400"
                },
                {
                  icon: Shield,
                  title: "GARANTÍA OFICIAL", 
                  description: "Respaldo directo Mando",
                  color: "from-green-500 to-emerald-400"
                }
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
                  className="p-3 bg-white/10 backdrop-blur-md rounded-lg border border-white/10"
                >
                  <div className="flex items-center gap-2">
                    <div className={`p-1.5 rounded-lg bg-gradient-to-br ${feature.color} shadow-lg flex-shrink-0`}>
                      <feature.icon className="w-3 h-3 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-bold text-xs leading-tight drop-shadow">
                        {feature.title}
                      </h3>
                      <p className="text-white/90 text-xs leading-tight drop-shadow">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA con máximo contraste */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.8 }}
              className="pt-2"
            >
              <motion.button
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold text-sm shadow-2xl active:scale-95 transition-transform duration-200 border border-white/20"
                whileTap={{ scale: 0.95 }}
              >
                VER PRODUCTOS
              </motion.button>
              
              {/* Texto de garantía con mejor contraste */}
              <p className="text-white/70 text-center text-xs mt-2 font-medium drop-shadow">
                Garantía oficial 2 años • Distribuidor autorizado
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
