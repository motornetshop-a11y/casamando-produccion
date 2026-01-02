import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

export function AsesoriaSection() {
  const openWhatsApp = () => {
    const phoneNumber = '3138495684'; // NÚMERO ACTUALIZADO
    const message = `Hola, necesito asesoría especializada para mi vehículo. ¿Podrían ayudarme?`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <section className="w-full relative overflow-hidden bg-white py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-primary/5 to-accent/5 backdrop-blur-sm rounded-2xl border border-gray-200/40 p-8 lg:p-12 max-w-4xl mx-auto text-center">
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4 tracking-tight">
              ¿Necesitas asesoría especializada?
            </h3>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              Nuestros expertos te ayudarán a encontrar la solución perfecta para tu vehículo
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                onClick={openWhatsApp}
                className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                size="lg"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                <span className="font-semibold">Contactar Asesor</span>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
