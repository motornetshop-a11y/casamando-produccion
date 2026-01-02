import { useState, useEffect } from "react";
import { MandoPromoDesktop } from "./mando-promo-desktop";
import { MandoPromoMobile } from "./mando-promo-mobile";

export function MandoPromoWrapper() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkDevice = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);

    return () => {
      window.removeEventListener('resize', checkDevice);
    };
  }, []);

  if (typeof window === 'undefined') {
    return <div className="w-full h-96 bg-gray-100" />;
  }

  return (
    <>
      {isMobile ? (
        <MandoPromoMobile />
      ) : (
        <MandoPromoDesktop />
      )}
    </>
  );
}
