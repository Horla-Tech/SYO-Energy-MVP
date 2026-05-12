# SYO Energy Solutions - Landing Page MVP

A premium, conversion-optimized Next.js landing page for SYO Energy Solutions - delivering reliable solar and backup power systems across Nigeria.

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone https://github.com/Horla-Tech/SYO-Energy-MVP.git
cd SYO-Energy-MVP

# Install dependencies
npm install

# Run development server
npm run dev
```

Visit `http://localhost:3000` to see your landing page in action!

## 📁 Project Structure

```
SYO-Energy-MVP/
├── components/              # Reusable React components
│   ├── Header.tsx          # Fixed navigation header
│   ├── Hero.tsx            # Hero section with main CTA
│   ├── Services.tsx        # Services showcase grid
│   ├── WhyUs.tsx           # Benefits & trust indicators
│   ├── CTA.tsx             # Contact & booking section
│   └── Footer.tsx          # Footer with links
├── pages/                   # Next.js pages
│   ├── _app.tsx            # App wrapper
│   ├── _document.tsx       # HTML document setup
│   └── index.tsx           # Main landing page
├── styles/                  # CSS files
│   └── globals.css         # Global styles & animations
├── public/                  # Static assets (add images here)
├── package.json            # Dependencies
├── tailwind.config.js      # Tailwind CSS configuration
├── next.config.js          # Next.js configuration
└── tsconfig.json           # TypeScript configuration
```

## 🎨 Design Features

- **Premium Color Scheme**: Dark green (#1a472a) + Orange (#ffa500) + Cyan accents
- **Responsive Design**: Mobile-first, works perfectly on all devices
- **Smooth Animations**: Fade-in effects, hover states, smooth scrolling
- **SEO Optimized**: Meta tags, structured data, semantic HTML
- **Fast Performance**: Image optimization, code splitting, Tailwind CSS
- **Conversion Focused**: Multiple CTAs strategically placed

## 📋 Sections

1. **Header** - Fixed navigation with WhatsApp quick access
2. **Hero** - Main value proposition with dual CTAs
3. **Services** - 4 key service offerings
4. **Why Us** - Benefits and trust indicators
5. **CTA** - Booking and contact options
6. **Footer** - Links and additional info

## 🔧 Customization

### Update Contact Information
Edit the contact details in:
- `components/Header.tsx`
- `components/Hero.tsx`
- `components/CTA.tsx`
- `components/Footer.tsx`

WhatsApp number: `+234806426367`
Phone: `+234 806 426 3647`
Email: `yussufsanni19@gmail.com`

### Update Booking Link
Replace the booking calendar link (currently Calendly placeholder) in:
- `components/Hero.tsx` - Line ~80
- `components/CTA.tsx` - Line ~26

Supported platforms:
- Calendly
- Acuity Scheduling
- Stripe Appointments
- Any custom booking system

### Add Images
Place images in `/public` folder and reference them in components using Next.js Image component:

```tsx
import Image from 'next/image';

<Image 
  src="/your-image.jpg" 
  alt="Description" 
  width={800} 
  height={600} 
/>
```

## 🚀 Deployment

### Deploy on Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy on Netlify

1. Push code to GitHub
2. Connect repo to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `.next`

### Deploy on Other Platforms

```bash
# Build production version
npm run build

# Start production server
npm start
```

## 📊 Performance Optimization

- ✅ Image optimization with Next.js Image component
- ✅ Code splitting and lazy loading
- ✅ Tailwind CSS for minimal CSS footprint
- ✅ SEO-friendly meta tags
- ✅ Mobile-first responsive design

## 🔒 SEO & Analytics

Add Google Analytics:

```tsx
// pages/_app.tsx
import { useEffect } from 'react';
import { useRouter } from 'next/router';

export default function App({ Component, pageProps }) {
  const router = useRouter();

  useEffect(() => {
    // Add your GA tracking code here
  }, [router.events]);

  return <Component {...pageProps} />;
}
```

## 🤝 Support

For questions or issues:
- Phone: +234 806 426 3647
- Email: yussufsanni19@gmail.com
- WhatsApp: https://wa.me/234806426367

## 📄 License

All rights reserved © 2026 SYO Energy Solutions

## 🎯 Next Steps

1. ✅ Install dependencies: `npm install`
2. ✅ Run development server: `npm run dev`
3. ✅ Update booking link with your calendar
4. ✅ Add your business images
5. ✅ Deploy to production
6. ✅ Configure analytics
7. ✅ Set up email form submissions
8. ✅ Monitor leads and conversions

Happy building! ⚡
