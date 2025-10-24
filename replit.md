# Overview

LexPhysics is a physics education platform offering comprehensive tutoring services and study materials for students from elementary through high school levels, including AP Physics and competition preparation. The application features a minimalist landing page with clean design showcasing flexible session types (1-on-1, 1-on-2, 1-on-many, 2-on-1), clear CTAs, and a contact form for student inquiries.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: wouter for client-side routing (lightweight alternative to React Router)
- **Code Splitting**: Minimal lazy loading for optimal performance
  - Home page loaded eagerly with all components
  - Other pages (About, Contact, Admin) load directly without lazy boundaries
- **State Management**: TanStack Query (React Query) for server state management
- **UI Components**: shadcn/ui component library built on Radix UI primitives
  - Dialog component for success modal after form submission
  - Accessible with ARIA attributes and keyboard navigation
- **Styling**: Tailwind CSS with extreme minimalist design approach
  - Clean, white space focused layouts
  - Grayscale color palette only (black, gray, white)
  - Reduced typography sizes for subtle hierarchy
  - Simple borders and minimal hover effects
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **User Feedback**: Success dialog modal appears after contact form submission with branded messaging and confirmation
- **Performance Optimizations**:
  - Font loading: System font stack (no external fonts) for instant rendering
  - Zero external scripts: All Google Fonts and CDN dependencies removed
  - Code splitting: Lazy loading for all non-home pages (About, Services, Contact, Admin)
  - Bundle optimization: Removed 5 unused components (materials-section, team, testimonials, old tutoring page)
  - No external images on homepage for instant first paint
  - Production builds: Vite handles automatic CSS/JS minification with esbuild
  - Zero external dependencies: Fully self-contained application
  - Theme color meta tag for PWA support
  - Favicon lazy loading: Injected after window load event for faster initial page render
  - Browser caching: Aggressive 1-year caching for static assets in production, no-cache for HTML

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Database ORM**: Drizzle ORM configured for PostgreSQL
- **Schema Validation**: Zod for runtime type checking and API validation
- **Session Management**: In-memory storage with planned PostgreSQL session store (connect-pg-simple)
- **Development Setup**: Custom Vite integration for hot module replacement in development

## Data Storage Solutions
- **Primary Database**: PostgreSQL with Neon serverless configuration (using HTTP driver)
- **ORM**: Drizzle ORM with TypeScript schema definitions
- **Migration System**: Drizzle Kit for database schema migrations
- **Active Storage**: User registrations persisted to PostgreSQL database
- **Schema Design**: Single `users` table with UUID primary keys
  - Fields: id (varchar UUID), username (text, unique), email (text, unique), createdAt (timestamp)
- **Database Driver**: Neon HTTP driver (not WebSocket-based) for reliability in Replit environment

## Authentication and Authorization
- **Current State**: Simplified user registration system (no authentication)
- **User Data**: Only username, email, and registration timestamp are stored
- **No Authentication**: Password field removed - system tracks basic user registrations only

## External Dependencies
- **Database**: Neon PostgreSQL serverless database
- **Email Service**: Prepared for Nodemailer integration (currently logs inquiries)
- **UI Components**: Radix UI primitives for accessible component foundation
- **Deployment**: Replit-optimized
- **Fonts**: System font stack (zero external dependencies)

## API Structure
- **User Registration**: 
  - POST `/api/register` - Register new user with username and email (validates for duplicates)
  - GET `/api/users` - Retrieve all registered users (admin endpoint)
  - Returns user data: { id, username, email, createdAt }
- **Admin Dashboard**: 
  - Route: `/admin` - View all registered users in table format (no authentication)
- **Contact Information**:
  - Email: lexphysics@gmail.com (mailto link on contact page)
  - Phone: 617-816-7321 (tel link on contact page)
- **Error Handling**: Centralized error middleware with status code mapping
- **Request Logging**: Custom middleware for API request/response logging
- **Data Validation**: Zod schemas shared between client and server

## Design Patterns
- **Monorepo Structure**: Shared schema definitions between client and server
- **Component Composition**: Modular React components with clear separation of concerns
- **Type Safety**: Full TypeScript coverage with shared types via Drizzle and Zod
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Accessibility**: Built on Radix UI for WCAG compliance
- **Extreme Minimalist Design**: Ultra-minimal approach with maximum restraint
  - Grayscale-only color palette (no accent colors)
  - Reduced typography sizes with font-normal/font-light weights
  - Clean white space and simple gray borders
  - Minimal hover effects (subtle border color changes only)

## Page Structure

### Homepage (/)
- Hero section with tagline "Physics Tutoring, Reimagined"
- Service formats overview (4 cards)
- Footer with contact links

### Services Page (/services)
- Comprehensive catalogue of all tutoring services
- **Service Formats**: One-on-One, Group Sessions, Exam Preparation, Online Sessions
- **Session Structure**: 1-hour online sessions with practice problems and notes
- **Levels Taught**: Middle School, High School, AP Physics, Competition (Physics Olympiad, F=ma)
- **Subjects Covered**: 
  - Physics: Mechanics, E&M, Waves & Optics, Thermodynamics, Modern Physics
  - Related Math: Calculus, Trigonometry, Algebra, Vectors & Geometry
- **CTA**: Book Free Trial button linking to contact page

### About Page (/about)
- Benefits of choosing LexPhysics
- Qualifications and experience
- Teaching approach philosophy

### Contact Page (/contact)
- User registration signup form with username and email fields
- Form connects to PostgreSQL database via `/api/register` endpoint
- Success feedback displayed after registration
- Contact information display with email and phone links
  - Email: lexphysics@gmail.com (mailto link)
  - Phone: 617-816-7321 (tel link)
- Two-column responsive grid layout (form + contact info)
- Minimalist card-based design with backdrop blur effects

