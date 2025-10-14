'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import QRCode from 'react-qr-code';

interface QRCodeSectionProps {
  url: string;
}

export function QRCodeSection({ url }: QRCodeSectionProps) {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  if (!isDesktop) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, duration: 0.6, type: "spring" }}
      className="fixed right-8 bottom-8 z-10"
    >
      <div className="bg-white p-6 rounded-2xl shadow-2xl border border-gray-100 backdrop-blur-sm">
        {/* Cool QR Code with gradient background */}
        <div className="relative">
          {/* Gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-xl opacity-15"></div>
          
          {/* QR Code with custom styling */}
          <div className="relative bg-white p-4 rounded-2xl overflow-hidden">
            <QRCode
              value={url}
              size={140}
              style={{ 
                height: "auto", 
                maxWidth: "100%", 
                width: "100%",
                filter: "drop-shadow(0 4px 8px rgba(0, 0, 0, 0.15))",
                borderRadius: "12px"
              }}
              fgColor="#FFC8C8"
              bgColor="#ffffff"
            />
          </div>
        </div>
        
        {/* Text with better styling */}
        <div className="mt-4 text-center">
          <p className="text-sm font-medium text-gray-700 mb-1">
            Scan to view on mobile
          </p>
          <div className="flex items-center justify-center gap-1">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <p className="text-xs text-gray-500">
              Mobile optimized
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
