# SaloneHub Design System

## Design Philosophy

SaloneHub blends:
- **Google Material 3**: Modern, accessible components
- **Gov.uk Design System**: Clarity, trust, accessibility
- **African Minimalism**: Clean layouts, bold colors, cultural relevance

**Brand Personality**: Warm, reliable, youth-driven, community-focused

---

## Color System

### Primary Colors (Sierra Leone Flag)

\`\`\`css
/* Green - Primary (Sierra Leone Flag) */
--primary: oklch(0.55 0.15 145);
--primary-foreground: oklch(0.99 0 0);

/* Blue - Secondary (Sierra Leone Flag) */
--secondary: oklch(0.45 0.18 230);
--secondary-foreground: oklch(0.99 0 0);

/* White - Base */
--background: oklch(0.99 0 0);
--foreground: oklch(0.15 0.01 240);
\`\`\`

### Semantic Colors

\`\`\`css
/* Success (Verification, Completion) */
--success: oklch(0.6 0.15 145);
--success-foreground: oklch(0.99 0 0);

/* Destructive (Emergency, Errors) */
--destructive: oklch(0.55 0.22 25);
--destructive-foreground: oklch(0.99 0 0);

/* Warning (Alerts, Cautions) */
--warning: oklch(0.75 0.15 85);
--warning-foreground: oklch(0.15 0.01 240);

/* Info (General Information) */
--info: oklch(0.45 0.18 230);
--info-foreground: oklch(0.99 0 0);
\`\`\`

### Neutral Colors

\`\`\`css
/* UI Elements */
--muted: oklch(0.95 0.01 240);
--muted-foreground: oklch(0.45 0.01 240);
--accent: oklch(0.96 0.02 145);
--accent-foreground: oklch(0.15 0.01 240);
--border: oklch(0.88 0.01 240);
--input: oklch(0.88 0.01 240);
--ring: oklch(0.55 0.15 145);
\`\`\`

### Dark Mode

\`\`\`css
.dark {
  --background: oklch(0.12 0.01 240);
  --foreground: oklch(0.95 0 0);
  --primary: oklch(0.6 0.15 145);
  --secondary: oklch(0.5 0.18 230);
  --muted: oklch(0.2 0.01 240);
  --border: oklch(0.25 0.01 240);
  /* ... additional dark mode tokens */
}
\`\`\`

### Color Usage Guidelines

| Element | Light Mode | Dark Mode | Usage |
|---------|-----------|-----------|-------|
| Primary Actions | `--primary` | `--primary` | CTAs, links, active states |
| Secondary Actions | `--secondary` | `--secondary` | Alternative CTAs, badges |
| Emergency | `--destructive` | `--destructive` | Emergency contacts, critical alerts |
| Success | `--success` | `--success` | Completed forms, verified info |
| Text | `--foreground` | `--foreground` | Body text, headings |
| Backgrounds | `--background` | `--background` | Page backgrounds |

---

## Typography Scale

### Font Families

\`\`\`css
--font-sans: 'Inter', 'Geist', system-ui, sans-serif;
--font-display: 'Space Grotesk', 'Inter', sans-serif;
--font-mono: 'Geist Mono', 'Courier New', monospace;
\`\`\`

### Type Scale (Mobile-First)

| Element | Mobile | Desktop | Weight | Usage |
|---------|--------|---------|--------|-------|
| **H1 Hero** | 32px (2rem) | 48px (3rem) | 700 | Page titles |
| **H2 Section** | 24px (1.5rem) | 36px (2.25rem) | 700 | Section headings |
| **H3 Card** | 20px (1.25rem) | 24px (1.5rem) | 600 | Card titles |
| **H4 Subsection** | 18px (1.125rem) | 20px (1.25rem) | 600 | Subsection headers |
| **Body Large** | 18px (1.125rem) | 20px (1.25rem) | 400 | Intro paragraphs |
| **Body** | 16px (1rem) | 16px (1rem) | 400 | Main content |
| **Body Small** | 14px (0.875rem) | 14px (0.875rem) | 400 | Secondary text |
| **Caption** | 12px (0.75rem) | 12px (0.75rem) | 400 | Metadata, labels |

### Line Heights

\`\`\`css
--leading-tight: 1.25;    /* Headings */
--leading-normal: 1.5;    /* Body text */
--leading-relaxed: 1.625; /* Long-form content */
--leading-loose: 2;       /* Emphasized spacing */
\`\`\`

### Font Weights

\`\`\`css
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
\`\`\`

---

## Spacing System (8px Grid)

### Spacing Scale

\`\`\`css
--spacing-0: 0;
--spacing-1: 0.25rem;  /* 4px */
--spacing-2: 0.5rem;   /* 8px */
--spacing-3: 0.75rem;  /* 12px */
--spacing-4: 1rem;     /* 16px */
--spacing-5: 1.25rem;  /* 20px */
--spacing-6: 1.5rem;   /* 24px */
--spacing-8: 2rem;     /* 32px */
--spacing-10: 2.5rem;  /* 40px */
--spacing-12: 3rem;    /* 48px */
--spacing-16: 4rem;    /* 64px */
--spacing-20: 5rem;    /* 80px */
--spacing-24: 6rem;    /* 96px */
\`\`\`

### Component Spacing

| Component | Padding | Margin | Gap |
|-----------|---------|--------|-----|
| Button (Small) | 8px 12px | - | - |
| Button (Medium) | 12px 24px | - | - |
| Button (Large) | 16px 32px | - | - |
| Card | 24px | 16px | 16px |
| Section | 48px | 32px | 24px |
| Container | 16px (mobile), 24px (desktop) | - | - |

---

## Component Library

### Buttons

#### Variants

\`\`\`tsx
// Primary (Default)
<Button>Primary Action</Button>
// bg-primary, text-primary-foreground, hover:bg-primary/90

// Secondary
<Button variant="secondary">Secondary Action</Button>
// bg-secondary, text-secondary-foreground

// Outline
<Button variant="outline">Outline Action</Button>
// border-primary, text-primary, bg-transparent

// Destructive
<Button variant="destructive">Delete</Button>
// bg-destructive, text-destructive-foreground

// Ghost
<Button variant="ghost">Ghost Action</Button>
// transparent, hover:bg-accent
\`\`\`

#### Sizes

\`\`\`tsx
<Button size="sm">Small</Button>    // h-9, px-3, text-sm
<Button size="default">Medium</Button> // h-10, px-4, text-base
<Button size="lg">Large</Button>    // h-12, px-8, text-lg
<Button size="icon">Icon</Button>   // h-10, w-10 (square)
\`\`\`

#### States

- **Default**: Base styles
- **Hover**: Reduced opacity (90%)
- **Active**: Slightly darker
- **Disabled**: opacity-50, cursor-not-allowed
- **Loading**: Spinner icon, pointer-events-none

### Cards

\`\`\`tsx
<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card Description</CardDescription>
  </CardHeader>
  <CardContent>
    {/* Main content */}
  </CardContent>
  <CardFooter>
    {/* Actions */}
  </CardFooter>
</Card>
\`\`\`

**Styles**:
- Border: 1px solid border color
- Border-radius: 12px (--radius-lg)
- Background: white/card color
- Shadow: subtle on hover

### Inputs

\`\`\`tsx
<Input 
  type="text" 
  placeholder="Enter text..." 
/>
\`\`\`

**States**:
- Default: border-input
- Focus: ring-2 ring-ring, border-primary
- Error: border-destructive, text-destructive
- Disabled: opacity-50, cursor-not-allowed

### Badges

\`\`\`tsx
<Badge variant="default">Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="outline">Outline</Badge>
<Badge variant="destructive">Destructive</Badge>
\`\`\`

**Sizes**:
- Small: text-xs, px-2, py-0.5
- Medium: text-sm, px-2.5, py-0.5

### Alerts

\`\`\`tsx
<Alert>
  <Icon className="h-4 w-4" />
  <AlertTitle>Alert Title</AlertTitle>
  <AlertDescription>Alert description text</AlertDescription>
</Alert>
\`\`\`

**Variants**:
- Default: border-border
- Destructive: border-destructive/50, text-destructive

---

## Elevation System

### Shadow Tokens

\`\`\`css
--shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
--shadow-base: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
--shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
--shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
--shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
\`\`\`

### Usage

| Component | Elevation | Shadow |
|-----------|-----------|--------|
| Buttons | 0 | none |
| Cards | 1 | shadow-sm |
| Cards (Hover) | 2 | shadow-md |
| Modals | 4 | shadow-xl |
| Dropdowns | 3 | shadow-lg |
| Header | 1 | shadow-sm + backdrop-blur |

---

## Border Radius

\`\`\`css
--radius-sm: 8px;
--radius-md: 10px;
--radius-lg: 12px;
--radius-xl: 16px;
--radius-full: 9999px;
\`\`\`

### Usage

| Component | Radius |
|-----------|--------|
| Buttons | --radius-md (10px) |
| Inputs | --radius-md (10px) |
| Cards | --radius-lg (12px) |
| Badges | --radius-full (pill) |
| Avatars | --radius-full (circle) |

---

## Layout System

### Breakpoints

\`\`\`css
/* Mobile-first */
sm: 640px   /* Small tablets */
md: 768px   /* Tablets */
lg: 1024px  /* Laptops */
xl: 1280px  /* Desktops */
2xl: 1536px /* Large desktops */
\`\`\`

### Container

\`\`\`css
.container {
  width: 100%;
  max-width: 1280px;
  margin-left: auto;
  margin-right: auto;
  padding-left: 1rem;  /* 16px mobile */
  padding-right: 1rem;
}

@media (min-width: 768px) {
  .container {
    padding-left: 1.5rem;  /* 24px desktop */
    padding-right: 1.5rem;
  }
}
\`\`\`

### Grid System

\`\`\`css
/* Responsive Grid */
.grid {
  display: grid;
  gap: 1.5rem; /* 24px */
}

.grid-cols-1 { grid-template-columns: repeat(1, minmax(0, 1fr)); }
.grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }

/* Responsive Example */
.grid.sm:grid-cols-2.lg:grid-cols-3 {
  grid-template-columns: 1fr;
}

@media (min-width: 640px) {
  .grid.sm:grid-cols-2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .grid.lg:grid-cols-3 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
\`\`\`

---

## Iconography

### Icon Library
- **Lucide React**: Primary icon system
- **Size variants**: 16px (sm), 20px (md), 24px (lg)
- **Stroke width**: 2px (default)

### Icon Usage

\`\`\`tsx
import { Icon } from 'lucide-react'

// Default
<Icon className="h-5 w-5" />

// With color
<Icon className="h-5 w-5 text-primary" />

// In button
<Button>
  <Icon className="h-4 w-4 mr-2" />
  Button Text
</Button>
\`\`\`

---

## Accessibility

### WCAG 2.1 AA Compliance

#### Color Contrast
- **Normal text**: 4.5:1 minimum
- **Large text (18px+)**: 3:1 minimum
- **UI components**: 3:1 minimum

#### Interactive Elements
- **Tap targets**: Minimum 44x44px (mobile)
- **Click targets**: Minimum 24x24px (desktop)
- **Focus indicators**: 2px solid ring
- **Keyboard navigation**: Tab order, Enter/Space

#### Screen Readers
- Semantic HTML (header, nav, main, footer)
- ARIA labels on icons and buttons
- Alt text on all images
- Form labels associated with inputs

---

## Performance

### Asset Optimization
- **Images**: WebP format, lazy loading
- **Fonts**: Subset, preload critical fonts
- **CSS**: Tailwind purge, critical CSS inline
- **JS**: Code splitting, tree shaking

### Loading States
- **Skeleton screens**: Content-heavy pages
- **Spinners**: Inline actions
- **Progress indicators**: Multi-step processes

---

## CSS Custom Properties

\`\`\`css
:root {
  /* Colors */
  --primary: oklch(0.55 0.15 145);
  --secondary: oklch(0.45 0.18 230);
  --success: oklch(0.6 0.15 145);
  --destructive: oklch(0.55 0.22 25);
  --warning: oklch(0.75 0.15 85);
  --info: oklch(0.45 0.18 230);
  
  /* Spacing */
  --spacing-unit: 0.25rem; /* 4px */
  
  /* Typography */
  --font-sans: 'Inter', system-ui, sans-serif;
  --font-display: 'Space Grotesk', sans-serif;
  
  /* Radius */
  --radius: 0.75rem; /* 12px */
  
  /* Shadows */
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1);
}
\`\`\`

---

## Brand Guidelines

### Logo Usage
- **Minimum size**: 120px width
- **Clear space**: 16px on all sides
- **Color variations**: Full color, white, green
- **Placement**: Top left (header)

### Voice & Tone
- **Friendly**: Conversational, welcoming
- **Trustworthy**: Factual, transparent
- **Empowering**: Action-oriented, positive
- **Culturally Aware**: Bilingual (English + Krio)

### Messaging Principles
1. **Clear**: Simple language, no jargon
2. **Concise**: Get to the point quickly
3. **Helpful**: Actionable guidance
4. **Respectful**: Inclusive, accessible

---

**Document Version**: 1.0
**Last Updated**: March 2025
