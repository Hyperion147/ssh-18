# Roshni Creations - Design Tokens Reference

## Tailwind CSS Variables

All brand colors and design tokens are now available as Tailwind utilities.

### Color Classes

#### Primary Colors
```tsx
// Backgrounds
bg-primary          // Maroon (#5C2E2E)
bg-primary-maroon   // Maroon (#5C2E2E)
bg-primary-burgundy // Burgundy (#6B3838)
bg-primary-dark     // Dark Brown (#4A2424)

// Text
text-primary
text-primary-maroon
text-primary-burgundy
text-primary-dark

// Borders
border-primary
border-primary-maroon
border-primary-burgundy
border-primary-dark
```

#### Secondary Colors
```tsx
// Backgrounds
bg-secondary          // Rose Gold (#C9A393)
bg-secondary-rose     // Rose Gold (#C9A393)
bg-secondary-peach    // Peach (#D4B5A5)
bg-secondary-tan      // Tan (#B89080)

// Text
text-secondary
text-secondary-rose
text-secondary-peach
text-secondary-tan
```

#### Neutral Colors
```tsx
// Backgrounds
bg-neutral           // Cream (#F5F1ED)
bg-neutral-cream     // Cream (#F5F1ED)
bg-neutral-light     // Light Cream (#FAF8F6)
bg-neutral-gray      // Warm Gray (#E8E4E0)
bg-neutral-dark      // Dark Gray (#4A4A4A)

// Text
text-neutral
text-neutral-cream
text-neutral-light
text-neutral-gray
text-neutral-dark
```

#### Accent Colors
```tsx
// Backgrounds
bg-accent            // Gold (#C9A393)
bg-accent-gold       // Gold (#C9A393)
bg-accent-light      // Light Gold (#E5D4C8)

// Text
text-accent
text-accent-gold
text-accent-light
```

### Typography

#### Font Families
```tsx
font-sans      // Clean sans-serif (Manrope)
font-serif     // Elegant serif (Playfair Display)
font-display   // Display font (Playfair Display)
```

#### Usage Examples
```tsx
<h1 className="font-serif text-primary-maroon">Heading</h1>
<p className="font-sans text-neutral-dark">Body text</p>
```

### Spacing
```tsx
// Padding & Margin
p-xs    // 0.5rem (8px)
p-sm    // 1rem (16px)
p-md    // 1.5rem (24px)
p-lg    // 2rem (32px)
p-xl    // 3rem (48px)
p-2xl   // 4rem (64px)

// Same for margin (m-xs, m-sm, etc.)
```

### Border Radius
```tsx
rounded-sm    // 0.25rem (4px)
rounded-md    // 0.5rem (8px)
rounded-lg    // 1rem (16px)
rounded-xl    // 1.5rem (24px)
rounded-full  // 9999px (circular)
```

### Shadows
```tsx
shadow-sm   // Subtle shadow
shadow-md   // Medium shadow
shadow-lg   // Large shadow
shadow-xl   // Extra large shadow
```

### Animations
```tsx
animate-float-slow   // Floating animation (7s)
```

## Component Examples

### Primary Button
```tsx
<button className="bg-primary-maroon text-neutral-light px-8 py-3 rounded-lg hover:bg-primary-burgundy transition-all duration-300 hover:scale-105 shadow-md">
  Click Me
</button>
```

### Secondary Button
```tsx
<button className="border-2 border-secondary-rose text-primary-maroon px-8 py-3 rounded-lg hover:bg-secondary-rose hover:text-neutral-light transition-all duration-300">
  Learn More
</button>
```

### Card
```tsx
<div className="bg-neutral-light rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-neutral-gray p-6">
  <h3 className="font-serif text-xl text-primary-maroon mb-2">Card Title</h3>
  <p className="text-primary-burgundy">Card content</p>
</div>
```

### Section
```tsx
<section className="py-16 px-4 bg-neutral-cream">
  <div className="max-w-7xl mx-auto">
    <h2 className="text-4xl font-serif text-primary-maroon text-center mb-12">
      Section Title
    </h2>
    {/* Content */}
  </div>
</section>
```

### Product Card
```tsx
<div className="bg-neutral-light rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-neutral-gray group hover:-translate-y-1">
  <div className="relative overflow-hidden aspect-[3/4]">
    <img 
      src={image} 
      alt={name}
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
    />
  </div>
  <div className="p-6">
    <h3 className="font-serif text-xl text-primary-maroon mb-2">{name}</h3>
    <p className="text-primary-burgundy text-sm mb-4">{description}</p>
    <span className="text-2xl font-bold text-primary-maroon">₹{price}</span>
  </div>
</div>
```

## CSS Variables (Direct Access)

If you need to use CSS variables directly:

```css
/* Colors */
var(--primary-maroon)
var(--primary-burgundy)
var(--primary-dark-brown)
var(--secondary-rose)
var(--secondary-peach)
var(--secondary-tan)
var(--neutral-cream)
var(--neutral-light-cream)
var(--neutral-warm-gray)
var(--neutral-dark-gray)
var(--accent-gold)
var(--accent-light-gold)

/* Spacing */
var(--spacing-xs)
var(--spacing-sm)
var(--spacing-md)
var(--spacing-lg)
var(--spacing-xl)
var(--spacing-2xl)

/* Border Radius */
var(--radius-sm)
var(--radius-md)
var(--radius-lg)
var(--radius-xl)
var(--radius-full)

/* Shadows */
var(--shadow-sm)
var(--shadow-md)
var(--shadow-lg)
var(--shadow-xl)
```

## Utility Classes

### Glass Panel Effect
```tsx
<div className="glass-panel">
  {/* Content with glassmorphism effect */}
</div>
```

### Shine Border Effect
```tsx
<div className="shine-border rounded-xl">
  {/* Content with gradient border */}
</div>
```

### Display Font
```tsx
<h1 className="display-font">Elegant Heading</h1>
```

### Float Animation
```tsx
<div className="float-slow">
  {/* Floating element */}
</div>
```

## Best Practices

1. **Always use semantic color names** instead of hex codes
2. **Use Tailwind utilities** for consistency
3. **Maintain hover states** with `transition-all duration-300`
4. **Add scale effects** on interactive elements: `hover:scale-105`
5. **Use proper spacing** from the spacing scale
6. **Apply shadows** for depth and hierarchy
7. **Use font-serif** for headings, `font-sans` for body text
8. **Ensure accessibility** with proper contrast ratios

## Quick Reference

| Element | Classes |
|---------|---------|
| Primary Button | `bg-primary-maroon text-neutral-light px-8 py-3 rounded-lg hover:bg-primary-burgundy transition-all duration-300 hover:scale-105 shadow-md` |
| Card | `bg-neutral-light rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-neutral-gray` |
| Heading | `font-serif text-4xl text-primary-maroon` |
| Body Text | `font-sans text-primary-burgundy` |
| Section | `py-16 px-4 bg-neutral-cream` |
| Container | `max-w-7xl mx-auto` |
