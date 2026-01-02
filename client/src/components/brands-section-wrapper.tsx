import { useState, useEffect } from "react";
import { BrandsSection } from "./brands-section";
import { BrandsSectionMobile } from "./brands-section-mobile";

export function BrandsSectionWrapper() {
  const [isMobile, setIsMobile] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const checkDevice = () => {
      // Desktop: > 1024px, Tablet: 768px - 1024px, Mobile: < 768px
      setIsMobile(window.innerWidth < 1024);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);

    return () => {
      window.removeEventListener('resize', checkDevice);
    };
  }, []);

  if (!isClient) {
    return <div className="min-h-screen bg-white" />;
  }

  return isMobile ? <BrandsSectionMobile /> : <BrandsSection />;
}