### Admin Dashboard (/admin)
- View all registered users in table format
- Displays: username, email, registration date
- No authentication (development only)

## Recent Changes (October 24, 2025)

### User Registration Signup Form Added to Contact Page (October 24, 2025)
- **Signup Form**: Small, minimalist form added to contact page
  - Fields: username (required), email (required with validation)
  - Connects to `/api/register` endpoint for database storage
  - Form validation using react-hook-form with Zod schema
  - Success message displayed after registration: "✓ Registration successful! We'll contact you soon."
  - Error handling via toast notifications for duplicates
- **Layout**: Two-column responsive grid
  - Left: Signup form with username and email inputs
  - Right: Contact information (email and phone links)
- **Database Integration**: Users stored in PostgreSQL with username, email, and timestamp
- **Design**: Matches minimalist Apple-inspired aesthetic with backdrop blur and soft shadows

### SPA Optimization & Zero External Dependencies (October 24, 2025)
- **External Scripts Removed**: Complete removal of all external HTTP dependencies
  - Removed Google Fonts (preconnect, preload, stylesheet links)
  - Removed Replit dev banner external script
  - Replaced with system font stack: `-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', etc.`
- **SPA Confirmed**: Application fully operates as Single-Page App
  - Client-side routing via wouter (no page reloads)
  - Lazy loading for non-home pages
  - Single index.html serves all routes
- **Browser Caching Enabled**: Production-only Cache-Control headers
  - Static assets (JS, CSS, images): 1-year cache, immutable
  - HTML files: no-cache for fresh content
  - Development mode: no caching (preserves HMR)
- **Performance Benefits**: Zero external HTTP requests, instant font rendering, reduced bandwidth

### Favicon Lazy Loading (October 24, 2025)
- **Optimization**: Favicon now loads after the entire site finishes loading
- **Implementation**: Removed immediate `<link rel="icon">` from HTML head
- **Loading Strategy**: JavaScript dynamically injects favicon link after window "load" event
- **Performance Benefit**: Prioritizes critical page content over favicon resource
- **Format**: Optimized 16x16px WebP format (1.3KB)

### Database Simplification - User Registration System
- **Complete Refactor**: Removed contact inquiry system entirely
- **New Schema**: Simplified to single `users` table
  - Fields: id (UUID), username (unique), email (unique), createdAt (timestamp)
  - No password field - basic registration tracking only
- **API Changes**:
  - Replaced `/api/contact` endpoints with `/api/register` and `/api/users`
  - POST `/api/register`: Creates new user with duplicate checking
  - GET `/api/users`: Returns all registered users for admin
- **Frontend Updates**:
  - Contact page now shows static contact information only (no form)
  - Admin dashboard displays registered users instead of contact inquiries
  - Removed all contact form related components and validation
- **Data Migration**: Cleared all existing database tables
- **Purpose**: Simplified system to track only username, email, and registration timestamp

### Services Page Added
- Created comprehensive /services page with full service catalogue
- Organized into 6 sections: hero, service formats, session structure, levels, subjects, CTA
- Lists all 4 service formats: one-on-one, group, exam prep, online
- Details 4 grade levels: middle school, high school, AP Physics, competition
- Catalogs Physics topics (5) and Related Math topics (4)
- Updated navigation from "Tutoring" to "Services" with /services route
- Apple-inspired design matching site aesthetic (backdrop blur, soft shadows, grayscale)

### Homepage Redesign - Apple-Inspired Minimalist Style
- **Hero Section**: Apple-inspired soft design
  - No logo in hero (only in navigation top-left)
  - Headline: "Physics Tutoring, Reimagined" (text-3xl/4xl, font-light)
  - Soft text colors: gray-800 for headline, gray-500 for subtitle
  - Two CTAs: rounded-full buttons with smooth transitions
  - More vertical spacing (py-20, space-y-10)
  - Clean white background with subtle aesthetics
  
- **Services Section**: Soft, blended card design
  - Four service cards with ultra-brief descriptions
  - Backdrop blur effects: bg-white/60 backdrop-blur-sm
  - Soft shadows: shadow-sm hover:shadow-md (no borders)
  - Rounded-2xl cards with smooth hover transitions
  - Very light icons (gray-600, strokeWidth 1.25)
  - Blended background: bg-gray-50/50
  - Minimal text: "Individual attention", "Learn with a partner", etc.
  
- **Navigation**: Apple-like translucent header
  - Ultra-minimal: h-14 with backdrop-blur-md
  - Translucent background: bg-white/80
  - Softer border: border-gray-100/50
  - Text-only logo: "LexPhysics" with font-light (no image)
  - Soft navigation links: gray-500 → gray-800 on hover
  - Rounded-full "Get Started" button
  - Smooth 300ms transitions
  
- **Content Reorganization**:
  - Removed center logo from hero section
  - Moved "Why Choose LexPhysics" content from homepage to about page
  - About page now includes benefit cards, qualifications, and approach statement
  - Homepage simplified to hero + services + footer
  - Removed lazy-loaded testimonials section for cleaner architecture

- **Apple-Inspired Design Elements**:
  - Backdrop blur effects throughout (bg-white/80, bg-white/60)
  - Soft shadows instead of hard borders (shadow-sm, shadow-md)
  - Rounded-full buttons for softer appearance
  - Translucent backgrounds for depth and layering
  - Reduced contrast with softer grays (gray-500, gray-600, gray-800)
  - font-light typography for elegance
  - Longer transitions (300ms) for smooth interactions
  - More white space and breathing room
  - Pure grayscale-only palette (no accent colors)
  - Text-only logo (no image logo)
  - Complete removal of all yellow/amber colors from CSS variables
  - All pages use design tokens (bg-background) for theme consistency