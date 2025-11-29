# Thryve Doctor App

A comprehensive healthcare application designed for doctors to access patient health information and manage prescriptions efficiently.

## Features

### Patient Access
- **QR Code Scanning**: Quickly access patient records by scanning QR codes
- **Manual Patient Lookup**: Enter patient IDs directly for record access
- **Comprehensive Health Dashboard**: View all patient information in one place

### Patient Dashboard
- **Demographics**: Patient name, age, gender, blood group, contact information
- **Vital Signs**: Blood pressure, heart rate, temperature, respiratory rate, SpO2, BMI with measurement dates
- **Current Medications**: Full medication list with dosages and prescribing doctor
- **Allergies**: Severity-coded allergy information (Mild/Moderate/Severe)
- **Medical Conditions**: Active, managed, and resolved conditions with diagnosis dates
- **Lab Results**: Comprehensive test results with normal ranges and status indicators, including historical data spanning 3, 6, and 12 months
- **Immunization Records**: Vaccination history and upcoming due dates
- **Wearables Data**: 14 days of activity, sleep patterns, and heart rate monitoring
- **AI Health Summary**: AI-generated patient health overview

### Prescription Management
- **AI-Powered Prescription Writer**: Generate prescriptions with AI assistance
- **Voice Input**: Hands-free dictation for prescription notes
- **Digital Signatures**: SHA-256 cryptographic signature verification
- **PDF Generation**: Export prescriptions as professional PDF documents
- **Prescription History**: View and manage past prescriptions

### Doctor Profile
- **Professional Information**: Credentials, specialization, hospital affiliation
- **Contact Details**: Phone, email, and office information
- **Settings Management**: Customize app preferences

## Technology Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **TailwindCSS** for styling
- **shadcn/ui** component library (Radix UI primitives)
- **TanStack Query** for server state management
- **Recharts** for data visualization
- **html5-qrcode** for QR scanning

### Backend
- **Express.js** with TypeScript
- **Drizzle ORM** for database operations
- **PostgreSQL** (Neon serverless) for data storage

### AI Integration
- **Google Gemini AI** for health summaries and prescription assistance

## Getting Started

### Prerequisites
- Node.js 18 or higher
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - `DATABASE_URL`: PostgreSQL connection string
   - `SESSION_SECRET`: Session encryption key
   - AI API keys (if using AI features)

4. Start the development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5000`

## Project Structure

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── lib/            # Utilities and mock data
│   │   └── pages/          # Page components
├── server/                 # Backend Express server
│   ├── routes.ts           # API route definitions
│   ├── storage.ts          # Data storage interface
│   └── index.ts            # Server entry point
├── shared/                 # Shared types and schemas
│   └── schema.ts           # Drizzle ORM schemas
└── attached_assets/        # Static assets
```

## Design Philosophy

The application follows a medical-grade utility design approach:
- **Information Hierarchy**: Critical data is prominently displayed
- **Color-Coded Indicators**: Severity and status use consistent color coding
- **Clean Typography**: Optimized for medical data readability
- **Card-Based Layouts**: Organized, scannable information presentation
- **Accessibility**: Built with Radix UI primitives for full accessibility support

## Demo Patients

The application includes 5 demo patients for testing:
- **PAT001**: John Anderson - Diabetes management case
- **PAT002**: Emily Rodriguez - Thyroid condition
- **PAT003**: Robert Chen - Cardiovascular risk factors
- **PAT004**: Sarah Williams - Anxiety management
- **PAT005**: Margaret Thompson - Complex cardiac care

## License

This project is proprietary software developed for Thryve Healthcare.

## Support

For support inquiries, please contact the development team.
