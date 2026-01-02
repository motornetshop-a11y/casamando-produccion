import { useState, useEffect } from "react";
import { OilBrochureSection } from "./oil-brochure-section";
import { OilMobileSection } from "./oil-mobile-section";

export function OilSectionWrapper() {
  const [isMobile, setIsMobile] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const checkDevice = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    checkDevice();
    window.addEventListener("resize", checkDevice);
    return () => window.removeEventListener("resize", checkDevice);
  }, []);

  if (!isClient) {
    return <div className="w-full h-screen bg-gray-100" />;
  }

  return isMobile ? <OilMobileSection /> : <OilBrochureSection />;
}
