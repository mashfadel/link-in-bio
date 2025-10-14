export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface CTACard {
  id: string;
  title: string;
  description?: string;
  emoji?: string;
  icon?: string;
  iconColor?: string; // Optional custom color for icons (e.g., "text-blue-600", "text-green-500")
  image?: string; // New field for image path
  url: string;
  price?: string;
  originalPrice?: string;
  rating?: number; // New field for rating (e.g., 4.7)
  ctaText: string;
}

export interface StatusSchedule {
  startHour: number; // 0-23
  endHour: number; // 0-23
  status: 'online' | 'offline' | 'away';
  message?: string;
}

export interface ProfileData {
  name: string;
  bio?: string;
  profileImage: string;
  profileImageFull?: string;
  profileLayout: 'avatar' | 'bleed'; // New option to control layout–No longer active.
  siteName?: string; // Site name for sharing and branding
  profileLabel?: string; // Customizable profile label text
  socialLinks: SocialLink[];
  ctaCards: CTACard[];
  status: 'online' | 'offline' | 'away';
  statusMessage?: string;
  statusSchedule?: StatusSchedule[]; // New option for automatic status changes
  timezone?: string; // New option for timezone
}

export const profileData: ProfileData = {
  name: "Mohamed Fadel",
  bio: "Text me +971 56 969 3048",
  profileImage: "/profile-avatar.jpg",
  profileImageFull: "/profile-full.jpg",
  profileLayout: "avatar", // Set to "avatar" for circular avatar, "bleed" for full bleed
  siteName: "How can I help?", // Site name for sharing and branding
  profileLabel: "How can I help?", // Customizable profile label text
  status: "away",
  statusMessage: "Available for consultations",
  // timezone: "Africa/Cairo", // Automatically detected from user's browser
  statusSchedule: [
    { startHour: 8, endHour: 20, status: "online", message: "Available for consultations" },
    { startHour: 20, endHour: 24, status: "away", message: "Responding to messages" },
    { startHour: 24, endHour: 8, status: "offline", message: "Sleeping - will respond tomorrow" }
  ],
  socialLinks: [
    {
      platform: "Website",
      url: "https://mohamedfadel.com",
      icon: "Globe"
    },
    {
      platform: "Instagram",
      url: "https://instagram.com/mashfadel",
      icon: "Instagram"
    },
    {
      platform: "YouTube",
      url: "https://youtube.com/@mashfadel",
      icon: "YouTube"
    },
    {
      platform: "Twitter",
      url: "https://x.com/mashfadel",
      icon: "Twitter"
    },
    {
      platform: "LinkedIn",
      url: "https://linkedin.com/in/mashfadel",
      icon: "LinkedIn"
    },
    {
      platform: "TikTok",
      url: "https://tiktok.com/@mashfadel",
      icon: "TikTok"
    },
    {
      platform: "Substack",
      url: "https://mashfadel.substack.com",
      icon: "Substack"
    },
    {
      platform: "Email",
      url: "mailto:mashfadel@email.com",
      icon: "Mail"
    }
  ],
  ctaCards: [
    {
      id: "coaching",
      title: "Book a coaching conversation",
      // description: "Get personalized advice for your business. We'll discuss your goals, challenges, and create a custom action plan.",
      icon: "Calendar",
      iconColor: "text-blue-600",
      url: "https://cal.com/mashfadel/dream",
      // price: "$120",
      // originalPrice: "$150",
      ctaText: "Book Session"
    },
    {
      id: "newsletter",
      title: "Subscribe to my newsletter",
      // description: "Get a weekly newsletter with my latest insights and updates.",
      icon: "Substack",
      iconColor: "text-orange-500",
      url: "https://mashfadel.substack.com",
      ctaText: "Slide to subscribe"
    },
    {
      id: "whatsapp",
      title: "Leadership question? Text me!",
      icon: "WhatsApp",
      iconColor: "text-green-500",
      url: "https://wa.me/971569693048?text=Hello!%20I%20need%20help.",
      ctaText: "Send Text"
    },
    {
      id: "book",
      title: "Get my Book: Grayscale Memoir",
      description: "A story of transformation from introvert to leading 40,000 young people globally.",
      image: "/grayscale.jpg",
      url: "https://www.amazon.com/Grayscale-Memoir-Introverted-Mohamed-Fadel/dp/B08CPCBSSV", // Replace with actual Amazon link
      price: "$7.99",
      originalPrice: "$14.99",
      rating: 4.7,
      ctaText: "Buy on Amazon"
    },
    // {
    //   id: "ebook",
    //   title: "Free E-book: Getting Started",
    //   description: "Download my comprehensive guide to building your online presence. Perfect for beginners.",
    //   emoji: "📖",
    //   url: "https://yourwebsite.com/ebook",
    //   ctaText: "Download Free"
    // },
    // {
    //   id: "course-1",
    //   title: "Complete Digital Marketing Course",
    //   description: "Learn everything you need to know about digital marketing, from SEO to social media advertising. Includes 50+ video lessons, templates, and 1-on-1 support.",
    //   emoji: "🔗",
    //   url: "https://yourcourse.com",
    //   price: "$197",
    //   originalPrice: "$297",
    //   ctaText: "Enroll Now"
    // },
  ]
};
