import { useState, useEffect, useRef } from "react";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import casaMandoLogo from "@assets/CASA MANDO (1)_1760985554159.png";
import { motion, AnimatePresence } from "framer-motion";

export function FloatingNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [isNavHovered, setIsNavHovered] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileAmortiguadoresOpen, setMobileAmortiguadoresOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Cerrar dropdown al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      // Obtener la posición exacta del elemento con getBoundingClientRect
      const elementRect = element.getBoundingClientRect();
      const absoluteElementTop = elementRect.top + window.pageYOffset;
      
      // Altura exacta de la navbar compacta
      const navbarHeight = 56; // h-14 = 56px
      
      // Para un scroll preciso al inicio visual de la sección
      // Restamos la altura de la navbar para que la sección quede justo debajo
      const targetPosition = absoluteElementTop - navbarHeight;
      
      window.scrollTo({
        top: Math.max(0, targetPosition), // Evitar scroll negativo
        behavior: "smooth"
      });
      
      setIsOpen(false);
      setDropdownOpen(false);
    }
  };

  // SECCIONES PRINCIPALES - INICIO CAMBIADO POR XTEER
  const navItems = [
    { 
      id: "aceites-xteer",  // CORREGIDO: Ahora va a aceites-xteer
      label: "Xteer",
      logo: "/images/Xteer-logo-black.png"
    },
    { 
      id: "marcas", 
      label: "Marcas"
    },
    { 
      id: "cajas-direccion", 
      label: "Dirección"
    }
  ];

  // SUBMENÚ DE AMORTIGUADORES
  const amortiguadoresItems = [
    {
      id: "durale",
      label: "DURAE",
      description: "Amortiguadores Premium"
    },
    {
      id: "mando", 
      label: "MANDO",
      description: "Tecnología Coreana"
    }
  ];

  const lateralActive = isNavHovered || isOpen;

  // Componentes de líneas decorativas
  const VerticalLines = ({ side = "left" }: { side?: "left" | "right" }) => {
    const count = 12;
    return (
      <>
        {[...Array(count)].map((_, i) => {
          const step = 2 + i * 2.8;
          const posStyle = side === "left" ? { left: `${step}vw` } : { right: `${step}vw` };
          return (
            <motion.div
              key={`${side}-v-${i}`}
              className="absolute top-0 bottom-0"
              style={{
                width: "0.6px",
                ...posStyle,
                background: "linear-gradient(to bottom, rgba(148,163,184,0) 0%, rgba(148,163,184,0.25) 40%, rgba(99,102,241,0.45) 60%, rgba(148,163,184,0) 100%)"
              }}
              animate={{
                scaleY: lateralActive ? [0, 1.2, 0.6, 1] : [0, 0.2, 0],
                opacity: lateralActive ? [0.12, 0.85, 0.6] : [0.06, 0.08, 0]
              }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                delay: i * 0.06,
                ease: "easeInOut"
              }}
            />
          );
        })}
      </>
    );
  };

  const HorizontalLines = ({ side = "left" }: { side?: "left" | "right" }) => {
    const count = 10;
    return (
      <>
        {[...Array(count)].map((_, i) => {
          const top = 6 + i * 8;
          return (
            <motion.div
              key={`${side}-h-${i}`}
              className={side === "left" ? "absolute left-0" : "absolute right-0"}
              style={{
                top: `${top}%`,
                width: "14rem",
                height: "0.6px",
                background: side === "left" 
                  ? "linear-gradient(to right, rgba(148,163,184,0) 0%, rgba(99,102,241,0.25) 40%, rgba(148,163,184,0) 100%)"
                  : "linear-gradient(to left, rgba(148,163,184,0) 0%, rgba(99,102,241,0.25) 40%, rgba(148,163,184,0) 100%)"
              }}
              animate={{
                scaleX: lateralActive ? [0, 1.05, 0.6, 1] : [0, 0.05, 0],
                opacity: lateralActive ? [0.08, 0.7, 0.5] : [0.02, 0.05, 0]
              }}
              transition={{
                duration: 2.0,
                repeat: Infinity,
                delay: i * 0.08,
                ease: "easeInOut"
              }}
            />
          );
        })}
      </>
    );
  };

  return (
    <>
      <motion.nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled 
            ? "bg-white/60 backdrop-blur-3xl border-b border-gray-200/30 shadow-sm" 
            : "bg-white/95 backdrop-blur-lg"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        onMouseEnter={() => setIsNavHovered(true)}
        onMouseLeave={() => setIsNavHovered(false)}
      >
        {/* NEON MOVING LINE */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[1px] overflow-hidden z-40"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.45 }}
        >
          <motion.div
            className="h-full w-full"
            animate={{
              x: ["-100%", "100%"],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{
              background: "linear-gradient(90deg, rgba(0,0,0,0), rgba(30,64,175,0.6), rgba(59,130,246,0.6), rgba(96,165,250,0.45), rgba(59,130,246,0.35), rgba(30,64,175,0.55), rgba(0,0,0,0))",
              backgroundSize: "300% 100%",
              filter: "blur(0.18px) drop-shadow(0 0 6px rgba(59,130,246,0.25))"
            }}
          />
        </motion.div>

        {/* GLASS MORPHISM */}
        {scrolled && (
          <>
            <motion.div
              className="absolute inset-0 bg-white/44 backdrop-blur-3xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.28 }}
            />
            <motion.div
              className="absolute inset-0 bg-gradient-to-b from-white/28 to-white/8 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.36 }}
            />
          </>
        )}

        {/* LEFT GRID */}
        <motion.div
          className="absolute left-0 top-0 bottom-0 w-[32vw] pointer-events-none overflow-hidden z-20"
          animate={{ opacity: lateralActive ? 1 : 0.18 }}
          transition={{ duration: 0.3 }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/2 via-blue-400/1 to-transparent" />
          <VerticalLines side="left" />
          <HorizontalLines side="left" />
        </motion.div>

        {/* RIGHT GRID */}
        <motion.div
          className="absolute right-0 top-0 bottom-0 w-[32vw] pointer-events-none overflow-hidden z-20"
          animate={{ opacity: lateralActive ? 1 : 0.18 }}
          transition={{ duration: 0.3 }}
        >
          <div className="absolute inset-0 bg-gradient-to-l from-blue-500/2 via-blue-400/1 to-transparent" />
          <VerticalLines side="right" />
          <HorizontalLines side="right" />
        </motion.div>

        {/* MAIN CONTENT */}
        <div className="relative z-30">
          <div className="mx-auto max-w-6xl px-4 lg:px-8">
            <div className="flex items-center justify-center h-14">
              <div className="flex items-center justify-between w-full max-w-4xl mx-auto">
                {/* LOGO */}
                <motion.div
                  className="relative flex-shrink-0"
                  whileHover={{ scale: 1.02 }}
                >
                  <motion.button
                    onClick={() => scrollToSection("hero")}
                    className="flex items-center p-1"
                  >
                    <img
                      src={casaMandoLogo}
                      alt="Casa Mando Importaciones"
                      className="h-8 lg:h-9 w-auto object-contain transition-all duration-200"
                    />
                  </motion.button>
                </motion.div>

                {/* DESKTOP MENU CON DROPDOWN */}
                <div className="hidden lg:flex items-center gap-8">
                  {navItems.map((item) => (
                    <motion.div
                      key={item.id}
                      className="relative"
                      onHoverStart={() => setHoveredItem(item.id)}
                      onHoverEnd={() => setHoveredItem(null)}
                    >
                      <motion.button
                        onClick={() => scrollToSection(item.id)}
                        className="relative py-1.5 px-2 group flex items-center gap-2"
                        whileHover={{ y: -0.4 }}
                        whileTap={{ scale: 0.985 }}
                      >
                        {/* Logo para Xteer - TAMAÑO REDUCIDO Y SUBIDO */}
                        {item.logo ? (
                          <div className="relative -mt-2"> {/* Sube el logo 0.5 unidades */}
                            <img
                              src={item.logo}
                              alt={item.label}
                              className="h-4 w-auto object-contain opacity-90 group-hover:opacity-100 transition-opacity" /* h-4 en lugar de h-5 */
                            />
                          </div>
                        ) : (
                          <span className="relative text-[13px] font-medium text-gray-700 tracking-wide transition-colors duration-200 group-hover:text-blue-600">
                            {item.label}
                          </span>
                        )}
                        <motion.div
                          className="absolute -bottom-1 left-0 right-0 h-[1.2px] bg-gradient-to-r from-blue-500 to-blue-400 rounded-full"
                          initial={{ scaleX: 0, opacity: 0 }}
                          whileHover={{ scaleX: 1, opacity: 1 }}
                          transition={{ duration: 0.25, ease: "easeOut" }}
                        />
                        <motion.div
                          className="absolute inset-0 rounded-md border border-transparent pointer-events-none"
                          whileHover={{
                            borderColor: "rgba(59, 130, 246, 0.1)",
                            boxShadow: "0 1px 8px rgba(59, 130, 246, 0.08)",
                            backgroundColor: "rgba(59, 130, 246, 0.02)"
                          }}
                          transition={{ duration: 0.15 }}
                        />
                      </motion.button>
                    </motion.div>
                  ))}
                  
                  {/* DROPDOWN AMORTIGUADORES */}
                  <div className="relative" ref={dropdownRef}>
                    <motion.button
                      onClick={() => setDropdownOpen(!dropdownOpen)}
                      onMouseEnter={() => setDropdownOpen(true)}
                      className="relative py-1.5 px-2 group flex items-center gap-1"
                      whileHover={{ y: -0.4 }}
                      whileTap={{ scale: 0.985 }}
                    >
                      <span className="relative text-[13px] font-medium text-gray-700 tracking-wide transition-colors duration-200 group-hover:text-blue-600">
                        Amortiguadores
                      </span>
                      <ChevronDown className={`w-3 h-3 text-gray-500 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
                      <motion.div
                        className="absolute -bottom-1 left-0 right-0 h-[1.2px] bg-gradient-to-r from-blue-500 to-blue-400 rounded-full"
                        initial={{ scaleX: 0, opacity: 0 }}
                        whileHover={{ scaleX: 1, opacity: 1 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                      />
                    </motion.button>

                    {/* MENÚ DESPLEGABLE */}
                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          className="absolute top-full left-0 mt-2 w-64 bg-white/95 backdrop-blur-xl rounded-xl shadow-xl border border-gray-200/50 overflow-hidden"
                          initial={{ opacity: 0, y: -10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -10, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="p-2">
                            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 py-2">
                              Marcas de Amortiguadores
                            </div>
                            {amortiguadoresItems.map((item) => (
                              <motion.button
                                key={item.id}
                                onClick={() => scrollToSection(item.id)}
                                className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-blue-50 transition-colors duration-150 group"
                                whileHover={{ x: 2 }}
                              >
                                <div className="font-medium text-gray-900 group-hover:text-blue-700">
                                  {item.label}
                                </div>
                                <div className="text-xs text-gray-500 group-hover:text-gray-600">
                                  {item.description}
                                </div>
                              </motion.button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* CALL BUTTON */}
                <div className="hidden lg:flex relative flex-shrink-0">
                  <Button
                    onClick={() => scrollToSection("cajas-direccion")}
                    className="gap-2 font-medium text-[13px] px-5 py-2 rounded-full transition-all duration-200 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-md hover:shadow-lg"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Cotizar</span>
                  </Button>
                </div>

                {/* MOBILE MENU BUTTON */}
                <div className="lg:hidden">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsOpen(!isOpen)}
                    className="rounded-lg transition-all duration-200 text-gray-700 hover:bg-gray-100 hover:text-black w-8 h-8"
                    aria-label="Abrir menú"
                  >
                    <AnimatePresence mode="wait">
                      {isOpen ? (
                        <motion.div
                          key="close"
                          initial={{ rotate: -90, opacity: 0 }}
                          animate={{ rotate: 0, opacity: 1 }}
                          exit={{ rotate: 90, opacity: 0 }}
                          transition={{ duration: 0.18 }}
                        >
                          <X className="w-4 h-4" />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="menu"
                          initial={{ rotate: 90, opacity: 0 }}
                          animate={{ rotate: 0, opacity: 1 }}
                          exit={{ rotate: -90, opacity: 0 }}
                          transition={{ duration: 0.18 }}
                        >
                          <Menu className="w-4 h-4" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-black/30 backdrop-blur-md"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              className="absolute inset-0 flex flex-col bg-white shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="bg-white/95 backdrop-blur-xl p-4">
                <div className="flex items-center justify-between">
                  <motion.button
                    onClick={() => {
                      scrollToSection("hero");
                      setIsOpen(false);
                    }}
                    className="flex items-center gap-2 p-1.5"
                    whileTap={{ scale: 0.95 }}
                  >
                    <img
                      src={casaMandoLogo}
                      alt="Casa Mando Importaciones"
                      className="h-8 w-auto object-contain"
                    />
                  </motion.button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsOpen(false)}
                    className="rounded-lg text-gray-700 hover:bg-gray-100 hover:text-gray-900 w-8 h-8"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4">
                <div className="space-y-3 mt-4">
                  {navItems.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ x: 40, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.08 }}
                    >
                      <Button
                        variant="ghost"
                        onClick={() => {
                          scrollToSection(item.id);
                          setIsOpen(false);
                        }}
                        className="w-full justify-start text-gray-900 hover:text-blue-600 hover:bg-blue-50 rounded-xl py-4 px-4 transition-all duration-200 font-medium text-base border border-transparent hover:border-blue-100 flex items-center gap-3"
                      >
                        {item.logo ? (
                          <>
                            <img
                              src={item.logo}
                              alt={item.label}
                              className="h-4 w-auto object-contain" /* h-4 también en móvil */
                            />
                            <span>{item.label}</span>
                          </>
                        ) : (
                          <span>{item.label}</span>
                        )}
                      </Button>
                    </motion.div>
                  ))}
                  
                  {/* AMORTIGUADORES EN MÓVIL - VERSIÓN MEJORADA */}
                  <motion.div
                    initial={{ x: 40, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: navItems.length * 0.08 }}
                    className="border border-gray-200 rounded-xl bg-gray-50/50"
                  >
                    <button
                      onClick={() => setMobileAmortiguadoresOpen(!mobileAmortiguadoresOpen)}
                      className="w-full flex items-center justify-between p-4 text-left hover:bg-white/70 transition-colors rounded-xl"
                    >
                      <div>
                        <div className="text-sm font-semibold text-gray-900">Amortiguadores</div>
                        <div className="text-xs text-gray-500 mt-0.5">Selecciona una marca</div>
                      </div>
                      <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${mobileAmortiguadoresOpen ? 'rotate-180' : ''}`} />
                    </button>
                    
                    <AnimatePresence>
                      {mobileAmortiguadoresOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden border-t border-gray-200"
                        >
                          <div className="p-3 space-y-2 bg-white/30">
                            {amortiguadoresItems.map((item) => (
                              <Button
                                key={item.id}
                                variant="ghost"
                                onClick={() => {
                                  scrollToSection(item.id);
                                  setIsOpen(false);
                                  setMobileAmortiguadoresOpen(false);
                                }}
                                className="w-full justify-start text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg py-3 px-4 transition-all duration-200 font-normal text-sm border border-gray-100"
                              >
                                <div className="text-left">
                                  <div className="font-semibold text-gray-900">{item.label}</div>
                                  <div className="text-xs text-gray-500 mt-0.5">{item.description}</div>
                                </div>
                              </Button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  {/* BOTÓN COTIZAR EN MÓVIL */}
                  <motion.div
                    initial={{ x: 40, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: (navItems.length + 1) * 0.08 }}
                    className="pt-4"
                  >
                    <Button
                      onClick={() => {
                        scrollToSection("cajas-direccion");
                        setIsOpen(false);
                      }}
                      className="w-full gap-3 font-medium text-base py-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-md"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Cotizar</span>
                    </Button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
