import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Check, Shield } from "lucide-react";

// Importar logos
import hyundaiLogo from "@assets/HUNDAI_XTeer.png";
import duraeLogo from "@assets/DURAE (1)_1760985554164.png";
import mobisLogo from "@assets/MOBIS (2)_1760985554167.png";
import secoLogo from "@assets/SECO (2)_1760985554169.png";

interface Brand {
  name: string;
  logo: string;
  description: string;
  products: string[];
  features: string[];
  since: string;
  position: "left" | "right";
}

const brands: Brand[] = [
  {
    name: "Durae",
    logo: duraeLogo,
    description: "Componentes de suspensión y frenos con calidad garantizada.",
    products: ["Amortiguadores", "Suspensión", "Dirección"],
    features: ["Cobertura Nacional", "Calidad Certificada", "Marca Propia"],
    since: "2008",
    position: "left"
  },
  {
    name: "MOBIS", // CAMBIADO A DERECHA
    logo: mobisLogo,
    description: "Distribuidor de partes originales Hyundai y Kia.",
    products: ["Motor", "Suspensión", "Eléctricos"],
    features: ["Repuestos originales Kia y Hyundai", "Distribuidor en Colombia", "Garantía de fábrica"],
    since: "2005",
    position: "right" // CAMBIADO A DERECHA
  },
  {
    name: "Hyundai XTeer", // CAMBIADO A IZQUIERDA
    logo: hyundaiLogo,
    description: "Tecnología coreana en lubricantes para motores modernos.",
    products: ["Aceites", "Fluidos", "Aditivos"],
    features: ["Tecnología Coreana", "Certificación API", "Rendimiento Comprobado"],
    since: "2010",
    position: "left" // CAMBIADO A IZQUIERDA
  },
  {
    name: "SECO",
    logo: secoLogo,
    description: "Sistemas de Embrague para motores Hyundai y Kia.",
    products: ["Embrague", "Clutch"],
    features: ["Prensas", "Discos", "Balineras"],
    since: "2012",
    position: "right"
  },
];

