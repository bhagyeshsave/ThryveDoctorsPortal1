# Thryve Doctor App

## Overview

Thryve is a comprehensive healthcare application for doctors to access patient health information and manage prescriptions. The application features a clean, medical-grade interface with three main sections: Patient Access (via QR scanning or manual link input), Prescription Management, and Doctor Profile settings. Built with React, TypeScript, and shadcn/ui components, it emphasizes clarity, trust, and efficiency in clinical workflows.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server
- TailwindCSS for utility-first styling
- shadcn/ui component library (Radix UI primitives) for accessible, customizable UI components

**Design System:**
- Medical-grade utility design prioritizing information hierarchy over visual flair
- Color-coded severity indicators (mild/moderate/severe) and status badges for lab results
- Indigo-to-purple gradient for primary actions, purple with sparkle icons for AI features
- Typography optimized for medical data readability using Inter/system fonts
- Card-based layouts with consistent spacing (Tailwind units: p-4, p-6, p-8, gap-6)
- Sticky navigation tabs for persistent access to main sections

**Component Architecture:**
- Three main navigation tabs: Patient Access, Prescriptions, and Profile
- Patient Access flow: QR scanner → Patient Dashboard with comprehensive health data
- Prescription Writer with voice input capability for hands-free dictation
- Mock data implementation for demo/development purposes (located in `client/src/lib/mockData.ts`)

**State Management:**
- Local component state using React hooks (useState)
- TanStack Query (React Query) for server state management and caching
- Custom toast notifications via shadcn/ui toast system

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript
- HTTP server creation via Node's built-in `http` module
- Modular route registration system (defined in `server/routes.ts`)

**API Design:**
- RESTful API routes prefixed with `/api`
- Request logging middleware capturing method, path, status, and duration
- JSON body parsing with raw body buffer capture for webhook verification

**Storage Layer:**
- In-memory storage implementation (`MemStorage` class) for development
- Interface-based storage design (`IStorage`) for easy swapping to persistent databases
- User CRUD operations abstracted through storage interface

**Development vs Production:**
- Vite middleware integration in development for HMR (Hot Module Replacement)
- Static file serving from `dist/public` in production
- Separate build process for client (Vite) and server (esbuild)

### Data Models

**Core Entities:**
- **Patient**: Demographics, vital signs, medications, allergies, medical conditions, lab results, immunizations, wearables data, AI health summary
- **VitalSigns**: Blood pressure, heart rate, temperature, respiratory rate, oxygen saturation, BMI, measurementDate (temporal tracking)
- **Medication**: Name, dosage, frequency, prescribing doctor, start date
- **Allergy**: Name, severity (Mild/Moderate/Severe), reaction details
- **MedicalCondition**: Name, diagnosed date, status (Active/Managed/Resolved)
- **LabResult**: Test name, result value, normal range, date, status (Normal/High/Low) - includes comprehensive historical data spanning 3, 6, and 12 months for all patients
- **WearablesData**: Daily activity (steps, calories, active minutes), sleep patterns, heart rate monitoring - 14 days of historical data
- **Prescription**: Patient info, medications list, diagnosis, lab tests, follow-up date, digital signature with SHA-256 hash
- **DoctorInfo**: Name, specialization, credentials, hospital affiliation, contact details

**Temporal Data Tracking:**
- Vital signs display measurement date in PatientDashboard header
- Lab results span multiple time periods (recent/3 months/6 months/12 months)
- Wearables data includes 14 days of activity, sleep, and heart rate history
- All mock data uses realistic November 2025 dates

### Build & Deployment

**Build Process:**
- Client build via Vite producing static assets in `dist/public`
- Server build via esbuild bundling server code to `dist/index.cjs`
- Selective dependency bundling (allowlist) for reduced cold start times
- TypeScript compilation check via `tsc` without emit

**Configuration:**
- Path aliases: `@/` for client, `@shared/` for shared schemas, `@assets/` for attached assets
- Tailwind configuration with custom color system and design tokens
- PostCSS with Tailwind and Autoprefixer plugins

## External Dependencies

### UI Component Libraries
- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives (accordions, dialogs, dropdowns, popovers, tabs, tooltips, etc.)
- **shadcn/ui**: Pre-styled component system built on Radix UI with customizable design tokens
- **Recharts**: Data visualization library for lab result charts and vital sign trends
- **cmdk**: Command menu component for search functionality
- **vaul**: Drawer component for mobile-friendly interfaces

### Database & ORM
- **Drizzle ORM**: TypeScript-first ORM configured for PostgreSQL
- **@neondatabase/serverless**: Neon Database serverless driver
- **drizzle-zod**: Zod schema integration for Drizzle
- Database configuration: PostgreSQL via `DATABASE_URL` environment variable
- Migration directory: `./migrations`
- Schema location: `./shared/schema.ts`

### Session Management
- **express-session**: Session middleware for Express
- **connect-pg-simple**: PostgreSQL session store for production persistence
- **memorystore**: In-memory session store alternative for development

### Utilities
- **date-fns**: Date manipulation and formatting
- **zod**: Schema validation and type inference
- **class-variance-authority**: Utility for creating variant-based component APIs
- **clsx** & **tailwind-merge**: Conditional className utilities
- **nanoid**: Unique ID generation

### Potential AI Integration
- **@google/genai**: Google Generative AI SDK (installed but not actively used in current codebase)
- Voice input transcription feature in PrescriptionWriter suggests future AI-powered dictation

### Development Tools
- **Vite Plugins**: Runtime error modal, cartographer (Replit-specific), dev banner
- **TypeScript**: Full type safety across client, server, and shared code
- **ESBuild**: Fast server-side bundling with selective external dependencies