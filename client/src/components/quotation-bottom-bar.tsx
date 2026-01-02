import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { X, MessageCircle, Search, Send, CheckCircle, AlertCircle, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CookieInfoModal } from "./cookie-consent-modal";

const REPUESTOS = [
  "Amortiguadores delanteros",
  "Amortiguadores traseros", 
  "Aceite de motor sintético",
  "Aceite de motor semisintético",
  "Filtro de aceite",
  "Filtro de aire",
  "Bujías",
  "Pastillas de freno delanteras",
  "Pastillas de freno traseras",
  "Discos de freno",
  "Rotulas",
  "Terminales",
  "Brazos de suspensión",
  "Muelles",
  "Kit de embrague",
  "Bomba de agua",
  "Correa de distribución",
  "Batería",
  "Líquido de frenos",
  "Anticongelante"
];

export function QuotationBottomBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedRepuestos, setSelectedRepuestos] = useState<string[]>([]);
  const [vin, setVin] = useState("");
  const [phone, setPhone] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [isCookieModalOpen, setIsCookieModalOpen] = useState(false);
  const [step, setStep] = useState<"contact" | "repuestos">("contact");

  const filteredRepuestos = REPUESTOS.filter(repuesto =>
    repuesto.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleRepuesto = (repuesto: string) => {
    setSelectedRepuestos(prev => 
      prev.includes(repuesto) 
        ? prev.filter(r => r !== repuesto)
        : [...prev, repuesto]
    );
  };

  const generateWhatsAppMessage = () => {
    const repuestosText = selectedRepuestos.length > 0 
      ? `*REPUESTOS SOLICITADOS:*\n${selectedRepuestos.map(r => `• *${r}*`).join('\n')}`
      : "*REPUESTOS:* No especificados";

    const vinText = vin ? `*VIN:* ${vin}` : "*VIN:* No proporcionado";
    const phoneText = phone ? `*CLIENTE:* ${phone}` : "*CLIENTE:* No proporcionado";
    
    const timestamp = new Date().toLocaleString('es-CO', {
      timeZone: 'America/Bogota',
      dateStyle: 'short',
      timeStyle: 'short'
    });

    return `*COTIZACIÓN ÁGIL - CASA MANDO*\n*FECHA:* ${timestamp}\n\n${repuestosText}\n\n${vinText}\n${phoneText}\n\n_Cliente espera tu respuesta_`;
  };

  const sendToWhatsApp = () => {
    setIsSending(true);
    
    const message = generateWhatsAppMessage();
    const encodedMessage = encodeURIComponent(message);
    
    const whatsappNumber = "573104852837";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    
    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
      setTimeout(() => {
        setSelectedRepuestos([]);
        setVin("");
        setPhone("");
        setIsSent(false);
        setIsOpen(false);
        setStep("contact");
      }, 3000);
    }, 2000);
  };

  const handleContactContinue = () => {
    if (vin.trim() && phone.trim()) {
      setStep("repuestos");
    }
  };

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="fixed bottom-0 left-0 right-0 z-40"
      >
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 border-t border-green-700">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between px-4 py-1">
              <button 
                onClick={() => setIsCookieModalOpen(true)} 
                className="text-white p-0.5 transition-all duration-300 hover:scale-110 flex-shrink-0" 
                title="Política de Cookies"
              >
                <img 
                  src="/images/galletamando.png" 
                  alt="Política de Cookies" 
                  className="w-10 h-10 object-contain"
                />
              </button>

              <div className="flex items-center gap-2">
                <div className="relative">
                  <Zap className="w-3.5 h-3.5 text-amber-300" />
                  <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse"></div>
                </div>
                <p className="text-xs font-bold text-white">COTIZADOR ÁGIL</p>
                <Button
                  onClick={() => setIsOpen(true)}
                  className="bg-white text-green-700 hover:bg-gray-100 px-2.5 py-0.5 h-5 text-xs font-bold gap-1.5 shadow-sm"
                >
                  <Zap className="w-2.5 h-2.5" />
                  Cotizar
                </Button>
              </div>

              <div className="w-10 flex-shrink-0"></div>
            </div>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !isSending && !isSent && setIsOpen(false)}
              className="fixed inset-0 bg-black/20 z-40"
            />
            
            <motion.div
              initial={{ opacity: 0, y: "100%"} }
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 max-h-[75vh] overflow-hidden"
            >
              {isSending && (
                <div className="absolute inset-0 bg-white/90 z-10 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full mx-auto mb-4 animate-spin" />
                    <p className="text-green-600 font-semibold">Abriendo WhatsApp...</p>
                    <p className="text-gray-600 text-sm mt-2">Enviando a Casa Mando</p>
                  </div>
                </div>
              )}

              {isSent && (
                <div className="absolute inset-0 bg-white/90 z-10 flex items-center justify-center">
                  <div className="text-center">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <p className="text-green-600 font-semibold text-lg">¡Listo para enviar!</p>
                    <p className="text-gray-600 mt-2">Confirma el envío en WhatsApp</p>
                  </div>
                </div>
              )}

              <div className="sticky top-0 bg-white border-b border-gray-200 p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5">
                      <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                        <Zap className="w-3 h-3 text-white" />
                      </div>
                      <div>
                        <h2 className="text-sm font-bold text-gray-900">COTIZADOR ÁGIL</h2>
                        <p className="text-[10px] text-gray-500 font-medium">Casa Mando</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 ml-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step === "contact" ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white" : "bg-gray-100 text-gray-400"}`}>
                        1
                      </div>
                      <div className="w-1 h-1 bg-gray-300 rounded-full" />
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step === "repuestos" ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white" : "bg-gray-100 text-gray-400"}`}>
                        2
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      if (!isSending && !isSent) {
                        setIsOpen(false);
                        setStep("contact");
                      }
                    }}
                    disabled={isSending}
                    className="h-6 w-6 p-0 rounded hover:bg-gray-100"
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              </div>

              <div className="p-3 overflow-y-auto max-h-[45vh]">
                {step === "contact" ? (
                  <div className="space-y-4">
                    {/* Mensaje de instrucción */}
                    <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-lg p-3">
                      <div className="flex items-start gap-2">
                        <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <Zap className="w-3 h-3 text-white" />
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-blue-800 mb-1">COTIZADOR ÁGIL EN 2 PASOS</h3>
                          <p className="text-xs text-blue-700">
                            Para brindarte una cotización precisa y rápida, necesitamos tus datos de contacto primero.
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                            <p className="text-xs text-blue-600 font-semibold">
                              Paso 1: VIN y WhatsApp → Paso 2: Selecciona repuestos
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Campos de contacto */}
                    <div className="space-y-3">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="block text-xs font-bold text-gray-800">VIN DEL VEHÍCULO *</label>
                          <span className="text-xs text-red-600 font-semibold">OBLIGATORIO</span>
                        </div>
                        <div className="relative">
                          <Input
                            placeholder="Ej: 1HGCM82633A123456"
                            value={vin}
                            onChange={(e) => setVin(e.target.value)}
                            className="bg-gray-50 border-gray-300 focus:border-green-500 focus:ring-1 focus:ring-green-500 text-xs h-9 pl-3 font-medium"
                            disabled={isSending}
                          />
                          <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                            <div className="w-5 h-5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center shadow-sm">
                              <span className="text-[10px] font-bold text-white">VIN</span>
                            </div>
                          </div>
                        </div>
                        <p className="text-xs text-gray-600 mt-1 font-medium">
                          Número de identificación de 17 caracteres de tu vehículo
                        </p>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="block text-xs font-bold text-gray-800">TU WHATSAPP *</label>
                          <span className="text-xs text-red-600 font-semibold">OBLIGATORIO</span>
                        </div>
                        <div className="relative">
                          <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                            <div className="w-5 h-5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center shadow-sm">
                              <span className="text-[10px] font-bold text-white">WA</span>
                            </div>
                          </div>
                          <Input
                            placeholder="+57 300 123 4567"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="bg-gray-50 border-gray-300 focus:border-green-500 focus:ring-1 focus:ring-green-500 text-xs h-9 pl-10 font-medium"
                            disabled={isSending}
                          />
                        </div>
                        <p className="text-xs text-gray-600 mt-1 font-medium">
                          Te contactaremos por este número para enviarte la cotización
                        </p>
                      </div>
                    </div>

                    {/* Botón continuar */}
                    <div className="pt-2">
                      <Button
                        onClick={handleContactContinue}
                        disabled={!vin.trim() || !phone.trim()}
                        className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-2.5 text-xs shadow-sm hover:shadow transition-all duration-300"
                      >
                        {vin.trim() && phone.trim() ? (
                          <>
                            <Zap className="w-3 h-3 mr-1.5" />
                            CONTINUAR A SELECCIÓN DE REPUESTOS
                            <span className="ml-2 text-xs">→</span>
                          </>
                        ) : (
                          "COMPLETA TODOS LOS CAMPOS PARA CONTINUAR"
                        )}
                      </Button>
                      <p className="text-xs text-gray-500 text-center mt-2 font-medium">
                        Los campos marcados con * son obligatorios para continuar
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Encabezado repuestos */}
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-2">
                          <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mt-0.5">
                            <span className="text-xs font-bold text-white">2</span>
                          </div>
                          <div>
                            <h3 className="text-sm font-bold text-green-800 mb-1">SELECCIÓN DE REPUESTOS</h3>
                            <p className="text-xs text-green-700">
                              Selecciona los repuestos que necesitas cotizar. Usa el buscador para encontrar rápido.
                            </p>
                          </div>
                        </div>
                        <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-2.5 py-1 rounded text-xs font-bold shadow-sm">
                          PASO 2/2
                        </div>
                      </div>
                    </div>

                    {/* Información del cliente */}
                    <div className="bg-gray-50 border border-gray-300 rounded-lg p-2.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center shadow-sm">
                            <span className="text-xs font-bold text-white">✓</span>
                          </div>
                          <div>
                            <p className="text-xs font-bold text-gray-800">VIN: <span className="font-extrabold">{vin}</span></p>
                            <p className="text-xs text-gray-700 font-medium">WhatsApp: {phone}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => setStep("contact")}
                          className="text-xs text-blue-600 hover:text-blue-800 font-bold hover:underline"
                        >
                          EDITAR
                        </button>
                      </div>
                    </div>

                    {/* Búsqueda de repuestos */}
                    <div className="relative">
                      <Search className="absolute left-2.5 top-1/2 transform -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                      <Input
                        placeholder="Buscar repuestos por nombre..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-9 bg-gray-50 border-gray-300 focus:border-green-500 focus:ring-1 focus:ring-green-500 text-xs h-9 font-medium"
                        disabled={isSending}
                      />
                      {searchTerm && (
                        <button
                          onClick={() => setSearchTerm("")}
                          className="absolute right-2.5 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {/* Lista de repuestos */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {filteredRepuestos.map((repuesto) => (
                        <button
                          key={repuesto}
                          onClick={() => !isSending && toggleRepuesto(repuesto)}
                          disabled={isSending}
                          className={`p-2.5 rounded-lg border text-left transition-all duration-200 ${
                            selectedRepuestos.includes(repuesto)
                              ? 'border-green-500 bg-gradient-to-r from-green-50 to-emerald-50 text-green-800 shadow-sm'
                              : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
                          } ${isSending ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-medium truncate">{repuesto}</span>
                            <div className={`w-5 h-5 rounded-lg border flex items-center justify-center flex-shrink-0 ml-1.5 ${
                              selectedRepuestos.includes(repuesto)
                                ? 'bg-gradient-to-r from-green-500 to-emerald-500 border-green-500'
                                : 'bg-white border-gray-300'
                            }`}>
                              {selectedRepuestos.includes(repuesto) && (
                                <div className="w-2.5 h-2.5 bg-white rounded-sm" />
                              )}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>

                    {/* Contador de seleccionados */}
                    {selectedRepuestos.length > 0 && (
                      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-lg p-2.5">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center shadow-sm">
                              <span className="text-xs font-bold text-white">{selectedRepuestos.length}</span>
                            </div>
                            <div>
                              <p className="text-xs font-bold text-blue-800">
                                {selectedRepuestos.length} REPUESTO{selectedRepuestos.length !== 1 ? 'S' : ''} SELECCIONADO{selectedRepuestos.length !== 1 ? 'S' : ''}
                              </p>
                              <p className="text-xs text-blue-600 font-medium">Listo para cotizar</p>
                            </div>
                          </div>
                          <button
                            onClick={() => setSelectedRepuestos([])}
                            className="text-xs text-red-600 hover:text-red-800 font-bold hover:underline"
                          >
                            LIMPIAR
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Vista previa */}
                    {selectedRepuestos.length > 0 && (
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-3 border border-green-200">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <div className="w-5 h-5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                              <span className="text-xs font-bold text-white">✓</span>
                            </div>
                            <h4 className="text-xs font-bold text-green-800">VISTA PREVIA DEL MENSAJE:</h4>
                          </div>
                          <span className="text-xs text-green-700 font-bold bg-green-100 px-2 py-0.5 rounded">LISTO PARA ENVIAR</span>
                        </div>
                        <div className="text-xs text-green-800 bg-white p-2.5 rounded border border-green-300 max-h-24 overflow-y-auto font-medium">
                          {generateWhatsAppMessage().split('\n').map((line, i) => (
                            <div key={i} className={line.includes('*') ? 'font-bold' : ''}>
                              {line.replace(/\*/g, '')}
                            </div>
                          ))}
                        </div>
                        <div className="flex items-center gap-2 mt-2.5">
                          <div className="w-2 h-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full animate-pulse"></div>
                          <p className="text-xs text-green-700 font-bold">Se enviará a Casa Mando (310 485 2837)</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Footer con botones */}
              <div className="sticky bottom-0 bg-white border-t border-gray-300 p-2.5">
                <div className="flex items-center justify-between">
                  {step === "contact" ? (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setIsOpen(false)}
                        disabled={isSending}
                        className="text-xs h-8 px-3 border-gray-400 font-medium hover:border-gray-500"
                      >
                        Cancelar
                      </Button>
                      <div className="text-center">
                        <p className="text-xs font-bold text-gray-800">PASO 1 DE 2</p>
                        <p className="text-[10px] text-gray-600 font-medium">Información de contacto</p>
                      </div>
                      <Button
                        onClick={handleContactContinue}
                        disabled={!vin.trim() || !phone.trim()}
                        className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-4 py-2 h-8 text-xs font-bold gap-2 disabled:opacity-50 shadow-sm hover:shadow"
                      >
                        <span>CONTINUAR</span>
                        <span className="text-xs">→</span>
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setStep("contact")}
                        disabled={isSending}
                        className="text-xs h-8 px-3 border-gray-400 font-medium hover:border-gray-500"
                      >
                        ← VOLVER
                      </Button>
                      <div className="text-center">
                        <p className="text-xs font-bold text-gray-800">PASO 2 DE 2</p>
                        <p className="text-[10px] text-gray-600 font-medium">Selección de repuestos</p>
                      </div>
                      <Button
                        onClick={sendToWhatsApp}
                        disabled={selectedRepuestos.length === 0 || isSending}
                        className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-4 py-2 h-8 text-xs font-bold gap-2 disabled:opacity-50 shadow-sm hover:shadow"
                      >
                        {isSending ? (
                          <>
                            <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            ABRIENDO...
                          </>
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5" />
                            ENVIAR COTIZACIÓN
                          </>
                        )}
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      <CookieInfoModal open={isCookieModalOpen} onOpenChange={setIsCookieModalOpen}/>
    </>
  );
}
