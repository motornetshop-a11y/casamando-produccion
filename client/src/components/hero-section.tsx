import { HeroLeftSection } from './hero-left-section';
import { HeroRightSection } from './hero-right-section';

export function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col lg:flex-row overflow-hidden">
      {/* COMPONENTE IZQUIERDO - FONDO BLANCO */}
      <HeroLeftSection />
      
      {/* COMPONENTE DERECHO - UNIVERSO */}
      <HeroRightSection />
    </section>
  );
}
