# Power Platform Consulting Website

Modern, glassmorphism-styled website for a Power Platform consulting firm built with Next.js 14, Tailwind CSS, and Framer Motion.

## 🚀 Quick Start

```bash
cd website
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the site.

## 📁 Project Structure

```
website/
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── page.tsx      # Homepage
│   │   ├── services/     # Services page
│   │   ├── team/         # Team page
│   │   └── contact/      # Contact page with form
│   ├── components/
│   │   ├── layout/       # Header, Footer
│   │   ├── sections/     # Reusable sections (Hero, Stats, etc.)
│   │   └── icons/        # Microsoft product icons
│   └── lib/
│       ├── data.ts       # Site content (EDIT THIS!)
│       └── utils.ts      # Utility functions
└── public/               # Static assets
```

## ✏️ Customize Content

### 1. Edit Site Data
Open `src/lib/data.ts` and modify:
- Company name & description
- Services offered
- Team members
- Client logos
- Statistics
- Contact information

### 2. Update Styles
- Colors defined in `src/app/globals.css` (CSS variables)
- Tailwind config for additional customization
- Glassmorphism effects in CSS classes

### 3. Add Assets
Place in `public/` folder:
- Company logo: `/logo.svg`
- Team photos: `/team/[name].jpg`
- Client logos: `/clients/[company].svg`
- Favicon & icons

## 🎨 Design System

### Colors
- **Primary**: `hsl(220, 90%, 56%)` - Blue
- **Secondary**: `hsl(280, 70%, 50%)` - Purple
- **Background**: `hsl(0, 0%, 98%)` - Off-white

### Typography
- **Body**: Plus Jakarta Sans
- **Display**: Cabinet Grotesk (fallback: Plus Jakarta Sans)

### Microsoft Product Colors
- Power Apps: `#742774`
- Power Automate: `#0066FF`
- Power BI: `#F2C811`
- SharePoint: `#038387`
- Dataverse: `#00A551`
- Copilot: `#6264A7`

## 📄 Pages

1. **Homepage** (`/`)
   - Hero with floating icons
   - Animated statistics
   - Services preview
   - Client testimonials
   - CTA section

2. **Services** (`/services`)
   - Detailed service descriptions
   - Use cases & outcomes
   - Ecosystem benefits

3. **Team** (`/team`)
   - Team member profiles
   - Skills & certifications
   - LinkedIn links

4. **Contact** (`/contact`)
   - Multi-field form with validation
   - Service selection
   - Budget & timeline options
   - GDPR consent

## 🔧 Features

✅ Fully responsive mobile design
✅ Glassmorphism UI with animations
✅ Framer Motion scroll reveals
✅ SEO optimized with metadata
✅ Accessible (WCAG AA)
✅ TypeScript throughout
✅ Fast performance
✅ Microsoft Product icons

## 📝 TODO Before Launch

- [ ] Add real company logo
- [ ] Add team photos
- [ ] Add client logos
- [ ] Update site config
- [ ] Configure contact form backend
- [ ] Add Google Analytics
- [ ] Create favicon set
- [ ] Add OG image
- [ ] Review Privacy Policy & Terms

## 🌐 Deployment (Vercel)

```bash
npm install -g vercel
cd website
vercel
```

Or push to GitHub and import to Vercel for auto-deployment.

---

**Built with** ❤️ **using Microsoft Power Platform expertise**
