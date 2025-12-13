# SaloneHub Developer Handoff Documentation

## Project Overview

**Project Name**: SaloneHub
**Type**: Civic-Tech Platform (Web + Mobile PWA)
**Target Users**: Sierra Leonean Youth (18-35)
**Tech Stack**: Next.js 16, React 19, TypeScript, Tailwind CSS v4
**Deployment**: Vercel

---

## Table of Contents

1. [Project Structure](#project-structure)
2. [Design System Tokens](#design-system-tokens)
3. [Component Specifications](#component-specifications)
4. [User Flow Documentation](#user-flow-documentation)
5. [Interaction Specifications](#interaction-specifications)
6. [Responsive Breakpoints](#responsive-breakpoints)
7. [Technical Requirements](#technical-requirements)
8. [API Integration Points](#api-integration-points)
9. [Deployment Guide](#deployment-guide)
10. [Maintenance & Support](#maintenance--support)

---

## 1. Project Structure

\`\`\`
salonehub/
├── app/
│   ├── page.tsx                    # Home page
│   ├── chat/page.tsx               # Chatbot (SaloneVoice)
│   ├── fact-check/page.tsx         # Fact-checking feature
│   ├── emergency/page.tsx          # Emergency contacts
│   ├── mda-directory/page.tsx      # MDA directory with search
│   ├── report/page.tsx             # Citizen reporting form
│   ├── civic-info/page.tsx         # Civic library
│   ├── alerts/page.tsx             # Alerts & announcements
│   ├── layout.tsx                  # Root layout
│   └── globals.css                 # Global styles + design tokens
│
├── components/
│   ├── layout/
│   │   ├── header.tsx              # App header with search
│   │   └── bottom-nav.tsx          # Mobile bottom navigation
│   │
│   └── ui/                         # shadcn/ui components
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── badge.tsx
│       ├── alert.tsx
│       ├── select.tsx
│       ├── textarea.tsx
│       ├── label.tsx
│       └── toaster.tsx
│
├── lib/
│   ├── utils.ts                    # Utility functions (cn)
│   └── constants.ts                # App constants (emergency contacts, MDAs, etc.)
│
├── hooks/
│   ├── use-mobile.tsx              # Mobile detection hook
│   └── use-toast.ts                # Toast notification hook
│
├── docs/
│   ├── USER-FLOW.md                # User journey documentation
│   ├── DESIGN-SYSTEM.md            # Design system specs
│   ├── TESTING-PROTOCOL.md         # Testing procedures
│   └── HANDOFF-DOCUMENTATION.md    # This file
│
├── public/                         # Static assets
│
└── package.json                    # Dependencies
\`\`\`

---

## 2. Design System Tokens

### Color Tokens (CSS Custom Properties)

Located in `app/globals.css`:

\`\`\`css
:root {
  /* Primary Colors (Sierra Leone Flag) */
  --primary: oklch(0.55 0.15 145);              /* Green */
  --primary-foreground: oklch(0.99 0 0);
  --secondary: oklch(0.45 0.18 230);            /* Blue */
  --secondary-foreground: oklch(0.99 0 0);
  
  /* Semantic Colors */
  --success: oklch(0.6 0.15 145);
  --destructive: oklch(0.55 0.22 25);
  --warning: oklch(0.75 0.15 85);
  --info: oklch(0.45 0.18 230);
  
  /* Neutrals */
  --background: oklch(0.99 0 0);
  --foreground: oklch(0.15 0.01 240);
  --muted: oklch(0.95 0.01 240);
  --border: oklch(0.88 0.01 240);
  
  /* Spacing */
  --radius: 0.75rem;                            /* 12px */
}
\`\`\`

### Typography Tokens

\`\`\`css
@theme inline {
  --font-sans: 'Inter', 'Geist', system-ui;
  --font-display: 'Space Grotesk', 'Inter', sans-serif;
  --font-mono: 'Geist Mono', monospace;
}
\`\`\`

### Spacing Scale (8px Grid)

\`\`\`
spacing-1: 4px
spacing-2: 8px
spacing-3: 12px
spacing-4: 16px
spacing-6: 24px
spacing-8: 32px
spacing-12: 48px
spacing-16: 64px
\`\`\`

---

## 3. Component Specifications

### Button Component

**File**: `components/ui/button.tsx`

**Variants**:
- `default`: Primary green background
- `secondary`: Blue background
- `outline`: Transparent with border
- `destructive`: Red for dangerous actions
- `ghost`: Transparent, no border

**Sizes**:
- `sm`: 36px height
- `default`: 40px height
- `lg`: 48px height
- `icon`: 40x40px square

**Usage**:
\`\`\`tsx
import { Button } from "@/components/ui/button"

<Button variant="default" size="lg">
  Primary Action
</Button>
\`\`\`

### Card Component

**File**: `components/ui/card.tsx`

**Sub-components**:
- `Card`: Container
- `CardHeader`: Top section
- `CardTitle`: Heading
- `CardDescription`: Subheading
- `CardContent`: Main content
- `CardFooter`: Bottom actions

**Usage**:
\`\`\`tsx
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>Content</CardContent>
</Card>
\`\`\`

### Header Component

**File**: `components/layout/header.tsx`

**Features**:
- Logo (links to home)
- Search bar (desktop only)
- Mobile search toggle
- Notifications button
- SaloneVoice CTA

**Responsive Behavior**:
- Desktop: Full search bar visible
- Mobile: Search icon, expands below

### Bottom Navigation

**File**: `components/layout/bottom-nav.tsx`

**Items** (5 tabs):
1. Home
2. Chat (SaloneVoice)
3. Emergency
4. Learn (Civic Info)
5. Report

**Behavior**:
- Fixed position (bottom: 0)
- Active tab highlighted (text-primary)
- Mobile only (hidden on desktop)

---

## 4. User Flow Documentation

See `docs/USER-FLOW.md` for complete user journey mapping.

**Key Flows**:

1. **Emergency Access**: Home → Emergency → Call
2. **Chatbot Interaction**: Home → Chat → Question → Answer
3. **Fact-Check**: Home → Fact-Check → Input → Result
4. **Report Issue**: Home → Report → Form → Submit → Success
5. **Find Ministry**: Home → MDA Directory → Search → Contact

---

## 5. Interaction Specifications

### Form Validation

**Real-time validation**:
- Required fields: Red border + error message
- Valid fields: Normal border
- Submit button: Disabled until all required fields valid

**Implementation**:
\`\`\`tsx
const [errors, setErrors] = useState({})

const validate = (field, value) => {
  if (!value.trim()) {
    setErrors(prev => ({ ...prev, [field]: 'Required' }))
    return false
  }
  setErrors(prev => ({ ...prev, [field]: null }))
  return true
}
\`\`\`

### Loading States

**Patterns**:
1. **Button Loading**: Spinner icon + text
2. **Page Loading**: Skeleton screens
3. **Inline Loading**: Small spinner in content area

**Example**:
\`\`\`tsx
<Button disabled={isSubmitting}>
  {isSubmitting ? (
    <>
      <Spinner className="mr-2" />
      Submitting...
    </>
  ) : (
    'Submit'
  )}
</Button>
\`\`\`

### Toast Notifications

**File**: `hooks/use-toast.ts`

**Usage**:
\`\`\`tsx
import { useToast } from "@/hooks/use-toast"

const { toast } = useToast()

toast({
  title: "Success!",
  description: "Your report has been submitted.",
})
\`\`\`

### Modal/Dialog Behavior

- Opens: Slide up animation (300ms)
- Backdrop: Semi-transparent overlay
- Close: X button, Esc key, backdrop click
- Focus trap: Tab cycles within modal

---

## 6. Responsive Breakpoints

### Tailwind Breakpoints

\`\`\`css
sm: 640px   /* Small tablets */
md: 768px   /* Tablets */
lg: 1024px  /* Laptops */
xl: 1280px  /* Desktops */
2xl: 1536px /* Large screens */
\`\`\`

### Mobile-First Approach

**Default styles**: Mobile (< 640px)
**Enhancements**: Add `sm:`, `md:`, `lg:` prefixes

**Example**:
\`\`\`tsx
<div className="
  grid grid-cols-1
  sm:grid-cols-2
  lg:grid-cols-3
  gap-6
">
  {/* Cards */}
</div>
\`\`\`

### Critical Responsive Patterns

| Component | Mobile | Tablet | Desktop |
|-----------|--------|--------|---------|
| Header Search | Hidden (icon) | Visible | Visible |
| Bottom Nav | Visible | Visible | Hidden |
| Feature Grid | 1 column | 2 columns | 3 columns |
| MDA Cards | 1 column | 2 columns | 2 columns |
| Chat Input | Fixed bottom | Fixed bottom | Fixed bottom |

---

## 7. Technical Requirements

### Dependencies

**Core**:
- Next.js 16
- React 19.2
- TypeScript 5
- Tailwind CSS v4

**UI**:
- shadcn/ui components
- Lucide React (icons)
- Radix UI primitives

**Utilities**:
- clsx (className utility)
- tailwind-merge (class merging)

### Environment Variables

Required for production:

\`\`\`env
# Public
NEXT_PUBLIC_APP_URL=https://salonehub.sl

# API Keys (when integrated)
FACT_CHECK_API_KEY=xxx
IVERIFY_API_KEY=xxx
FACTSPACE_API_KEY=xxx

# Database (future)
DATABASE_URL=xxx
\`\`\`

### Browser Support

**Target Browsers**:
- Chrome 90+
- Safari 14+
- Firefox 88+
- Edge 90+
- iOS Safari 14+
- Android Chrome 90+

### Performance Budget

- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3s
- **Page Weight**: < 1MB per page
- **Lighthouse Score**: > 90

---

## 8. API Integration Points

### Future API Connections

#### 1. Chatbot (SaloneVoice)

**Endpoint**: `/api/chat`

**Request**:
\`\`\`json
{
  "message": "I need police contact",
  "context": "emergency",
  "language": "en"
}
\`\`\`

**Response**:
\`\`\`json
{
  "response": "Sierra Leone Police: 999...",
  "actions": [
    { "type": "link", "label": "View Emergency Contacts", "url": "/emergency" }
  ]
}
\`\`\`

#### 2. Fact-Check API

**Endpoint**: `/api/fact-check`

**Request**:
\`\`\`json
{
  "claim": "Government announces free education",
  "url": "https://..."
}
\`\`\`

**Response**:
\`\`\`json
{
  "status": "misleading",
  "verdict": "Misleading",
  "explanation": "...",
  "sources": [
    { "name": "iVerify SL", "url": "..." }
  ],
  "date": "2025-03-12"
}
\`\`\`

#### 3. Citizen Reporting API

**Endpoint**: `/api/reports`

**Request** (multipart/form-data):
\`\`\`json
{
  "category": "waste",
  "title": "Garbage accumulation",
  "description": "...",
  "location": "Freetown, Western Area",
  "photo": File,
  "contact": "+232..."
}
\`\`\`

**Response**:
\`\`\`json
{
  "id": "REP-2025-001",
  "status": "submitted",
  "message": "Report received. We'll review within 48 hours."
}
\`\`\`

#### 4. Alerts Feed API

**Endpoint**: `/api/alerts`

**Request**:
\`\`\`json
{
  "type": "all" | "emergency" | "opportunity" | "announcement",
  "limit": 10,
  "offset": 0
}
\`\`\`

**Response**:
\`\`\`json
{
  "alerts": [
    {
      "id": "1",
      "type": "emergency",
      "title": "...",
      "description": "...",
      "date": "2025-03-12",
      "location": "...",
      "source": "..."
    }
  ],
  "total": 50
}
\`\`\`

---

## 9. Deployment Guide

### Vercel Deployment

**Prerequisites**:
- Vercel account
- GitHub repository
- Environment variables configured

**Steps**:

1. **Connect Repository**:
   \`\`\`bash
   vercel link
   \`\`\`

2. **Configure Environment**:
   - Go to Vercel Dashboard → Project Settings → Environment Variables
   - Add required variables (see section 7)

3. **Deploy**:
   \`\`\`bash
   vercel --prod
   \`\`\`

4. **Custom Domain** (optional):
   - Add domain in Vercel dashboard
   - Update DNS records (A/CNAME)

### Build Commands

\`\`\`bash
# Development
npm run dev

# Production build
npm run build

# Start production server
npm start

# Type check
npm run type-check

# Lint
npm run lint
\`\`\`

### Environment Setup

**Development**:
\`\`\`bash
git clone <repo-url>
cd salonehub
npm install
npm run dev
\`\`\`

**Production**:
- Automatic via Vercel Git integration
- Or manual: `vercel --prod`

---

## 10. Maintenance & Support

### Code Ownership

| Area | Owner | Contact |
|------|-------|---------|
| Design System | Design Team | design@salonehub.sl |
| Frontend | Dev Team | dev@salonehub.sl |
| Content | Content Team | content@salonehub.sl |
| Support | Support Team | support@salonehub.sl |

### Update Schedule

- **Design tokens**: As needed (with approval)
- **Dependencies**: Monthly security updates
- **Content (MDAs, alerts)**: Weekly
- **Features**: Sprint-based (bi-weekly)

### Monitoring & Analytics

**Tools**:
- Vercel Analytics (performance)
- Sentry (error tracking)
- Google Analytics (user behavior)

**Alerts**:
- Error rate > 1%
- Page load > 5s
- Uptime < 99%

### Issue Reporting

**Bug Reports**: GitHub Issues
**Feature Requests**: GitHub Discussions
**Security Issues**: security@salonehub.sl

---

## Quick Reference

### Key Files

| File | Purpose |
|------|---------|
| `app/globals.css` | Design tokens, global styles |
| `lib/constants.ts` | Static data (contacts, MDAs) |
| `components/layout/header.tsx` | App header |
| `components/layout/bottom-nav.tsx` | Mobile navigation |

### Design Tokens

\`\`\`
Primary: --primary (green)
Secondary: --secondary (blue)
Success: --success
Destructive: --destructive
Radius: --radius (12px)
Font: --font-sans (Inter)
\`\`\`

### Breakpoints

\`\`\`
Mobile: < 640px
Tablet: 640-1024px
Desktop: > 1024px
\`\`\`

### Contact

**Project Lead**: [Name] (lead@salonehub.sl)
**Technical Lead**: [Name] (tech@salonehub.sl)
**Support**: support@salonehub.sl

---

**Document Version**: 1.0
**Last Updated**: March 2025
**Prepared by**: v0 Development Team
**For**: SaloneHub Civic-Tech Platform
