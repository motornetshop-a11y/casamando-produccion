import { useState, useEffect } from 'react';

export type CookieConsent = {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
  preferences: boolean;
};

export type ConsentStatus = 'accepted' | 'rejected' | 'custom' | 'pending';

export function useCookieConsent() {
  const [consent, setConsent] = useState<CookieConsent>({
    essential: true,
    analytics: false,
    marketing: false,
    preferences: false
  });
  const [status, setStatus] = useState<ConsentStatus>('pending');
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const savedConsent = localStorage.getItem('cookie-consent');
    if (savedConsent) {
      try {
        const parsed = JSON.parse(savedConsent);
        setConsent(parsed.consent);
        setStatus(parsed.status);
        setIsModalOpen(false);
      } catch {
        // Si hay error al parsear, mostrar modal
        setIsModalOpen(true);
      }
    } else {
      setIsModalOpen(true);
    }
  }, []);

  const saveConsent = (newConsent: CookieConsent, newStatus: ConsentStatus) => {
    setConsent(newConsent);
    setStatus(newStatus);
    localStorage.setItem('cookie-consent', JSON.stringify({
      consent: newConsent,
      status: newStatus,
      timestamp: new Date().toISOString()
    }));
    setIsModalOpen(false);
  };

  const acceptAll = () => {
    saveConsent({
      essential: true,
      analytics: true,
      marketing: true,
      preferences: true
    }, 'accepted');
  };

  const rejectAll = () => {
    saveConsent({
      essential: true, // Siempre necesarias
      analytics: false,
      marketing: false,
      preferences: false
    }, 'rejected');
  };

  const saveCustom = (customConsent: CookieConsent) => {
    saveConsent(customConsent, 'custom');
  };

  return {
    consent,
    status,
    isModalOpen,
    setIsModalOpen,
    acceptAll,
    rejectAll,
    saveCustom
  };
}
