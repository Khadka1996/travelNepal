"use client";

import { useEffect, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';

export default function WhatsAppButton() {
  const [isMobile, setIsMobile] = useState(false);
  const [showChatText, setShowChatText] = useState(false);

  const playSound = () => {
    // Create audio element on demand
    const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-positive-interface-beep-221.mp3');
    audio.volume = 0.3;
    audio.play().catch(e => console.log("Audio play failed:", e));
  };

  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);
    
    // Show chat text and play sound after delay
    const showTimer = setTimeout(() => {
      setShowChatText(true);
      playSound();
    }, 1000);

    // Hide the chat text after duration
    const hideTimer = setTimeout(() => {
      setShowChatText(false);
    }, 6000);

    return () => {
      window.removeEventListener('resize', checkIfMobile);
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  const handleWhatsAppClick = () => {
    const phoneNumber = '9779823153502';
    const message = 'Hello! I have a question.';
    
    const url = isMobile 
      ? `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
      : `https://web.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;
    
    window.open(url, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isMobile ? (
        <button
          className="flex items-center justify-center w-14 h-14 bg-[#19B088] text-white rounded-full shadow-lg cursor-pointer hover:bg-green-600 transition-all"
          onClick={handleWhatsAppClick}
          aria-label="Chat with us on WhatsApp"
        >
          <FaWhatsapp className="w-8 h-8" />
        </button>
      ) : (
        <div className="flex flex-col items-end gap-2">
          {showChatText && (
            <div className="relative bg-black px-4 py-3 rounded-lg shadow-md animate-fade-in max-w-xs">
              <div className="text-[#1BC296] font-medium">Need help? Chat with me!</div>
              <div className="absolute -bottom-2 right-4 w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-black"></div>
            </div>
          )}
          <button
            className="flex items-center gap-2 bg-[#19B088] text-white px-4 py-3 rounded-full shadow-lg cursor-pointer hover:bg-green-600 transition-all"
            onClick={handleWhatsAppClick}
          >
            <FaWhatsapp className="w-5 h-5" />
            <span className="font-medium">Chat on WhatsApp</span>
          </button>
        </div>
      )}
    </div>
  );
}