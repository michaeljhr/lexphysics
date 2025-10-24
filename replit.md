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
- **Styling**: Tailwind CSS with minimalist design approach
  - Clean, white space focused layouts
  - Amber/yellow accent colors for energy and warmth
  - Typography-driven hierarchy
  - Subtle hover effects and transitions
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **User Feedback**: Success dialog modal appears after contact form submission with branded messaging and confirmation
- **Performance Optimizations**:
  - Logo compressed from 154KB to 13KB (91% reduction) using aggressive optimization
  - Logo lazy loaded in hero section
  - Fonts optimized (Inter only with 4 weights)
  - Removed unnecessary code splitting for cleaner architecture
  - First contentful paint: ~136ms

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
- **Active Storage**: Contact form submissions persisted to PostgreSQL database
- **Schema Design**: Separate tables for users and contact inquiries with UUID primary keys
- **Database Driver**: Neon HTTP driver (not WebSocket-based) for reliability in Replit environment

## Authentication and Authorization
- **Current State**: Basic user schema defined but not implemented in UI
- **Planned Implementation**: Session-based authentication with PostgreSQL session storage
- **Security**: Password storage and session management infrastructure prepared

## External Dependencies
- **Database**: Neon PostgreSQL serverless database
- **Email Service**: Prepared for Nodemailer integration (currently logs inquiries)
- **UI Components**: Radix UI primitives for accessible component foundation
- **Deployment**: Replit-optimized with development banner and error handling
- **Fonts**: Google Fonts integration (Inter only - optimized for performance)

## API Structure
- **Contact Inquiries**: 
  - POST `/api/contact` - Create new inquiry with validation (3 required fields: firstName, email, gradeLevel)
  - GET `/api/contact` - Retrieve all inquiries (admin endpoint)
  - Success response triggers modal dialog with confirmation message: "We will contact you soon"
- **Admin Dashboard**: 
  - Route: `/admin` - View all contact form submissions in table format (no authentication)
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
- **Minimalist Design**: Apple HIG-inspired minimalism with restraint and breathing room
  - Typography-driven hierarchy
  - Amber accents as energy points
  - Clean white space and simple layouts
  - Subtle animations and hover effects

## Recent Changes (October 24, 2025)

### Homepage Redesign - Minimalist Style
- **Hero Section**: Redesigned with minimalist approach
  - Logo prominently displayed at top
  - Large headline: "Physics Tutoring, Reimagined"
  - Sub-headline: "Peer-to-peer physics tutoring for K-12 students"
  - Two CTAs: "Book a Free Trial Session" (primary) and "Learn More" (secondary)
  - Clean gradient background with subtle amber decorations
  
- **Services Section**: New section showcasing flexible session types
  - Four service cards: 1-on-1, 1-on-2, 1-on-many, 2-on-1
  - Each card displays icon, title, description, and student/tutor count
  - Hover effects with amber accents
  - Bottom CTA: "Book a Free Trial Session"
  
- **Content Reorganization**:
  - Moved "Why Choose LexPhysics" content from homepage to about page
  - About page now includes benefit cards, qualifications, and approach statement
  - Homepage simplified to hero + services + footer
  - Removed lazy-loaded testimonials section for cleaner architecture

- **Design Guidelines**: Created comprehensive design guidelines (design_guidelines.md)
  - Minimalist design principles
  - Typography system and spacing scale
  - Component patterns and interactive elements
  - Color palette with amber/yellow accents
  - Accessibility standards