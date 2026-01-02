import { motion } from "framer-motion";
import { Shield, CheckCircle, MessageCircle } from "lucide-react";
import { useState, useEffect } from 'react';

const duraeProduct = {
  category: "SISTEMAS DE FRENOS Y SUSPENSIÓN DURAE",
  icon: Shield,
  description: "Componentes premium para seguridad y rendimiento: pastillas de freno semi-metalizadas, amortiguadores de excelente calidad y sistema completo de suspensión.",
  features: [
    "Pastillas de freno semi-metalizadas - alto rendimiento",
    "Amortiguadores premium - durabilidad garantizada", 
    "Muñecos de barra estabilizadora - precisión OEM",
    "Terminales de dirección - máxima seguridad",
    "Brazos axiales - calidad superior",
    "Compatibilidad total con vehículos Hyundai y Kia"
  ]
};

const textSlides = [
  "Tecnología avanzada para máxima estabilidad y durabilidad",
  "Diseño premium con materiales de primera calidad",
  "Innovación constante para superar estándares internacionales"
];

const featureSections = [
  {
    title: "PASTILLAS DE FRENO SEMI-METALIZADAS",
    features: [
      "Material semi-metalizado - alto coeficiente de fricción",
      "Bajo nivel de ruido y vibraciones", 
      "Diseño optimizado para disipación de calor",
      "Compatibilidad con discos de freno OEM",
      "Larga vida útil - menor desgaste de discos",
      "Certificación de calidad internacional SGS"
    ]
  },
  {
    title: "SISTEMA DE SUSPENSIÓN COMPLETO", 
    features: [
      "Amortiguadores - tecnología de válvula progresiva",
      "Muñecos barra estabilizadora - precisión milimétrica",
      "Terminales de dirección - resistencia máxima",
      "Brazos axiales - materiales de alta durabilidad", 
      "Compatibilidad exacta con especificaciones del fabricante",
      "Garantía de calidad y rendimiento"
    ]
  },
  {
    title: "RADIADORES Y SISTEMAS DE REFRIGERACIÓN",
    features: [
      "Radiadores de aluminio - máxima eficiencia térmica",
      "Motoventiladores - flujo de aire optimizado",
      "Sistemas completos - temperatura ideal del motor",
      "Prevención de sobrecalentamientos - seguridad garantizada",
      "Rendimiento estable en todas las condiciones",
      "Compatibilidad con modelos Hyundai y Kia"
    ]
  }
];

