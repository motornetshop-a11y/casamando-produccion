import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Check, Shield, X } from "lucide-react";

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
}

const brands: Brand[] = [
  {
    name: "Durae",
    logo: duraeLogo,
    description: "Componentes de suspensión y frenos con calidad garantizada.",
    products: ["Amortiguadores", "Suspensión", "Dirección"],
    features: ["Cobertura Nacional", "Calidad Certificada", "Marca Propia"],
    since: "2008"
  },
  {
    name: "MOBIS",
    logo: mobisLogo,
    description: "Distribuidor de partes originales Hyundai y Kia.",
    products: ["Partes", "Frenos", "Eléctricos"],
    features: ["Repuestos originales Kia y Hyundai", "Distribuidor en Colombia", "Garantía de fábrica"],
    since: "2005"
  },
  {
    name: "Hyundai XTeer",
    logo: hyundaiLogo,
    description: "Tecnología coreana en lubricantes para motores modernos.",
    products: ["Aceites", "Fluidos", "Aditivos"],
    features: ["Tecnología Coreana", "Certificación API", "Rendimiento Comprobado"],
    since: "2010"
  },
  {
    name: "SECO",
    logo: secoLogo,
    description: "Sistemas de Embrague para motores Hyundai y Kia.",
    products: ["Embrague", "Clutch"],
    features: ["Prensas", "Discos", "Balineras"],
    since: "2012"
  },
];

export function BrandsSectionMobile() {
  const [activeBrand, setActiveBrand] = useState<number | null>(null);

  const handleBrandClick = (index: number) => {
    setActiveBrand(index);
  };

  const closePanel = () => {
    setActiveBrand(null);
  };

  return (
    <section id="marcas" className="min-h-screen bg-white flex flex-col justify-center py-4">
      <div className="w-full max-w-4xl mx-auto px-4 flex-1 flex flex-col justify-center">
        
        {/* Header Mobile Compacto */}
        <motion.div 
          className="text-center mb-6"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-full mb-2">
            <Shield className="w-3 h-3 text-gray-600" />
            <span className="text-xs text-gray-600 font-light tracking-wide">PARTNERS</span>
          </div>
          
          <h2 className="text-xl font-light text-gray-900 mb-1 tracking-tight">
            Nuestras <span className="font-medium">Marcas</span>
          </h2>
          
          <p className="text-gray-600 text-xs tracking-wide max-w-md mx-auto">
            Toca para descubrir
          </p>
        </motion.div>

        {/* Grid de Logos - Ocupa máximo espacio disponible */}
        <div className="grid grid-cols-2 gap-3 mb-4 flex-1 max-h-[60vh]">
          {brands.map((brand, index) => {
            const isActive = activeBrand === index;
            
            return (
              <motion.button
                key={brand.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`
                  w-full bg-white border-2 rounded-xl p-3 transition-all duration-200
                  flex flex-col items-center justify-center text-center
                  aspect-square
                  ${isActive 
                    ? "border-blue-500 shadow-lg bg-blue-50" 
                    : "border-gray-200 shadow-md hover:border-gray-300"
                  }
                `}
                onClick={() => handleBrandClick(index)}
              >
                {/* Logo Grande */}
                <div className="w-16 h-16 mb-2 flex items-center justify-center">
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className="text-sm font-medium text-gray-900 mb-1 tracking-tight">
                  {brand.name}
                </h3>
                <div className="text-xs text-gray-500">
                  {brand.since}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* CTA General Compacto */}
        <motion.div 
          className="text-center mt-4"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          viewport={{ once: true }}
        >
          <button className="inline-flex items-center gap-2 px-5 py-2 bg-gray-900 text-white text-xs font-medium rounded-lg hover:bg-gray-800 transition-colors tracking-wide">
            <ChevronRight className="w-3 h-3" />
          </button>
        </motion.div>

        {/* Panel de Información - Full Screen en Móvil/Tablet */}
        <AnimatePresence>
          {activeBrand !== null && (
            <>
              {/* Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closePanel}
                className="fixed inset-0 bg-black bg-opacity-50 z-40"
              />
              
              {/* Panel Full Screen */}
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 30, stiffness: 300 }}
                className="fixed inset-0 bg-white z-50 overflow-y-auto"
              >
                <div className="min-h-screen p-6 flex flex-col">
                  
                  {/* Header Sticky */}
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200 sticky top-0 bg-white pt-4">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-gray-50 rounded-lg p-2 flex items-center justify-center border border-gray-200">
                        <img
                          src={brands[activeBrand].logo}
                          alt={brands[activeBrand].name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div>
                        <h3 className="text-xl font-medium text-gray-900 tracking-tight">
                          {brands[activeBrand].name}
                        </h3>
                        <div className="text-sm text-gray-500">
                          Desde {brands[activeBrand].since}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={closePanel}
                      className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <X className="w-6 h-6 text-gray-500" />
                    </button>
                  </div>

                  {/* Contenido Scrollable */}
                  <div className="flex-1 space-y-6 pb-8">
                    {/* Descripción */}
                    <div>
                      <p className="text-gray-600 text-base leading-relaxed tracking-wide">
                        {brands[activeBrand].description}
                      </p>
                    </div>

                    {/* Features */}
                    <div>
                      <h4 className="text-base font-medium text-gray-900 mb-4 tracking-wide flex items-center gap-2">
                        <Check className="w-5 h-5 text-green-600" />
                        Características Principales
                      </h4>
                      <div className="space-y-3">
                        {brands[activeBrand].features.map((feature, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-3 text-base text-gray-600 p-3 bg-gray-50 rounded-lg border border-gray-200"
                          >
                            <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0" />
                            <span className="tracking-wide">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Products */}
                    <div>
                      <h4 className="text-base font-medium text-gray-900 mb-4 tracking-wide">
                        Línea de Productos
                      </h4>
                      <div className="flex flex-wrap gap-3">
                        {brands[activeBrand].products.map((product, index) => (
                          <span
                            key={index}
                            className="px-4 py-2 bg-gray-100 text-gray-700 text-base rounded-lg border border-gray-300 tracking-wide"
                          >
                            {product}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* CTA Fijo al Final */}
                    <div className="pt-6 border-t border-gray-200 mt-auto">
                    </div>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
