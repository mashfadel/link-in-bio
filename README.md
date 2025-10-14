# LinkInBio - Modern Link-in-Bio Page

A beautiful, modern, and fully customizable link-in-bio page built with Next.js, featuring mobile-first design, modular components, automatic status updates, and PWA capabilities.

## ✨ Features

- **Mobile-First Design**: Optimized for mobile devices with responsive desktop layout
- **Modular Components**: Easily customizable and reorderable profile sections
- **Clickable CTA Cards**: Simple, intuitive card-based interactions
- **Automatic Status Updates**: Dynamic status changes based on timezone and schedule
- **Social Media Integration**: Support for all major platforms with brand-colored icons
- **PWA Support**: Installable as a mobile app
- **SEO Optimized**: Complete meta tags, Open Graph, and Twitter Cards
- **Analytics Ready**: Google Analytics integration
- **Modern UI**: Built with shadcn/ui components and Tailwind CSS
- **Smooth Animations**: Framer Motion powered micro-interactions
- **Editable Profile Label**: Customizable "How can I help?" text via config

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd linkinbio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Customization Guide

### 1. Basic Profile Information

Edit `lib/config.ts` to update your basic information:

```typescript
export const profileData: ProfileData = {
  name: "Your Name",                    // Your display name
  bio: "Your bio text",                 // Optional bio text
  profileImage: "/profile-avatar.jpg",  // Path to your profile image
  siteName: "How can I help?",          // Site name for sharing and branding
  profileLabel: "How can I help?",      // Customizable profile label text
  // ... rest of configuration
}
```

**Profile Components:**
The profile section is now modular and consists of separate components that you can easily reorder in `app/page.tsx`:
- **ProfilePicture**: Avatar with status indicator
- **ProfileName**: Name display component  
- **ProfileLabel**: Customizable label with heart icon
- **ProfileBio**: Bio text component

**Reordering Components:**
You can easily reorder these components in `app/page.tsx` by changing their order in the JSX:

```typescript
<div className="flex flex-col items-center pt-20 pb-4 px-4">
  <ProfilePicture profileData={profileData} currentStatus={currentStatus} />
  <ProfileName name={profileData.name} />
  <ProfileLabel labelText={profileData.profileLabel || 'How can I help?'} />
  <ProfileBio bio={profileData.bio || ''} />
  <SocialLinks socialLinks={profileData.socialLinks} />
</div>
```

**Profile Images:**
- Place your profile images in the `public/` folder
- Recommended sizes: 400x400px for avatar, 1200x630px for full image
- Supported formats: JPG, PNG, WebP

### 2. Social Media Links

Update the `socialLinks` array in `lib/config.ts`:

```typescript
socialLinks: [
  {
    platform: "Instagram",                    // Display name
    url: "https://instagram.com/yourusername", // Your actual URL
    icon: "Instagram"                         // Icon name (see supported icons below)
  },
  // Add more social links...
]
```

**Supported Social Icons:**
- `Globe` - Website
- `Instagram` - Instagram
- `YouTube` - YouTube  
- `Twitter` - X (formerly Twitter)
- `LinkedIn` - LinkedIn
- `Facebook` - Facebook
- `TikTok` - TikTok
- `Substack` - Substack
- `Mail` - Email

Add anything else you think might be missing.

### 3. Call-to-Action Cards

Configure your CTA cards in the `ctaCards` array:

```typescript
ctaCards: [
  {
    id: "unique-id",                    // Unique identifier
    title: "Card Title",                // Card title
    description: "Optional description", // Optional description
    emoji: "🔗",                        // Optional emoji icon
    icon: "Calendar",                   // Optional icon (see supported icons)
    iconColor: "text-blue-600",         // Optional custom icon color
    image: "/book-cover.jpg",           // Optional image (replaces icon/emoji)
    url: "https://your-link.com",       // Destination URL
    price: "$99",                       // Optional current price
    originalPrice: "$149",              // Optional original price (shows strikethrough)
    rating: 4.7,                        // Optional rating (shows with star icon)
    ctaText: "Buy Now"                  // Button text
  }
]
```

