# CapnoGO - Better Physiology Ltd.

Professional Next.js website for CapnoGO, the ultimate breathing habit learning device powered by real-time CO₂ biofeedback.

## Overview

This comprehensive Next.js 16 application showcases CapnoGO's complete product ecosystem, including:

- **4 System Tiers**: Basic ($995), E-Sports ($995), Advanced ($1,745), Professional ($2,495), and Group ($1,745 each)
- **12 Specialized Modules**: Each adding $250 of functionality (many included with higher tiers)
- **Complete Information**: Breathing habits science, product components, pricing, comparisons, and FAQs
- **Professional Design**: Purple-branded (rgb(77,0,77)) with clean typography and responsive layout

## Features

### Sections

1. **Hero Section** - Eye-catching landing with product image and trust indicators
2. **Breathing Habits Education** - Comprehensive guide to behavioral hypocapnia and its 13 symptom categories
3. **Product Showcase** - Interactive tabs for CapnoHeadset, CapnoSoftware, and CapnoDatabase
4. **Features Grid** - 6 key benefits highlighting breathing analysis, biofeedback, and professional-grade tools
5. **Modules Section** - All 12 modules with expandable feature lists
6. **Pricing Systems** - 4 complete system options with transparent pricing
7. **System Comparison** - Feature-by-feature table comparing systems
8. **Subscriptions** - Annual support and consultation options
9. **FAQ** - 15 comprehensive frequently asked questions
10. **Footer** - Company info, links, social media, and disclaimer

### Technical Features

- Full-stack Next.js 16 with TypeScript
- Server Components and Client Components optimized
- Responsive design (mobile-first)
- Interactive components (expandable modules, collapsible FAQs)
- Tailwind CSS for styling
- High performance and accessibility

## Design System

### Colors

- **Primary**: rgb(77,0,77) (Purple) - Brand color throughout
- **Neutrals**: White, gray scale for hierarchy
- **Accents**: Purple gradients for emphasis

### Typography

- **Headings**: Bold, hierarchical sizing
- **Body**: Clean, readable sans-serif (Geist)
- **Callouts**: Purple-accented emphasis boxes

## Installation & Development

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

Visit `http://localhost:3000` to view the site.

## Project Structure

```
/app
  /components
    - header.tsx              # Fixed navigation
    - hero.tsx                # Main hero section
    - breathing-habits.tsx    # Education section
    - product-showcase.tsx    # Three-tab product showcase
    - features.tsx            # Feature grid
    - modules.tsx             # All 12 modules (expandable)
    - pricing.tsx             # System pricing
    - system-comparison.tsx   # Feature comparison table
    - subscriptions.tsx       # Support subscriptions
    - faq.tsx                 # Frequently asked questions
    - footer.tsx              # Footer
  - layout.tsx                # Root layout
  - page.tsx                  # Main page
  - globals.css               # Global styles

/public
  - Product images and assets
```

## Key Components

### Breathing Habits Section
Educates users about behavioral hypocapnia with 13 symptom categories including:
- Abdominal, Autonomic-Stress, Cardiovascular
- Cognitive, Emotional, Respiratory
- And more...

### Modules System
12 expandable module cards with pricing ($250 each or bundled):
- Computer Module (included)
- Advanced Features
- Cellphone Module
- Clients Module
- HRV Module
- EMG Module
- Practicums Module
- Management Module
- Groupwork Module
- Trainers Module
- E-Sports Module
- Reports Module (included)

### Pricing Tiers

**Basic** - Personal breathing awareness
- $995 + $60/year subscription

**E-Sports** - Professional gamers
- $995 + $60/year subscription

**Advanced** - Solo practitioners
- $1,745 + $60/year subscription
- Includes 4 additional modules

**Professional** - Organizations
- $2,495 + $60/year subscription
- Includes 7 additional modules
- Includes 1 year free consultation ($150/year)

**Group** - Multi-person monitoring
- $1,745 per instrument (2-6 units)
- Monitor up to 6 people simultaneously

## Deployment

Deploy to Vercel with one click:

```bash
# Using Vercel CLI
vercel deploy
```

Or connect your GitHub repository to Vercel for automatic deployments.

## Customization

### Updating Pricing
Edit pricing in `/components/pricing.tsx`

### Modifying Modules
Update module details in `/components/modules.tsx`

### Adding FAQ Items
Expand the FAQ array in `/components/faq.tsx`

### Changing Colors
Update purple color throughout:
- Global: Modify Tailwind theme
- Specific: Update `text-black` classes

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Core Web Vitals: Optimized
- Image optimization: Next.js Image component
- Code splitting: Automatic route-based
- CSS: Tailwind production purging

## SEO


- Semantic HTML structure
- Meta descriptions in layout
- Open Graph tags ready
- Mobile-friendly viewport
- Sitemap compatible

## License

© 2024 Better Physiology, Ltd. All rights reserved.
Incorporated May 2000, Colorado.

## Disclaimer

CapnoGO is intended for general wellness, educational, and training purposes only. NOT intended for the diagnosis, treatment, or prevention of any disease.

## Support

For inquiries, contact Better Physiology Ltd. See footer for contact options.
