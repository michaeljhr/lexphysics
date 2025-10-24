# LexPhysics Design Guidelines

## Design Approach

**Strategy**: Apple HIG-inspired minimalism with educational platform trust patterns (Khan Academy's approachability + Coursera's professionalism)

**Core Principles**: 
- Restraint and breathing room over decoration
- Typography-driven hierarchy
- Amber accents as energy points, not dominant theme
- Trust through clarity and polish

---

## Typography System

**Font Stack**: 
- Primary: Inter (via Google Fonts) - body text, UI elements
- Display: Plus Jakarta Sans - headings, emphasis

**Hierarchy**:
- H1: 4rem (64px) / font-weight: 700 / letter-spacing: -0.02em
- H2: 3rem (48px) / font-weight: 700 / letter-spacing: -0.01em
- H3: 2rem (32px) / font-weight: 600
- H4: 1.5rem (24px) / font-weight: 600
- Body Large: 1.125rem (18px) / line-height: 1.7
- Body: 1rem (16px) / line-height: 1.6
- Small: 0.875rem (14px) / line-height: 1.5

---

## Layout System

**Spacing Scale**: Tailwind units 4, 6, 8, 12, 16, 20, 24, 32
- Component internal padding: 6, 8
- Section vertical spacing: py-20 (desktop), py-12 (mobile)
- Container max-width: max-w-7xl
- Content max-width: max-w-4xl (text-heavy sections)

**Grid Strategy**:
- Session types: 4-column grid (lg:grid-cols-4 md:grid-cols-2)
- Testimonials: 3-column (lg:grid-cols-3)
- Mobile: Always single column stacking

---

## Component Library

### Navigation
Top-aligned, transparent over hero with frosted glass effect
- Logo left, navigation center, CTA button right
- Links: font-weight 500, 16px, hover underline offset
- Sticky on scroll with subtle shadow

### Hero Section
Full-width with background image (80vh)
- Image: Students engaged in learning, bright natural light, collaborative atmosphere
- Content overlay: Left-aligned, max-w-2xl
- H1 + subtitle (Body Large) + dual CTA buttons
- Subtle gradient overlay (bottom to top, dark to transparent) for text legibility
- Primary CTA: Amber background with blur backdrop
- Secondary CTA: White/transparent with border, blur backdrop

### Session Types Cards
Grid layout with hover elevation
- Card: White background, rounded corners (lg), shadow-sm
- Icon area: Amber circular background (96px diameter), white physics symbols
- Title (H4), description (Body), capacity indicator
- Subtle border on hover, scale transform (1.02)

### Trust Section (Social Proof)
Two-column split layout
- Left: Large pull quote with decorative amber quotation marks
- Right: Grid of mini testimonials (name, grade level, brief quote)
- Profile images: 48px circular thumbnails

### How It Works
Horizontal timeline on desktop, vertical on mobile
- 4 numbered steps with connecting line (amber)
- Step cards: Number badge (large, amber background), title, description
- Icons representing each action

### Tutor Showcase
3-column card grid
- Photo (square crop, grayscale with amber tint on hover)
- Name, specialty, credentials badge
- Brief bio snippet
- "Book Session" link (amber underline)

### Pricing/Value Section
Side-by-side comparison cards (if pricing tiers) OR benefits list
- Clean table-like structure if pricing
- Checkmarks in amber for included features
- Prominent "Get Started" buttons

### Contact/CTA Section
Centered content, generous padding (py-32)
- Large H2, supporting text
- Email form: Single row (email input + submit button fused)
- OR prominent "Schedule Free Consultation" button
- Supporting text: Response time, availability indicator

### Footer
Clean, minimal three-column layout
- Column 1: Logo + tagline
- Column 2: Quick links (About, Services, Contact)
- Column 3: Contact info + social links
- Bottom bar: Copyright, privacy links

---

## Images Required

1. **Hero Image** (Full-width, 1920x1080 minimum): Bright, modern study environment showing 2-3 students engaged with physics materials, natural lighting, collaborative setting - conveys energy and focus

2. **Session Type Icons** (96x96): Simple line icons - one person, two people configurations, group icons - keep minimal, physics-themed elements (atom orbits, formulas as decorative background)

3. **Testimonial Profiles** (48x48 circular): Student headshots, diverse representation, professional quality

4. **Tutor Photos** (400x400 square): Professional but approachable headshots, consistent lighting/style

---

## Interactive Elements

**Buttons**:
- Primary: Amber background, white text, rounded-lg, px-8 py-4, font-weight 600
- Secondary: Transparent/white background, amber border, amber text
- Over images: backdrop-blur-md for both variants
- Hover: Subtle brightness increase, no transform

**Form Inputs**:
- Border: 2px solid light gray, rounded-lg
- Focus: Amber border, subtle amber glow
- Padding: px-4 py-3
- Font-size: 16px (prevent mobile zoom)

**Cards**:
- Default: shadow-sm, rounded-lg
- Hover: shadow-lg, translateY(-2px)
- Transition: 200ms ease

---

## Accessibility Standards

- Minimum contrast ratio: 4.5:1 for text
- Amber used for accents only, never sole information carrier
- Focus indicators: 2px amber outline with offset
- Skip navigation link
- Semantic HTML structure throughout
- Alt text for all images, aria-labels for icon buttons