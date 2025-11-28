# Thryve Doctor App - Design Guidelines

## Design Approach
**Medical-Grade Utility Design** - Professional healthcare application prioritizing clarity, trust, and efficiency over visual flair. Design system approach focused on information hierarchy and clinical workflows.

## Color System
**Primary Colors:**
- Primary Gradient: Indigo to Purple (#6366f1 → #8b5cf6)
- AI Features: Purple (#a855f7) with sparkle icons
- Success: Green (#10b981)
- Warning: Amber (#f59e0b)
- Danger/Critical: Red (#ef4444)

**Medical Indicators:**
- Color-coded severity badges (Mild/Moderate/Severe)
- Status indicators for lab results (Normal: green, High/Low: amber/red)
- Condition status badges (Active, Managed, Resolved)

## Typography
- Medical-grade readable fonts (Inter or system fonts)
- Clear hierarchy: Large headings for sections, medium for subsections, body for content
- Font weights: Bold for labels, Regular for values, Medium for headings
- Ensure readability for critical medical data

## Layout System
**Spacing:** Tailwind units of 4, 6, and 8 (p-4, p-6, p-8, gap-4, space-y-6)

**Structure:**
- Sticky navigation tabs always visible at top
- Card-based layouts with rounded-lg borders
- Generous padding within cards (p-6 to p-8)
- Consistent gap-6 between sections
- Max-width containers (max-w-7xl) for readability

## Component Library

**Navigation:**
- Three fixed tabs with icons: Patient Access 🔍, Prescriptions 📋, Profile 👤
- Active state: indigo gradient background, white text
- Inactive: gray text with hover states

**Cards:**
- White background with subtle shadow (shadow-md)
- Rounded corners (rounded-lg)
- Border on hover for interactive cards
- Organized sections with dividers

**Buttons:**
- Primary: Indigo gradient with white text
- Secondary: White with border
- Voice Input: Purple gradient with microphone icon
- Action buttons: Icon + text combinations
- All buttons: px-6 py-3, rounded-lg, shadow on hover

**Data Display:**
- Grid layouts for vital signs (grid-cols-2 md:grid-cols-3)
- List views for medications/allergies (divide-y)
- Badge components for status (rounded-full, px-3 py-1, text-sm)
- Icon + label pairs for medical data

**Forms:**
- Clear labels above inputs
- Input fields: border, rounded-md, focus:ring-2
- AI-generated fields: purple border + "AI Generated" badge
- Dynamic medication sections with Add/Remove buttons

**Charts (Recharts):**
- Line charts for activity trends and heart rate
- Area charts for sleep patterns
- Responsive sizing (h-64 to h-80)
- Indigo color scheme matching app theme
- Clean axes and grid lines

**Modals:**
- Centered overlays with backdrop blur
- White background, rounded-lg, shadow-2xl
- Close button in top-right
- Max-width constraints for readability

**Voice Input Interface:**
- Large circular microphone button with pulse animation during recording
- Live transcription in scrollable area
- AI processing animation with sparkle effects
- Timer display during recording

## Icons
**Library:** Lucide React exclusively
- Consistent 20-24px sizing
- Medical icons: Heart, Activity, Pill, Syringe
- UI icons: Search, Filter, Edit, Check, X
- Purple AI wand icon for AI-generated content

## Medical-Specific Elements

**Prescription Format:**
- Professional header with Rx symbol
- Table layout for medications (medicine, dosage, frequency, duration)
- Clear sections with bold labels
- Digital signature area at bottom
- Printable-quality appearance

**Patient Dashboard:**
- Header with avatar, name, vital stats in grid
- Nine distinct sections with icons
- Color-coded health indicators
- Quick action "Write Prescription" button (primary gradient)

**Lab Results:**
- Filter tabs (3M, 6M, 1Y) with active state highlighting
- Table format with test name, result, range, date
- Color-coded result indicators inline

**AI Health Summary:**
- Expandable card with AI sparkle icon
- Purple accent for AI-generated content
- Key insights in bullet format
- Trends and risk factors highlighted

## Animations
**Minimal and purposeful:**
- Smooth tab transitions (duration-200)
- Loading spinners for data fetch
- Pulse effect on recording microphone
- Gentle hover elevations on cards (hover:shadow-lg)
- AI processing: sparkle animation with rotation

## Accessibility
- High contrast text on backgrounds
- Focus states on all interactive elements (ring-2 ring-indigo-500)
- Clear button labels and ARIA attributes
- Readable font sizes (minimum 14px for body)

## Images
**No hero images.** This is a functional medical app. Only use:
- Patient/doctor avatars (circular, 64-96px)
- Medical icons from Lucide
- Chart visualizations via Recharts
- QR code scanner camera interface mockup