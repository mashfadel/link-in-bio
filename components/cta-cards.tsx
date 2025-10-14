'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Video,
  Download,
  Mail,
  BookOpen,
  DollarSign,
  Star
} from 'lucide-react';
import { SiSubstack } from 'react-icons/si';
import { MdWhatsapp } from 'react-icons/md';
import { GoogleCalendarIcon } from '@/components/icons/google-calendar-icon';
import { CTACard } from '@/lib/config';

interface CTACardsProps {
  ctaCards: CTACard[];
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Video,
  Download,
  Mail,
  BookOpen,
  DollarSign,
  Calendar: GoogleCalendarIcon, // Using custom Google Calendar icon
  Substack: SiSubstack,
  WhatsApp: MdWhatsapp, // Using Material Design filled WhatsApp icon
};

export function CTACards({ ctaCards }: CTACardsProps) {
  const handleCardClick = (card: CTACard) => {
    // Track click analytics
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'click', {
        event_category: 'cta_card',
        event_label: card.title,
        value: card.price ? parseFloat(card.price.replace(/[^0-9.]/g, '')) : 0,
      });
    }

    // Safari-compatible link opening with multiple fallbacks
    const openLink = () => {
      try {
        // Method 1: Try window.open first (works on most browsers)
        const newWindow = window.open(card.url, '_blank', 'noopener,noreferrer');
        
        // Check if popup was blocked
        if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
          // Method 2: Create and click a link element
          const link = document.createElement('a');
          link.href = card.url;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.style.position = 'absolute';
          link.style.left = '-9999px';
          link.style.opacity = '0';
          link.style.pointerEvents = 'none';
          
          document.body.appendChild(link);
          link.click();
          
          // Clean up after a short delay
          setTimeout(() => {
            if (document.body.contains(link)) {
              document.body.removeChild(link);
            }
          }, 100);
        }
      } catch (error) {
        // Method 3: Final fallback - navigate in same tab
        console.warn('All link opening methods failed, using fallback:', error);
        window.location.href = card.url;
      }
    };

    // Execute immediately to maintain user gesture context
    openLink();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.5 }}
      className="space-y-3"
    >
      {ctaCards.map((card, index) => {
        const IconComponent = card.icon ? iconMap[card.icon] : null;
        
        return (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 + index * 0.1, duration: 0.4 }}
          >
            <Card 
              className="cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-[1.02]"
              onClick={() => handleCardClick(card)}
            >
              <CardContent className="py-0 px-4 -my-2">
                <div className={`flex gap-4 ${card.description ? 'items-start' : 'items-center'}`}>
                  {/* Icon/Image */}
                  <div className="flex-shrink-0">
                    {card.image ? (
                      <div className={`rounded-lg overflow-hidden ${card.description ? 'w-20 h-20' : 'w-12 h-12'}`}>
                        <img 
                          src={card.image} 
                          alt={card.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : card.emoji ? (
                      <div className={`rounded-lg bg-gray-100 flex items-center justify-center ${card.description ? 'w-20 h-20 text-5xl' : 'w-12 h-12 text-2xl'}`}>
                        {card.emoji}
                      </div>
                    ) : IconComponent ? (
                      <div className={`rounded-lg bg-gray-100 flex items-center justify-center ${card.description ? 'w-20 h-20' : 'w-12 h-12'}`}>
                        <IconComponent className={`${card.iconColor || 'text-gray-600'} ${card.description ? 'w-12 h-12' : 'w-6 h-6'}`} />
                      </div>
                    ) : (
                      <div className={`rounded-lg bg-gray-100 flex items-center justify-center ${card.description ? 'w-20 h-20 text-5xl' : 'w-12 h-12 text-2xl'}`}>
                        🔗
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold leading-tight text-base">{card.title}</h3>
                    
                    {card.description && (
                      <p className="text-gray-600 text-sm leading-relaxed mt-2">
                        {card.description}
                      </p>
                    )}
                    
                    {(card.price || card.rating) && (
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {card.price && (
                            <span className="text-lg font-semibold text-green-600">{card.price}</span>
                          )}
                          {card.originalPrice && (
                            <span className="text-sm text-gray-500 line-through">{card.originalPrice}</span>
                          )}
                        </div>
                        
                        {card.rating && (
                          <div className="flex items-center gap-1 bg-yellow-400 px-2 py-1 rounded-full">
                            <Star className="w-3 h-3 text-black fill-current" />
                            <span className="text-xs font-medium text-black">{card.rating}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
