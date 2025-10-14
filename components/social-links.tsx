'use client';

import { motion } from 'framer-motion';
import { 
  Globe, 
  Mail,
  ExternalLink
} from 'lucide-react';
import { FaInstagram, FaFacebook, FaTiktok, FaYoutube, FaLinkedin } from 'react-icons/fa';
import { SiSubstack, SiX } from 'react-icons/si';
import { SocialLink } from '@/lib/config';

interface SocialLinksProps {
  socialLinks: SocialLink[];
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Globe,
  Instagram: FaInstagram,
  YouTube: FaYoutube,
  Twitter: SiX,
  LinkedIn: FaLinkedin,
  Facebook: FaFacebook,
  Mail,
  ExternalLink,
  Substack: SiSubstack,
  TikTok: FaTiktok,
};

const platformColors: Record<string, string> = {
  Website: 'text-gray-600 hover:text-blue-500',
  Instagram: 'text-gray-600 hover:text-pink-500',
  YouTube: 'text-gray-600 hover:text-red-500',
  Twitter: 'text-gray-600 hover:text-black',
  LinkedIn: 'text-gray-600 hover:text-blue-600',
  Facebook: 'text-gray-600 hover:text-blue-700',
  TikTok: 'text-gray-600 hover:text-black',
  Substack: 'text-gray-600 hover:text-orange-500',
  Email: 'text-gray-600 hover:text-gray-700',
};

export function SocialLinks({ socialLinks }: SocialLinksProps) {
  const handleClick = (url: string, platform: string) => {
    // Track click analytics
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'click', {
        event_category: 'social_link',
        event_label: platform,
        value: 1,
      });
    }
    
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.5 }}
      className="flex flex-wrap justify-center gap-0.5 mb-6"
    >
      {socialLinks.map((link, index) => {
        const IconComponent = iconMap[link.icon] || ExternalLink;
        const colorClass = platformColors[link.platform] || 'text-gray-500 hover:text-gray-600';
        
        return (
          <motion.div
            key={link.platform}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 + index * 0.1, duration: 0.4, type: "spring" }}
          >
            <button
              className={`w-10 h-10 transition-all duration-300 ${colorClass} hover:scale-110 flex items-center justify-center`}
              onClick={() => handleClick(link.url, link.platform)}
              title={link.platform}
            >
              <IconComponent className="w-5 h-5" />
            </button>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
