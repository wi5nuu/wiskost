import { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import { floatingWhatsAppConfig, whatsappConfig } from '../config';

export function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    // Show button after a short delay
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (!floatingWhatsAppConfig.enabled) return null;

  const handleWhatsAppClick = () => {
    window.open(whatsappConfig.getWhatsAppLink(floatingWhatsAppConfig.message), '_blank');
  };

  const positionClasses = floatingWhatsAppConfig.position === 'right' 
    ? 'right-6 sm:right-8' 
    : 'left-6 sm:left-8';

  return (
    <div 
      className={`fixed bottom-24 ${positionClasses} z-40 transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="relative flex items-center">
        {/* Tooltip/Label */}
        <div 
          className={`absolute whitespace-nowrap px-4 py-2 bg-white text-[#141414] text-sm font-medium rounded-lg shadow-lg transition-all duration-300 ${
            floatingWhatsAppConfig.position === 'right' 
              ? 'right-[calc(100%+12px)] origin-right' 
              : 'left-[calc(100%+12px)] origin-left'
          } ${isHovered ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'}`}
        >
          {floatingWhatsAppConfig.label}
          {/* Arrow pointing to button */}
          <div 
            className={`absolute top-1/2 -translate-y-1/2 w-2 h-2 bg-white rotate-45 ${
              floatingWhatsAppConfig.position === 'right' 
                ? '-right-1' 
                : '-left-1'
            }`}
          />
        </div>

        {/* Main Button */}
        <button
          onClick={handleWhatsAppClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg hover:bg-[#20bd5a] hover:scale-110 active:scale-95 transition-all duration-300"
          aria-label={floatingWhatsAppConfig.label}
        >
          {/* Pulsing rings effect */}
          <div className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30 duration-[3s]" />
          <div className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20 duration-[3s]" style={{ animationDelay: '1.5s' }} />
          
          <MessageCircle className="w-7 h-7 relative z-10" />
        </button>
      </div>
    </div>
  );
}