**Card Behavior:**
- **All cards are clickable**: Simple, intuitive card-based interactions
- **No buttons needed**: Clean, minimal design with hover effects
- **Mobile optimized**: Touch-friendly with proper spacing

**Supported Card Icons:**
- `Video` - Video content
- `Download` - Downloads
- `Mail` - Email
- `BookOpen` - Books/courses
- `DollarSign` - Money/pricing
- `Calendar` - Google Calendar (custom icon)
- `Substack` - Substack (branded icon)
- `WhatsApp` - WhatsApp (branded icon)

Add more as needed.

**Pricing Display:**
- Use `price` for current price (shown in green)
- Use `originalPrice` for promotional pricing (shown strikethrough)
- Both are optional

**Rating System:**
- Use `rating` to display a star rating (e.g., 4.7)
- Shows in a yellow pill-shaped label with black star icon
- Positioned on the right side, aligned with pricing

**Image Support:**
- Use `image` to display custom images instead of icons/emojis
- Images are automatically sized and cropped to fit
- Perfect for book covers, product images, or custom graphics
- Images take priority over emoji and icon options

**Custom Icon Colors:**
- Use `iconColor` to customize icon colors (e.g., "text-blue-600", "text-green-500")
- Supports any Tailwind CSS color class
- Defaults to gray if not specified
- Works with all supported icons

**Smart Layout:**
- Cards with descriptions get larger icons/images (80px) and top-aligned content
- Cards without descriptions get smaller icons (48px) and center-aligned content
- Automatic fallback to 🔗 emoji if no image, emoji, or icon is specified

### 4. Status and Availability

Configure automatic status updates:

```typescript
statusSchedule: [
  { 
    startHour: 9, 
    endHour: 17, 
    status: "online", 
    message: "Available for consultations" 
  },
  { 
    startHour: 17, 
    endHour: 24, 
    status: "away", 
    message: "Responding to messages" 
  },
  { 
    startHour: 24, 
    endHour: 9, 
    status: "offline", 
    message: "Sleeping - will respond tomorrow" 
  }
]
```

**Status Types:**
- `online` - Green dot
- `away` - Yellow dot  
- `offline` - Gray dot

**Time Format:** 24-hour format (0-23)
**Timezone:** Automatically detected from user's browser

### 5. SEO and Metadata

Update `app/layout.tsx` for SEO:

```typescript
export const metadata: Metadata = {
  title: "Your Name - LinkInBio",
  description: "Your description for search engines",
  keywords: ["your", "keywords", "here"],
  authors: [{ name: "Your Name" }],
  creator: "Your Name",
  publisher: "Your Name",
  metadataBase: new URL('https://yourdomain.com'),
  // ... rest of metadata
}
```

**Important URLs to Update:**
- `metadataBase` - Your domain
- `openGraph.url` - Your domain
- `twitter.creator` - Your Twitter handle

### 6. Images and Assets

**Required Images:**
1. **Profile Avatar** (`public/profile-avatar.jpg`)
   - Size: 400x400px
   - Format: JPG/PNG
   - Used for: Circular profile image

2. **Open Graph Image** (`public/og-image.jpg`)
   - Size: 1200x630px
   - Format: JPG/PNG
   - Used for: Social media sharing previews

3. **Favicon** (`public/favicon.ico`)
   - Size: 32x32px
   - Format: ICO
   - Used for: Browser tab icon

**Optional Images:**
- `public/profile-full.jpg` - Full profile image (if using bleed layout, deleted for now but can be developed for a different layout)

### 7. Google Analytics Setup

This template includes comprehensive Google Analytics 4 (GA4) tracking for page views and user interactions.

#### Step 1: Create Google Analytics Property

