import { motion, AnimatePresence } from 'framer-motion';
import { X, Cookie, Check, Info } from 'lucide-react';
import { useState } from 'react';

export function CookieInfoModal({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [performanceActive, setPerformanceActive] = useState(false);
  const [advertisingActive, setAdvertisingActive] = useState(false);
  const [hoveredCookie, setHoveredCookie] = useState<string | null>(null);

  const handleRejectAll = () => {
    setPerformanceActive(false);
    setAdvertisingActive(false);
    setTimeout(() => onOpenChange(false), 300);
  };

  const handleAcceptAll = () => {
    setPerformanceActive(true);
    setAdvertisingActive(true);
    setTimeout(() => onOpenChange(false), 300);
  };

  const cookieDescriptions = {
    necessary: "Estas cookies son estrictamente necesarias para que el sitio web funcione correctamente. Incluyen funciones de seguridad, accesibilidad y gestión de sesiones.",
    performance: "Estas cookies nos ayudan a entender cómo los visitantes interactúan con nuestro sitio web, recopilando información de forma anónima para mejorar la experiencia.",
    advertising: "Estas cookies se utilizan para mostrar publicidad relevante para usted basada en sus intereses y pueden ser compartidas con terceros para este propósito."
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onOpenChange(false)}
            className="fixed inset-0 bg-black/30 z-50"
          />
          
          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-xl shadow-xl border border-gray-200 max-w-md w-full max-h-[90vh] overflow-hidden"
            >
              {/* Header */}
              <div className="px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-slate-50 to-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-slate-600 to-slate-700 rounded-lg flex items-center justify-center">
                      <Cookie className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold text-gray-900">
                        Configuración de Cookies
                      </h2>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Casa Mando Importaciones
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => onOpenChange(false)}
                    className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Contenido */}
              <div className="px-6 py-4 max-h-[60vh] overflow-y-auto">
                {/* Texto explicativo de Panasonic */}
                <div className="mb-4">
                  <p className="text-gray-600 text-sm leading-relaxed mb-3">
                    Utilizamos tecnologías que almacenan y acceden a información en su dispositivo (por ejemplo, cookies, píxeles y complementos); por conveniencia, todas se denominarán aquí "cookies". Utilizamos cookies estrictamente necesarias para que nuestro sitio web funcione.
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-3">
                    Otras cookies, incluyendo cookies de terceros, se utilizarán únicamente con su consentimiento, para medir la audiencia de nuestro sitio web, para mejorar la forma en que nuestro sitio web funciona para usted, para proporcionar una mayor funcionalidad y personalización y para ofrecerle publicidad personalizada que corresponda con sus intereses.
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    Si está de acuerdo con nuestro uso de cookies para estos fines, por favor haga clic en "Permitirlas todas" para aceptar todas las cookies. Si desea que utilicemos solo las cookies estrictamente necesarias, por favor haga clic en "Rechazarlas todas".
                  </p>
                </div>

                {/* Categorías de cookies */}
                <div className="space-y-3 mb-4">
                  {/* Cookies Estrictamente Necesarias */}
                  <div 
                    className="border border-gray-200 rounded-lg p-3 bg-blue-50/30 relative"
                    onMouseEnter={() => setHoveredCookie('necessary')}
                    onMouseLeave={() => setHoveredCookie(null)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-medium text-gray-900">Cookies necesarias</h3>
                        <Info className="w-3 h-3 text-gray-400" />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500">Siempre activas</span>
                        <div className="w-10 h-5 bg-blue-600 rounded-full flex items-center justify-end px-0.5 cursor-not-allowed">
                          <div className="w-4 h-4 bg-white rounded-full" />
                        </div>
                      </div>
                    </div>
                    
                    {/* Tooltip hover */}
                    {hoveredCookie === 'necessary' && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute top-full left-0 right-0 mt-2 bg-gray-900 text-white text-xs rounded-lg p-3 z-10 shadow-lg"
                      >
                        {cookieDescriptions.necessary}
                      </motion.div>
                    )}
                  </div>

                  {/* Cookies de Rendimiento */}
                  <div 
                    className="border border-gray-200 rounded-lg p-3 hover:border-gray-300 transition-colors relative"
                    onMouseEnter={() => setHoveredCookie('performance')}
                    onMouseLeave={() => setHoveredCookie(null)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-medium text-gray-900">Cookies de rendimiento</h3>
                        <Info className="w-3 h-3 text-gray-400" />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500">
                          {performanceActive ? 'Activadas' : 'Desactivadas'}
                        </span>
                        <div 
                          className={`w-10 h-5 rounded-full flex items-center px-0.5 cursor-pointer transition-colors ${
                            performanceActive ? 'bg-slate-600 justify-end' : 'bg-gray-300 justify-start'
                          }`}
                          onClick={() => setPerformanceActive(!performanceActive)}
                        >
                          <div className="w-4 h-4 bg-white rounded-full shadow-sm" />
                        </div>
                      </div>
                    </div>
                    
                    {/* Tooltip hover */}
                    {hoveredCookie === 'performance' && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute top-full left-0 right-0 mt-2 bg-gray-900 text-white text-xs rounded-lg p-3 z-10 shadow-lg"
                      >
                        {cookieDescriptions.performance}
                      </motion.div>
                    )}
                  </div>

                  {/* Cookies Publicitarias */}
                  <div 
                    className="border border-gray-200 rounded-lg p-3 hover:border-gray-300 transition-colors relative"
                    onMouseEnter={() => setHoveredCookie('advertising')}
                    onMouseLeave={() => setHoveredCookie(null)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-medium text-gray-900">Cookies publicitarias</h3>
                        <Info className="w-3 h-3 text-gray-400" />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500">
                          {advertisingActive ? 'Activadas' : 'Desactivadas'}
                        </span>
                        <div 
                          className={`w-10 h-5 rounded-full flex items-center px-0.5 cursor-pointer transition-colors ${
                            advertisingActive ? 'bg-slate-600 justify-end' : 'bg-gray-300 justify-start'
                          }`}
                          onClick={() => setAdvertisingActive(!advertisingActive)}
                        >
                          <div className="w-4 h-4 bg-white rounded-full shadow-sm" />
                        </div>
                      </div>
                    </div>
                    
                    {/* Tooltip hover */}
                    {hoveredCookie === 'advertising' && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute top-full left-0 right-0 mt-2 bg-gray-900 text-white text-xs rounded-lg p-3 z-10 shadow-lg"
                      >
                        {cookieDescriptions.advertising}
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* Información adicional de Panasonic */}
                <div className="bg-blue-50/50 rounded-lg p-3 border border-blue-100">
                  <p className="text-xs text-blue-700 leading-relaxed">
                    <strong>Nota:</strong> En cualquier momento, puede retirar su consentimiento y modificar su selección haciendo clic en el icono de cookie azul situado en la esquina inferior izquierda de nuestro sitio web. Si algunas funciones no se muestran correctamente después de haber dado su consentimiento para el uso de cookies publicitarias, por favor intente recargar la página.
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="px-6 py-4 border-t border-gray-100 bg-gray-50">
                <div className="flex gap-3">
                  <button
                    onClick={handleRejectAll}
                    className="flex-1 px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium transition-colors hover:border-gray-400 flex items-center justify-center gap-2"
                  >
                    <X className="w-4 h-4" />
                    Rechazarlas todas
                  </button>
                  <button
                    onClick={handleAcceptAll}
                    className="flex-1 px-4 py-2.5 bg-gradient-to-r from-slate-600 to-slate-700 text-white rounded-lg text-sm font-medium transition-all hover:from-slate-700 hover:to-slate-800 flex items-center justify-center gap-2"
                  >
                    <Check className="w-4 h-4" />
                    Permitirlas todas
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
