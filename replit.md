# Overview

LexPhysics is a physics education platform offering comprehensive tutoring services and study materials for students from elementary through high school levels, including AP Physics and competition preparation. The application features a modern landing page showcasing services, instructors, testimonials, and a contact form for student inquiries.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: wouter for client-side routing (lightweight alternative to React Router)
- **Code Splitting**: React.lazy() with Suspense for on-demand page loading
- **State Management**: TanStack Query (React Query) for server state management
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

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
- **Admin Dashboard**: 
  - Route: `/admin` - View all contact form submissions in table format (no authentication)
- **Error Handling**: Centralized error middleware with status code mapping
- **Request Logging**: Custom middleware for API request/response logging
- **Data Validation**: Zod schemas shared between client and server

## Design Patterns
- **Monorepo Structure**: Shared schema definitions between client and server
- **Component Composition**: Modular React components with clear separation of concerns
- **Type Safety**: Full TypeScript coverage with shared types via Drizzle and Zod
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Accessibility**: Built on Radix UI for WCAG compliance