1. Go to [Google Analytics](https://analytics.google.com/)
2. Click "Start measuring" or "Create Property"
3. Choose "Web" as your platform
4. Enter your website details:
   - Property name: "Your Name - LinkInBio"
   - Website URL: `https://yourdomain.com`
   - Industry category: "Personal" or "Education"
5. Create the property
6. **Copy your Measurement ID** (starts with `G-XXXXXXXXXX`)

#### Step 2: Configure Environment Variable

Create a `.env.local` file in your project root:

```bash
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

Replace `G-XXXXXXXXXX` with your actual Google Analytics measurement ID.

#### Step 3: Deploy and Test

1. **Deploy to production** - Analytics only works in production or with the environment variable set
2. **Test tracking** - Visit your site and check Google Analytics Real-Time reports
3. **Verify events** - Click buttons/links and check for event data

#### What Gets Tracked

**Automatic Tracking:**
- ✅ **Page views** - Every page visit
- ✅ **User sessions** - Session duration and bounce rate
- ✅ **Traffic sources** - Where visitors come from

**Custom Event Tracking:**
- ✅ **CTA Card Clicks** - Tracked with card titles as labels
  - Event Category: `cta_card`
  - Event Label: Card title (e.g., "Book a coaching conversation")
- ✅ **Social Link Clicks** - Tracked with platform names
  - Event Category: `social_link` 
  - Event Label: Platform name (e.g., "Instagram", "YouTube")
- ✅ **Share Button Clicks** - Tracked with platform names
  - Event Category: `share`
  - Event Label: Platform name (e.g., "twitter", "facebook", "native")

#### Viewing Your Data

In Google Analytics 4, you'll find your data under:
- **Reports** → **Realtime** - See live visitors
- **Reports** → **Engagement** → **Events** - See all tracked events
- **Reports** → **Acquisition** → **Traffic acquisition** - See traffic sources

#### Troubleshooting Analytics

**Analytics not working?**
1. **Check environment variable** - Ensure `NEXT_PUBLIC_GA_ID` is set correctly
2. **Deploy to production** - Analytics may not work in development
3. **Check ad blockers** - Some browser extensions block analytics
4. **Wait 24-48 hours** - Some data may take time to appear in GA4

**Testing locally:**
- Analytics works in development with the environment variable set
- Use browser dev tools → Network tab to see GA requests
- Check for `collect?v=2&tid=G-XXXXXXXXXX` requests

### 8. Custom Domain

Update these files for your custom domain:

1. **`app/layout.tsx`** - Update `metadataBase` and URLs
2. **`lib/config.ts`** - Update any hardcoded URLs
3. **`public/manifest.json`** - Update `start_url`

## 🎨 Styling and Theming

The app uses Tailwind CSS for styling. Key customization points:

### Colors
- Primary: Blue gradient (`from-blue-500 to-purple-600`)
- Status colors: Green (online), Yellow (away), Gray (offline)
- Social icons: Brand colors on hover

### Layout
- Mobile-first responsive design
- Desktop: Card layout with QR code sidebar
- Mobile: Full-screen optimized layout
- Modular profile components for easy customization

### Animations
- Framer Motion powered
- Smooth transitions and micro-interactions
- Hover effects on cards and social links

## 📱 PWA Features

The app is configured as a Progressive Web App:

- **Installable**: Users can install it on their devices
- **Offline Support**: Basic offline functionality
- **App-like Experience**: Full-screen mode on mobile

**PWA Configuration** (`public/manifest.json`):
```json
{
  "name": "Your Name - LinkInBio",
  "short_name": "LinkInBio",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#000000"
}
```

## 🆕 Recent Improvements

### Enhanced CTA Cards (Latest)
- **Image Support**: Display custom images (book covers, product photos) instead of icons
- **Rating System**: Show star ratings in yellow pill-shaped labels
- **Custom Icon Colors**: Flexible color system for all icons using Tailwind classes
- **Smart Layout**: Automatic sizing and alignment based on content (descriptions vs simple cards)
- **Improved Fallback**: Better default handling with 🔗 emoji for books
- **Flexible Architecture**: Removed hardcoded limitations, now supports unlimited customization

### Modular Architecture
- **Separated profile components** for better maintainability
- **Easy reordering** of profile elements
- **Customizable profile label** via config
- **Cleaner code structure** with single-responsibility components

### Optimized User Experience
- **Simplified card interactions** - all cards are clickable
- **Removed complex slide buttons** for better mobile compatibility
- **Improved card spacing** for cleaner visual hierarchy
- **Enhanced hover effects** for better user feedback

### Performance & Compatibility
- **Better mobile Safari support** with simplified interactions
- **Reduced bundle size** by removing unused components
- **Improved accessibility** with cleaner HTML structure
- **Enhanced SEO** with better component organization

## 🚀 Deployment

### Recommended: Deploy on Replit

[Replit](https://replit.com/products/deployments) offers the easiest deployment experience:

1. **Import your repository** to Replit
2. **Configure environment variables** (if using Google Analytics)
3. **Deploy** with one click
4. **Custom domain** support available

**Replit Deployment Guide:**
- [Replit Deployments Documentation](https://replit.com/products/deployments)
- [Custom Domain Setup](https://docs.replit.com/hosting/custom-domains)

### Alternative Deployment Options

**Netlify:**
```bash
npm run build
# Upload dist folder to Netlify
```

**Traditional Hosting:**
```bash
npm run build
npm run start
```

## 🔧 Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Project Structure

```
linkinbio/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Main page component
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── profile-picture.tsx # Profile avatar with status
│   ├── profile-name.tsx   # Name display component
│   ├── profile-label.tsx  # Customizable label component
│   ├── profile-bio.tsx    # Bio text component
│   ├── social-links.tsx   # Social media links
│   ├── cta-cards.tsx      # Call-to-action cards
│   ├── qr-code-section.tsx # QR code for desktop
│   └── header-share-button.tsx # Share functionality
├── hooks/                 # Custom React hooks
│   └── use-profile-status.ts # Status management hook
├── lib/
│   └── config.ts          # Main configuration file
├── public/               # Static assets
│   ├── profile-avatar.jpg
│   ├── og-image.jpg
│   └── manifest.json     # PWA manifest
└── next.config.js        # Next.js configuration
```

### Key Components

1. **`lib/config.ts`** - Central configuration file
2. **`app/layout.tsx`** - SEO metadata and global setup
3. **`app/page.tsx`** - Main page with modular profile components
4. **`components/profile-*.tsx`** - Modular profile components (picture, name, label, bio)
5. **`components/social-links.tsx`** - Social media icons
6. **`components/cta-cards.tsx`** - Call-to-action cards
7. **`hooks/use-profile-status.ts`** - Status management hook
8. **`components/header-share-button.tsx`** - Share functionality

## 🐛 Troubleshooting

### Common Issues

1. **Build Errors**
   - Run `npm run build` to check for TypeScript errors
   - Ensure all required images are in `public/` folder

2. **Images Not Loading**
   - Check file paths in `lib/config.ts`
   - Ensure images are in `public/` folder
   - Verify file extensions match exactly

3. **Social Icons Not Showing**
   - Check icon names in `socialLinks` array
   - Ensure platform names match supported icons

4. **Status Not Updating**
   - Verify `statusSchedule` format
   - Check timezone detection (automatic)

5. **Analytics Not Working**
   - Verify `NEXT_PUBLIC_GA_ID` in `.env.local`
   - Check Google Analytics setup
   - Ensure you're testing in production or with environment variable set
   - Check browser dev tools → Network tab for GA requests
   - Disable ad blockers for testing

### Getting Help

If you encounter issues:

1. **Check the console** for error messages
2. **Verify configuration** in `lib/config.ts`
3. **Test locally** with `npm run dev`
4. **Check file paths** and image locations

## 📄 License

This project is open source. Please check with the creator for licensing terms.

## 👨‍💻 Creator

**Mohamed Fadel**
- Email: [mashfadel@gmail.com](mailto:mashfadel@gmail.com)
- Website: [mashfadel.com](https://mashfadel.com)

For questions, support, or custom development, feel free to reach out!

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide React](https://lucide.dev/) and [React Icons](https://react-icons.github.io/react-icons/)
- Animations powered by [Framer Motion](https://www.framer.com/motion/)
- Styling with [Tailwind CSS](https://tailwindcss.com/)

---

**Happy building! 🚀**

For deployment support, check out [Replit Deployments](https://replit.com/products/deployments) - the easiest way to get your link-in-bio page live.