export function BrandsSection() {
  const [activeBrand, setActiveBrand] = useState<number | null>(null);

  const handleBrandClick = (index: number) => {
    setActiveBrand(activeBrand === index ? null : index);
  };

  return (
    <section id="marcas" className="min-h-screen bg-white py-8 flex items-center">
      <div className="w-full max-w-7xl mx-auto px-4 relative">
        
        {/* Header Compacto */}
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-full mb-3">
            <Shield className="w-3 h-3 text-gray-600" />
            <span className="text-xs text-gray-600 font-light tracking-wide">PARTNERS</span>
          </div>
          
          <h2 className="text-2xl font-light text-gray-900 mb-2 tracking-tight">
            Nuestras <span className="font-medium">Marcas</span>
          </h2>
          
          <p className="text-gray-600 text-sm tracking-wide max-w-md mx-auto">
            Click para descubrir
          </p>
        </motion.div>

        {/* Contenedor Principal Ultra Compacto */}
        <div className="flex justify-between items-center min-h-[50vh] gap-4">
          
          {/* Panel Lateral Izquierdo - Para Durae y Hyundai XTeer */}
          <div className="w-72 flex-shrink-0 flex items-center justify-center">
            <AnimatePresence mode="popLayout">
              {activeBrand !== null && brands[activeBrand].position === "left" && (
                <motion.div
                  key={`left-${activeBrand}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ 
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                    mass: 0.5
                  }}
                  className="bg-white border border-gray-200 rounded-xl shadow-lg p-4 w-full relative overflow-hidden"
                >
                  {/* Línea Vertical Sútil */}
                  <motion.div
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    exit={{ scaleY: 0 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 top-0 w-0.5 h-full bg-gray-800"
                  />
                  
                  <div className="space-y-4 ml-1">
                    {/* Header Compacto */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.2 }}
                      className="text-center border-b border-gray-200 pb-3"
                    >
                      <h3 className="text-lg font-medium text-gray-900 mb-2 tracking-tight">
                        {brands[activeBrand].name}
                      </h3>
                      <p className="text-gray-600 text-xs leading-relaxed tracking-wide">
                        {brands[activeBrand].description}
                      </p>
                    </motion.div>

                    {/* Features Compactas */}
                    <div>
                      <motion.h4 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.2, delay: 0.1 }}
                        className="text-xs font-medium text-gray-900 mb-2 tracking-wide flex items-center gap-1"
                      >
                        <Check className="w-3 h-3 text-green-600" />
                        CARACTERÍSTICAS
                      </motion.h4>
                      <div className="space-y-1">
                        {brands[activeBrand].features.map((feature, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.2, delay: 0.15 + index * 0.05 }}
                            className="flex items-center gap-2 text-xs text-gray-600 p-1.5 bg-gray-50 rounded border border-gray-200"
                          >
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full flex-shrink-0" />
                            <span className="tracking-wide">{feature}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Products Compactos */}
                    <div>
                      <motion.h4 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.2, delay: 0.3 }}
                        className="text-xs font-medium text-gray-900 mb-2 tracking-wide"
                      >
                        PRODUCTOS
                      </motion.h4>
                      <div className="flex flex-wrap gap-1">
                        {brands[activeBrand].products.map((product, index) => (
                          <motion.span
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.15, delay: 0.35 + index * 0.03 }}
                            className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded border border-gray-300 tracking-wide"
                          >
                            {product}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sección Central - Logos Compactos */}
          <div className="flex-1 flex justify-center items-center">
            <div className="grid grid-cols-2 gap-4 max-w-md">
              {brands.map((brand, index) => {
                const isActive = activeBrand === index;
                
                return (
                  <motion.button
                    key={brand.name}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`
                      w-36 h-36 bg-white border rounded-xl p-4 transition-all duration-200
                      flex flex-col items-center justify-center text-center
                      ${isActive 
                        ? "border-blue-500 shadow-lg bg-blue-50" 
                        : "border-gray-200 shadow-md hover:border-gray-300"
                      }
                    `}
                    onClick={() => handleBrandClick(index)}
                  >
                    <div className="w-16 h-16 mb-2 flex items-center justify-center">
                      <img
                        src={brand.logo}
                        alt={brand.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <h3 className="text-base font-medium text-gray-900 mb-1 tracking-tight">
                      {brand.name}
                    </h3>
                    <div className="text-xs text-gray-500">
                      {brand.since}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Panel Lateral Derecho - Para MOBIS y SECO */}
          <div className="w-72 flex-shrink-0 flex items-center justify-center">
            <AnimatePresence mode="popLayout">
              {activeBrand !== null && brands[activeBrand].position === "right" && (
                <motion.div
                  key={`right-${activeBrand}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ 
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                    mass: 0.5
                  }}
                  className="bg-white border border-gray-200 rounded-xl shadow-lg p-4 w-full relative overflow-hidden"
                >
                  {/* Línea Vertical Sútil */}
                  <motion.div
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    exit={{ scaleY: 0 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 top-0 w-0.5 h-full bg-gray-800"
                  />
                  
                  <div className="space-y-4 mr-1">
                    {/* Header Compacto */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.2 }}
                      className="text-center border-b border-gray-200 pb-3"
                    >
                      <h3 className="text-lg font-medium text-gray-900 mb-2 tracking-tight">
                        {brands[activeBrand].name}
                      </h3>
                      <p className="text-gray-600 text-xs leading-relaxed tracking-wide">
                        {brands[activeBrand].description}
                      </p>
                    </motion.div>

                    {/* Features Compactas */}
                    <div>
                      <motion.h4 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.2, delay: 0.1 }}
                        className="text-xs font-medium text-gray-900 mb-2 tracking-wide flex items-center gap-1"
                      >
                        <Check className="w-3 h-3 text-green-600" />
                        CARACTERÍSTICAS
                      </motion.h4>
                      <div className="space-y-1">
                        {brands[activeBrand].features.map((feature, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.2, delay: 0.15 + index * 0.05 }}
                            className="flex items-center gap-2 text-xs text-gray-600 p-1.5 bg-gray-50 rounded border border-gray-200"
                          >
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full flex-shrink-0" />
                            <span className="tracking-wide">{feature}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Products Compactos */}
                    <div>
                      <motion.h4 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.2, delay: 0.3 }}
                        className="text-xs font-medium text-gray-900 mb-2 tracking-wide"
                      >
                        PRODUCTOS
                      </motion.h4>
                      <div className="flex flex-wrap gap-1">
                        {brands[activeBrand].products.map((product, index) => (
                          <motion.span
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.15, delay: 0.35 + index * 0.03 }}
                            className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded border border-gray-300 tracking-wide"
                          >
                            {product}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}