// COMPONENTE SOLO PARA DESKTOP - CON DOS COLUMNAS
function DuraeDesktop() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentFeatureSection, setCurrentFeatureSection] = useState(0);
  const openWhatsApp = () => {
    const phoneNumber = '';
    const message = `Hola, estoy interesado en recibir información de productos en marca DURAE, ¿Podrían por favor apoyarme con una cotización?`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="hidden lg:flex w-full min-h-screen">
      {/* LADO IZQUIERDO - IMAGEN CON EFECTO ZOOM IN PRONUNCIADO */}
      <div className="w-1/2 relative overflow-hidden">
        <motion.div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/images/feature-4.JPG')",
            backgroundPosition: "center center",
            backgroundSize: "cover"
          }}
          animate={{
            scale: [1, 1.2, 1.1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <div className="absolute inset-0 bg-black/10" />
        <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-black/20 to-transparent" />
        <div className="absolute inset-0 shadow-[inset_0_0_80px_rgba(0,0,0,0.7)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/30" />
      </div>

      {/* LADO DERECHO - FONDO BLANCO MINIMALISTA ULTRA COMPACTO */}
      <div className="w-1/2 min-h-screen bg-white flex items-start pt-8">
        {/* CONTENIDO ARRINCONADO HACIA LA MITAD IZQUIERDA */}
        <div className="w-1/2 pl-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-md"
          >
            {/* LOGO MÁS GRANDE - CONSIDERABLEMENTE AUMENTADO */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-3"
            >
              <motion.img
                src="/images/duraelogo.png"
                alt="DURAE"
                className="h-32 object-contain filter contrast-125 mb-3"
                whileHover={{ 
                  scale: 1.03,
                  transition: { duration: 0.3 }
                }}
              />
              <div className="w-24 h-0.5 bg-black mb-1" />
              <p className="text-gray-600 text-xs font-light tracking-wide leading-none">
                LÍNEA DURAE
              </p>
            </motion.div>

            {/* PRODUCTO ULTRA COMPACTO */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mb-3"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center flex-shrink-0">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-black tracking-tight mb-0 leading-tight">
                    FRENOS, SUSPENSIÓN Y REFRIGERACIÓN
                  </h3>
                  <div className="w-14 h-0.5 bg-black mt-1" />
                </div>
              </div>
              
              {/* MINI SLIDER DE TEXTO COMPACTO - 15% MÁS ANCHO */}
              <div className="h-12 mb-3 relative overflow-hidden w-[115%]"> {/* Añadido: w-[115%] para 15% más ancho */}
                <motion.div
                  initial={{ opacity: 1, y: 0 }}
                  className="absolute inset-0"
                >
                  <p className="text-gray-600 text-sm leading-tight font-light">
                    {textSlides[currentSlide]}
                  </p>
                </motion.div>
              </div>
            </motion.div>

            {/* SLIDER DE SECCIONES DE CARACTERÍSTICAS - 15% MÁS ANCHO */}
            <motion.div 
              className="mb-4 relative border border-gray-200 rounded-lg p-4 bg-white shadow-sm w-[115%]" /* Añadido: w-[115%] */
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="h-64 relative overflow-y-auto">
                <motion.div
                  initial={{ opacity: 1, x: 0 }}
                  className="absolute inset-0"
                >
                  {/* TÍTULO DE LA SECCIÓN */}
                  <div className="text-center mb-4">
                    <h4 className="text-sm font-bold text-black tracking-wide uppercase">
                      {featureSections[currentFeatureSection].title}
                    </h4>
                    <div className="w-16 h-0.5 bg-black mx-auto mt-1" />
                  </div>

                  {/* LISTA DE CARACTERÍSTICAS - AHORA SCROLLABLE */}
                  <div className="space-y-0.5 pb-2">
                    {featureSections[currentFeatureSection].features.map((feature, index) => (
                      <div 
                        key={index}
                        className="flex items-center gap-2 py-1.5 border-b border-gray-100 last:border-b-0"
                      >
                        <div className="w-1.5 h-1.5 bg-black rounded-full flex-shrink-0" />
                        <span className="text-xs text-gray-800 font-medium leading-tight">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* INDICADORES DEL SLIDER - AHORA CON 3 SECCIONES */}
              <div className="flex gap-2 justify-center mt-4">
                {featureSections.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentFeatureSection(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentFeatureSection ? 'bg-black' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>

              {/* LÍNEA VERTICAL NEGRA GLAMUROSA A LA DERECHA */}
              <div className="absolute -right-4 top-4 bottom-4 w-0.5 bg-black/80 transform translate-x-4"></div>
            </motion.div>

            {/* BOTÓN Y CERTIFICACIÓN ULTRA COMPACTOS - 15% MÁS ANCHO */}
            <motion.div 
              className="space-y-2 w-[115%]" /* Añadido: w-[115%] */
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              {/* BOTÓN COMPACTO */}
              <motion.button
                onClick={openWhatsApp}
                className="w-full bg-black hover:bg-gray-800 text-white font-medium px-6 py-2 text-xs flex items-center gap-2 justify-center transition-all duration-300 border border-black group relative overflow-hidden"
                whileHover={{ 
                  scale: 1.02,
                }}
                whileTap={{ scale: 0.98 }}
              >
                <MessageCircle className="w-3 h-3" />
                <span>COTIZAR FRENOS Y SUSPENSIÓN</span>
                
                {/* EFECTO DE BRILLO MINIMAL */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100"
                  initial={{ x: '-100%' }}
                  whileHover={{ 
                    x: '100%',
                    transition: { duration: 0.6 }
                  }}
                />
              </motion.button>

              {/* CERTIFICACIÓN COMPACTA */}
              <div className="text-center">
                <div className="inline-flex items-center gap-2 border border-gray-300 px-3 py-1">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                  <span className="text-xs text-gray-600 font-medium tracking-wide leading-none">
                    CALIDAD CERTIFICADA MANDO
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* ESPACIO VACÍO A LA DERECHA PARA COMPOSICIÓN MINIMAL */}
        <div className="w-1/2" />
      </div>
    </div>
  );
}

// NUEVO COMPONENTE SOLO PARA MOBILE - SOLO FONDO BLANCO
function DuraeMobile() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentFeatureSection, setCurrentFeatureSection] = useState(0);
  const openWhatsApp = () => {
    const phoneNumber = '';
    const message = `Hola, estoy interesado en recibir información de productos en marca DURAE, ¿Podrían por favor apoyarme con una cotización?`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="lg:hidden w-full min-h-screen bg-white -mt-16">
      {/* CONTENIDO MOBILE COMPACTO - SOLO FONDO BLANCO */}
      <div className="min-h-screen flex items-center justify-center py-8 px-4">
        <div className="max-w-md w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* LOGO MOBILE CENTRADO */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center mb-4"
            >
              <motion.img
                src="/images/duraelogo.png"
                alt="DURAE"
                className="h-28 mx-auto object-contain filter contrast-125 mb-3"
                whileHover={{ 
                  scale: 1.03,
                  transition: { duration: 0.3 }
                }}
              />
              <div className="w-20 h-0.5 bg-black mx-auto mb-1" />
              <p className="text-gray-600 text-xs font-light tracking-wide leading-none">
                LÍNEA DURAE
              </p>
            </motion.div>

            {/* PRODUCTO MOBILE COMPACTO */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mb-3"
            >
              <div className="flex items-center gap-3 mb-3 justify-center">
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-black tracking-tight mb-0 leading-tight text-center">
                    FRENOS, SUSPENSIÓN Y REFRIGERACIÓN
                  </h3>
                  <div className="w-16 h-0.5 bg-black mx-auto mt-1" />
                </div>
              </div>
              
              {/* MINI SLIDER DE TEXTO MOBILE - 15% MÁS ANCHO */}
              <div className="h-14 mb-4 relative overflow-hidden w-[115%] mx-auto"> {/* Añadido: w-[115%] y mx-auto */}
                <motion.div
                  initial={{ opacity: 1, y: 0 }}
                  className="absolute inset-0 flex items-center justify-center text-center"
                >
                  <p className="text-gray-600 text-sm leading-tight font-light px-4">
                    {textSlides[currentSlide]}
                  </p>
                </motion.div>
              </div>
            </motion.div>

            {/* SLIDER DE SECCIONES MOBILE - 15% MÁS ANCHO */}
            <motion.div 
              className="mb-3 relative border border-gray-200 rounded-lg p-4 bg-white shadow-sm w-[115%] mx-auto" /* Añadido: w-[115%] y mx-auto */
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="h-64 relative overflow-y-auto">
                <motion.div
                  initial={{ opacity: 1, x: 0 }}
                  className="absolute inset-0"
                >
                  {/* TÍTULO DE LA SECCIÓN MOBILE */}
                  <div className="text-center mb-4">
                    <h4 className="text-sm font-bold text-black tracking-wide uppercase">
                      {featureSections[currentFeatureSection].title}
                    </h4>
                    <div className="w-16 h-0.5 bg-black mx-auto mt-1" />
                  </div>

                  {/* LISTA DE CARACTERÍSTICAS MOBILE - AHORA SCROLLABLE */}
                  <div className="space-y-0.5 pb-2">
                    {featureSections[currentFeatureSection].features.map((feature, index) => (
                      <div 
                        key={index}
                        className="flex items-center gap-2 py-1.5 border-b border-gray-100 last:border-b-0"
                      >
                        <div className="w-1.5 h-1.5 bg-black rounded-full flex-shrink-0" />
                        <span className="text-xs text-gray-800 font-medium leading-tight">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* INDICADORES DEL SLIDER MOBILE - AHORA CON 3 SECCIONES */}
              <div className="flex gap-2 justify-center mt-4">
                {featureSections.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentFeatureSection(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentFeatureSection ? 'bg-black' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>

              {/* LÍNEA VERTICAL MOBILE */}
              <div className="absolute -right-3 top-4 bottom-4 w-0.5 bg-black/80 transform translate-x-3"></div>
            </motion.div>

            {/* BOTÓN Y CERTIFICACIÓN MOBILE - 15% MÁS ANCHO */}
            <motion.div 
              className="space-y-3 w-[115%] mx-auto" /* Añadido: w-[115%] y mx-auto */
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              {/* BOTÓN MOBILE */}
              <motion.button
                onClick={openWhatsApp}
                className="w-full bg-black hover:bg-gray-800 text-white font-medium px-6 py-3 text-sm flex items-center gap-2 justify-center transition-all duration-300 border border-black group relative overflow-hidden"
                whileHover={{ 
                  scale: 1.02,
                }}
                whileTap={{ scale: 0.98 }}
              >
                <MessageCircle className="w-4 h-4" />
                <span>COTIZAR FRENOS Y SUSPENSIÓN</span>
                
                {/* EFECTO DE BRILLO MINIMAL */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100"
                  initial={{ x: '-100%' }}
                  whileHover={{ 
                    x: '100%',
                    transition: { duration: 0.6 }
                  }}
                />
              </motion.button>

              {/* CERTIFICACIÓN MOBILE */}
              <div className="text-center">
                <div className="inline-flex items-center gap-2 border border-gray-300 px-4 py-2">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                  <span className="text-xs text-gray-600 font-medium tracking-wide leading-none">
                    CALIDAD CERTIFICADA MANDO
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// WRAPPER PRINCIPAL
export function DuraeSection() {
  return (
    <section id="durale" className="relative w-full min-h-screen overflow-hidden">
      {/* SOLO DESKTOP - con imagen y contenido */}
      <DuraeDesktop />
      
      {/* SOLO MOBILE - solo fondo blanco responsive */}
      <DuraeMobile />
    </section>
  );
}
