---
inclusion: auto
---

# Roshni Creations Design System & Component Guidelines

## Brand Identity
**Company:** Roshni Creations  
**Industry:** Handcrafted Jewellery  
**Brand Essence:** Elegant, Timeless, Feminine, Graceful, Premium

## Design Philosophy
Create components that reflect the elegance and sophistication of handcrafted jewellery. Every element should feel premium, refined, and feminine while maintaining modern usability.

## Color Palette (from logo)

### Primary Colors
- **Maroon** `#5C2E2E` - Main brand color, use for primary CTAs, headings
- **Burgundy** `#6B3838` - Hover states, secondary elements
- **Dark Brown** `#4A2424` - Text, borders

### Secondary Colors
- **Rose Gold** `#C9A393` - Accents, highlights, decorative elements
- **Peach** `#D4B5A5` - Soft backgrounds, cards
- **Tan** `#B89080` - Borders, dividers

### Neutral Colors
- **Cream** `#F5F1ED` - Main background
- **Light Cream** `#FAF8F6` - Card backgrounds
- **Warm Gray** `#E8E4E0` - Subtle backgrounds

## Typography Rules

### Font Choices
- **Headings:** Elegant serif fonts (Playfair Display, Cormorant, Lora)
- **Body:** Clean sans-serif (Inter, Poppins, Montserrat)
- **Accents:** Script fonts sparingly (Great Vibes, Dancing Script)

### Hierarchy
- H1: 3rem (48px), serif, maroon
- H2: 2.25rem (36px), serif, maroon
- H3: 1.875rem (30px), serif, burgundy
- Body: 1rem (16px), sans-serif, dark brown
- Small: 0.875rem (14px), sans-serif, warm gray

## Component Design Principles

### 1. **Elegance First**
- Use soft, rounded corners (8-16px)
- Generous white space
- Subtle shadows, never harsh
- Smooth transitions (300-400ms)

### 2. **Feminine Aesthetic**
- Floral or botanical motifs when appropriate
- Curved lines over sharp angles
- Soft color transitions
- Delicate borders (1px, rose gold or tan)

### 3. **Premium Feel**
- High-quality images (always use webp format)
- Smooth hover effects with scale (1.02-1.05)
- Subtle animations (fade, slide, scale)
- Generous padding (24-32px for cards)

### 4. **Product Display**
- Images should be prominent (aspect ratio 3:4 or 1:1)
- Show multiple images with smooth transitions
- Display price prominently in maroon
- Show ratings with gold stars
- Include stock status subtly

## Component Patterns

### Buttons
```tsx
// Primary Button
className="bg-[#5C2E2E] text-cream px-6 py-3 rounded-none hover:bg-[#6B3838] transition-all duration-300 hover:scale-105 shadow-md"

// Secondary Button
className="border-2 border-[#C9A393] text-[#5C2E2E] px-6 py-3 rounded-none hover:bg-[#C9A393] hover:text-cream transition-all duration-300"
```

### Cards
```tsx
className="bg-[#FAF8F6] rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-[#E8E4E0]"
```

### Product Cards
- Image at top (full width)
- Padding: 24px
- Product name: serif, 1.25rem, maroon
- Price: bold, 1.5rem, maroon
- Rating: gold stars, right-aligned
- Hover: lift effect (translateY(-4px))

### Navigation
- Sticky header with cream background
- Logo centered or left-aligned
- Links in maroon, hover to burgundy
- Subtle shadow on scroll

### Sections
- Generous vertical padding (64-96px)
- Alternating cream and light cream backgrounds
- Max width: 1280px, centered
- Section headings: centered, serif, maroon

## Animation Guidelines
- **Hover effects:** scale(1.02-1.05), duration 300ms
- **Page transitions:** fade, 400ms
- **Image loading:** blur-up effect
- **Scroll animations:** fade-in-up, stagger children

## Accessibility
- Maintain 4.5:1 contrast ratio minimum
- Use semantic HTML
- Include alt text for all images
- Keyboard navigation support
- Focus states visible (ring-2 ring-[#C9A393])

## Responsive Design
- Mobile-first approach
- Breakpoints: sm(640px), md(768px), lg(1024px), xl(1280px)
- Grid: 1 col mobile, 2 cols tablet, 3-4 cols desktop
- Touch targets: minimum 44x44px

## Image Handling
- Use Next.js Image component
- Lazy load below fold
- Aspect ratios: 3:4 for products, 16:9 for banners
- Always include loading states

## Micro-interactions
- Button press: scale(0.98)
- Card hover: lift + shadow increase
- Image hover: slight zoom (scale 1.1)
- Link hover: underline with rose gold

## Component Checklist
Before creating any component, ensure:
- [ ] Uses theme colors from `app/config/theme.ts`
- [ ] Follows typography hierarchy
- [ ] Includes hover states
- [ ] Responsive on all breakpoints
- [ ] Accessible (ARIA labels, semantic HTML)
- [ ] Smooth transitions (300-400ms)
- [ ] Premium feel (shadows, spacing, borders)
- [ ] Matches brand elegance

## Example Component Structure
```tsx
'use client';

import { theme } from '@/app/config/theme';

export default function ComponentName() {
  return (
    <section className="py-16 px-4 bg-[#F5F1ED]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-serif text-[#5C2E2E] text-center mb-12">
          Section Title
        </h2>
        {/* Component content */}
      </div>
    </section>
  );
}
```

## When Creating Components:
1. Import theme configuration
2. Use semantic HTML
3. Apply brand colors consistently
4. Add smooth transitions
5. Ensure responsive design
6. Include loading/error states
7. Test accessibility
8. Maintain elegant, premium aesthetic

Remember: Every component should feel like a piece of jewellery - carefully crafted, elegant, and timeless.
