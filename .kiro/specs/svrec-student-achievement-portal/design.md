# Design Document

## Overview

The SVREC Student Achievement Portal is a premium, modern React.js web application built with Vite as the build tool. The application showcases student achievements, certifications, coding platform rankings, job placements, internships, and career progression in a visually stunning and professionally designed interface.

This is a **frontend-only** Phase 1 implementation using mock data, with architecture designed to facilitate future backend integration. The design emphasizes premium visual quality, smooth interactions, professional typography, and a cohesive design system powered by CSS custom properties.

### Design Philosophy

- **Premium First**: Professional, polished UI that rivals enterprise SaaS products
- **Academic Excellence**: Visual language that reflects achievement, success, and institutional pride
- **Component-Driven**: Modular, reusable React components with clear separation of concerns
- **Performance-Focused**: Smooth 60fps animations, optimized CSS, and minimal re-renders
- **Future-Ready**: Architecture that supports seamless backend API integration

### Technology Stack

- **Framework**: React 18 with functional components and hooks
- **Build Tool**: Vite (fast HMR, optimized builds)
- **Routing**: React Router v6 for client-side navigation
- **Styling**: Pure CSS with CSS custom properties (no CSS frameworks)
- **Icons**: lucide-react (lightweight, consistent, professionally designed)
- **Data**: Centralized mock data in JavaScript modules

---

## Architecture

### Component Hierarchy

```
App
├── Navbar (global navigation)
├── Routes
│   ├── Home
│   │   └── Hero
│   │       ├── Trophy Animation
│   │       ├── Statistics Showcase
│   │       └── Core Values Grid
│   ├── Achievements
│   │   └── AchievementCard (repeated)
│   ├── Certifications
│   │   └── CertificationCard (repeated)
│   ├── CodingRanks
│   │   └── CodingRankCard (repeated)
│   ├── Placements
│   │   └── PlacementCard (repeated)
│   ├── Internships
│   │   └── InternshipCard (repeated)
│   ├── Leaderboard
│   │   └── LeaderboardTable
│   ├── Gallery
│   │   └── GalleryCard (repeated)
│   └── StudentProfile
│       ├── Profile Header
│       ├── Achievements Grid
│       ├── Certifications List
│       └── Coding Statistics
```

### Folder Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx
│   ├── Navbar.css
│   ├── Hero.jsx
│   ├── Hero.css
│   ├── AchievementCard.jsx
│   ├── AchievementCard.css
│   ├── CertificationCard.jsx
│   ├── CertificationCard.css
│   ├── StatCard.jsx
│   └── StatCard.css
├── pages/               # Page-level components (routes)
│   ├── Home.jsx
│   ├── Home.css
│   ├── Achievements.jsx
│   ├── Achievements.css
│   ├── Certifications.jsx
│   ├── CodingRanks.jsx
│   ├── Placements.jsx
│   ├── Internships.jsx
│   ├── Leaderboard.jsx
│   ├── Gallery.jsx
│   └── StudentProfile.jsx
├── data/                # Mock data layer
│   └── mockData.js
├── styles/              # Global styles and design system
│   ├── variables.css    # CSS custom properties (design tokens)
│   ├── global.css       # Base styles and resets
│   └── responsive.css   # Media queries and responsive utilities
├── assets/              # Static assets
│   ├── images/
│   └── icons/
├── App.jsx              # Root component with routing
├── App.css
├── main.jsx             # Entry point
└── index.css
```

---

## Components and Interfaces

### Global Components

#### Navbar Component

**Purpose**: Premium navigation bar with logo, navigation links, and mobile menu

**Props**: None (uses React Router's `useLocation` hook)

**Features**:
- Premium logo with Award icon and two-line branding ("SVREC" + "Achievements")
- Desktop navigation with 9 links (Home, Achievements, Certifications, Coding Ranks, Placements, Internships, Leaderboard, Gallery)
- Profile CTA button (Student Profile)
- Mobile hamburger menu with overlay and slide-in drawer
- Active state indicator on current page
- Smooth transitions and hover states

**Styling**:
- Fixed position (sticky navbar)
- Backdrop blur for glassmorphism effect
- Navy-to-white gradient background
- Gold accent for active states
- Responsive breakpoints at 768px

**Implementation Notes**:
- Uses lucide-react icons (Menu, X, Award)
- Mobile menu state managed with `useState`
- Active route detection with `useLocation()`

#### Hero Component

**Purpose**: Premium landing section with animated trophy, statistics, and core values

**Props**: None (stateless presentation)

**Structure**:
1. **Main Hero Section**:
   - Left: Premium typography with gradient gold headline, description, CTA buttons, mini stats
   - Right: Large 3D rotating trophy with atmospheric effects, glows, particles, and dynamic shadow
   
2. **Statistics Showcase Section**:
   - 5 premium stat cards in a responsive grid
   - Each card: icon, large number, label, description
   - Stats: 1200+ Achievements, 850+ Certifications, 500+ Coding Ranks, 300+ Placements, 250+ Internships
   
3. **Core Values Section**:
   - 4 value cards in a responsive grid
   - Each card: circular icon, title, description
   - Values: Recognize Achievements, Track & Showcase Progress, Inspire & Motivate Peers, Build Strong College Profile

**Trophy Animation**:
- **CRITICAL**: Uses CSS @keyframes with `rotateY()` for 3D horizontal rotation
- **NOT 2D rotate()**: Must be 3D rotation appearing as physical object spinning
- Continuous, smooth, professional animation
- Perspective: 1200px on parent container
- Animation duration: 20s linear infinite
- Keyframes: `0% { transform: rotateY(0deg); }` to `100% { transform: rotateY(360deg); }`
- Atmospheric effects: glows, rays, floating particles, dynamic shadow

**Styling**:
- Multi-layer background system: gradient base, radial blue, radial gold, grid pattern, light rays
- Premium shadows, glassmorphism, gradient text effects
- Responsive grid layouts
- Smooth transitions and hover effects

#### AchievementCard Component

**Purpose**: Display individual achievement with premium card design

**Props**:
```javascript
achievement: {
  id: number,
  studentName: string,
  title: string,
  category: string,
  organization: string,
  date: string,
  level: string,
  description: string,
  image: string (URL)
}
```

**Styling**:
- Premium card with subtle shadow (`--shadow-card`)
- Hover elevation effect (`--shadow-card-hover`)
- Border radius: `--radius-xl` (16px)
- Image at top with overlay gradient
- Content padding: `--spacing-lg`
- Category badge with gold accent
- Smooth transitions (250ms)

#### CertificationCard Component

**Purpose**: Display certification details with issuing organization

**Props**:
```javascript
certification: {
  id: number,
  studentName: string,
  certificationName: string,
  issuingOrganization: string,
  category: string,
  issueDate: string,
  expiryDate: string (optional),
  credentialId: string,
  image: string (URL)
}
```

**Styling**:
- Similar to AchievementCard with premium elevation
- Organization logo/icon placeholder
- Credential ID displayed in monospace font
- Expiry date handling (if applicable)
- Category badge with color coding

### Page Components

#### Home Page

**Purpose**: Landing page with Hero component and introductory content

**Composition**:
- Hero component (full-width)
- Info section with centered heading about the platform

**Styling**:
- No page padding/margin (Hero is full-bleed)
- Info section with container constraints
- Premium typography for section heading

#### Achievements Page

**Purpose**: Display all achievements in a responsive grid

**Data Source**: `achievements` from mockData.js

**Layout**:
- Premium page header with badge, title, subtitle, background gradient and pattern
- Responsive grid: 3 columns desktop, 2 tablets, 1 mobile
- Grid gap: `--spacing-xl` (32px)
- Each achievement rendered with `AchievementCard`

**Styling Pattern** (Premium Page Header):
```css
.page-header-premium {
  position: relative;
  padding: 80px 0 60px;
  background: linear-gradient(to bottom, var(--bg-dark), var(--bg-dark-lighter));
  overflow: hidden;
}

.header-background {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.header-gradient {
  /* Radial gradients with blue and gold */
}

.header-pattern {
  /* Dot grid pattern overlay */
}

.header-content {
  position: relative;
  z-index: 1;
  text-align: center;
  color: var(--text-white);
}

.header-badge {
  /* Small badge with icon, inline-flex, gold accent */
}

.page-title-large {
  font-size: var(--font-size-5xl);
  font-weight: var(--font-weight-black);
  margin-top: var(--spacing-lg);
}

.page-subtitle-large {
  font-size: var(--font-size-lg);
  color: var(--text-white-muted);
  margin-top: var(--spacing-md);
}
```

#### Certifications Page

**Purpose**: Display all certifications in a responsive grid

**Data Source**: `certifications` from mockData.js

**Layout**:
- Premium page header (same pattern as Achievements)
- Responsive grid with `CertificationCard` components
- Grid columns: 3 / 2 / 1 (desktop / tablet / mobile)

#### Coding Ranks Page

**Purpose**: Display coding platform rankings and statistics

**Data Source**: `codingRanks` from mockData.js

**Layout**:
- Premium page header with coding-themed badge icon
- Responsive grid of CodingRankCard components
- Each card shows: platform logo, username, problems solved, rating, rank, percentile, contests, badges

**Card Features**:
- Platform branding (LeetCode, CodeChef, Codeforces, HackerRank, GeeksforGeeks)
- Color-coded platform icons
- Rating with star/badge visual
- Progress bars or metric visualizations
- Link to platform profile

#### Placements Page

**Purpose**: Display job placement records with company branding

**Data Source**: `placements` from mockData.js

**Layout**:
- Premium page header
- Responsive grid of PlacementCard components
- Each card shows: company logo, company name, student name, role, package (highlighted), department, year, location

**Card Features**:
- Company logo/avatar
- Package amount with gold accent (highest priority info)
- Premium card styling with hover elevation
- Badge for offer type (Full-time, Internship-PPO, etc.)

#### Internships Page ✅ COMPLETE (Premium Design)

**Purpose**: Display internship experiences with featured showcase

**Data Source**: `internships` from mockData.js

**Layout**:
1. Premium page header (dark gradient background, badge, title, subtitle)
2. Featured Internship Section:
   - Large showcase card for first internship
   - Two-column layout: left (company logo, role, student info), right (details grid, skills)
   - Premium card with extra elevation
3. All Internships Grid:
   - Remaining internships in responsive grid (3 / 2 / 1 columns)
   - Each card: header (company badge + status), body (role, company, student, details), footer (action button)

**Card Features**:
- Status badges (Completed, Ongoing, Upcoming)
- Student avatars with initials
- Detail items with icons (Calendar, MapPin, DollarSign)
- Stipend and duration highlighted
- Smooth hover effects and transitions

**Styling**:
- Premium elevation with `--shadow-card` and `--shadow-card-hover`
- Icon integration with lucide-react (Briefcase, Calendar, MapPin, DollarSign, Award, ArrowRight)
- Gold accent for featured content
- Glassmorphism effects on badges

#### Leaderboard Page

**Purpose**: Display ranked student profiles in a table/list

**Data Source**: `leaderboard` from mockData.js

**Layout**:
- Premium page header
- Responsive table or card list
- Columns: Rank, Profile Image, Student Name, Total Points, Achievements Count, Coding Score, Certifications, Department, Year

**Features**:
- Top 3 ranks with special styling (gold, silver, bronze accents)
- Profile images/avatars
- Sortable columns (future enhancement)
- Hover effects on rows
- Responsive transformation to cards on mobile

**Styling**:
- Premium table with alternating row colors
- Sticky header on scroll
- Badge for top performers
- Smooth transitions

#### Gallery Page

**Purpose**: Display event and achievement photos in a visual grid

**Data Source**: `gallery` from mockData.js

**Layout**:
- Premium page header
- Masonry or equal-height responsive grid
- Each card: image, overlay with title and event info on hover

**Card Features**:
- Image with aspect ratio preservation
- Overlay gradient on hover
- Event name, date, category
- Smooth scale/zoom effect on hover
- Modal/lightbox for full view (future enhancement)

**Grid Pattern**:
- CSS Grid with auto-fit and minmax
- Gap: `--spacing-lg`
- Cards: 4 / 3 / 2 / 1 columns (xl / lg / md / sm)

#### Student Profile Page

**Purpose**: Comprehensive individual student profile with all data

**Data Source**: Multiple sources from mockData.js (students, achievements, certifications, codingRanks, placements, internships)

**Layout**:
1. Profile Header:
   - Large profile image/avatar
   - Student name, ID, department, year, batch
   - Contact info (email, phone)
   - CGPA with visual indicator
   
2. Statistics Overview:
   - Mini stat cards: Total Achievements, Certifications, Coding Contests, Placements, Internships
   
3. Tabbed Sections or Scrollable Sections:
   - Achievements (grid of AchievementCard)
   - Certifications (grid of CertificationCard)
   - Coding Statistics (table or cards)
   - Skills (badge cloud)

**Styling**:
- Premium header with gradient background
- Two-column layout: sidebar (profile info) + main content area
- Responsive stacking on mobile
- Smooth section transitions

---

## Data Models

### Mock Data Structure

All mock data is exported from `src/data/mockData.js` as JavaScript arrays. Each data type follows a consistent structure:

#### Students

```javascript
{
  id: number,                  // Unique identifier
  name: string,                // Full name
  studentId: string,           // University ID (e.g., "20CS101")
  department: string,          // Department name
  year: string,                // "Final Year", "Pre-Final Year"
  batch: string,               // "2020-2024"
  image: string,               // Profile image URL (ui-avatars.com)
  email: string,               // College email
  phone: string,               // Contact number
  cgpa: string                 // CGPA as string
}
```

#### Achievements

```javascript
{
  id: number,
  studentId: number,           // Foreign key to students
  studentName: string,
  title: string,               // Achievement title
  category: string,            // "National Hackathon", "Research Publication", etc.
  organization: string,        // Issuing organization
  date: string,                // "March 2024"
  year: string,                // "2024"
  level: string,               // "National", "International"
  description: string,         // Detailed description
  image: string                // Event/achievement image URL
}
```

#### Certifications

```javascript
{
  id: number,
  studentId: number,
  studentName: string,
  certificationName: string,   // Full certification name
  issuingOrganization: string, // "Amazon Web Services (AWS)", "Google Cloud"
  category: string,            // "Cloud Computing", "Data Engineering"
  issueDate: string,           // "January 2024"
  expiryDate: string,          // Optional, "January 2027" or undefined
  credentialId: string,        // Verification ID
  image: string                // Certification badge/logo URL
}
```

#### Coding Ranks

```javascript
{
  id: number,
  studentId: number,
  studentName: string,
  platform: string,            // "LeetCode", "CodeChef", "Codeforces", "HackerRank", "GeeksforGeeks"
  username: string,            // Platform username
  problemsSolved: number,      // Total problems solved
  rating: number,              // Platform rating
  rank: string,                // "Guardian", "6 Star", "Candidate Master"
  percentile: string,          // "Top 5%"
  contests: number,            // Contests participated
  badges: number,              // Badges earned
  profileLink: string          // URL to platform profile
}
```

#### Placements

```javascript
{
  id: number,
  studentId: number,
  studentName: string,
  company: string,             // Company name
  role: string,                // Job title
  package: string,             // "₹44 LPA" (display format)
  packageValue: number,        // 44 (for sorting)
  placementYear: string,       // "2024"
  department: string,          // "CSE", "ECE", "ME", "IT"
  offerType: string,           // "Full-time", "Internship-PPO"
  location: string,            // "Hyderabad", "Bangalore"
  logo: string                 // Company logo URL
}
```

#### Internships

```javascript
{
  id: number,
  studentId: number,
  studentName: string,
  company: string,
  role: string,
  duration: string,            // "3 months"
  internshipType: string,      // "Summer Internship", "Industrial Internship"
  startDate: string,           // "May 2023"
  endDate: string,             // "August 2023"
  status: string,              // "Completed", "Ongoing", "Upcoming"
  stipend: string,             // "₹1,20,000/month"
  location: string
}
```

#### Leaderboard

```javascript
{
  id: number,
  rank: number,                // Position in leaderboard
  studentId: number,
  studentName: string,
  profileImage: string,
  totalPoints: number,         // Overall score
  achievementsCount: number,
  codingScore: number,         // Best coding rating
  certifications: number,      // Certification count
  department: string,
  year: string,
  cgpa: string
}
```

#### Gallery

```javascript
{
  id: number,
  title: string,               // Photo/event title
  eventName: string,
  date: string,                // "March 2024"
  category: string,            // "National Hackathon", "Placement Drive"
  image: string                // Event photo URL
}
```

### Helper Functions

The mockData.js file exports helper functions for data retrieval:

```javascript
// Get single student by ID
getStudentById(id: number): Student | undefined

// Get all achievements for a student
getAchievementsByStudentId(studentId: number): Achievement[]

// Get all certifications for a student
getCertificationsByStudentId(studentId: number): Certification[]

// Get all coding ranks for a student
getCodingRanksByStudentId(studentId: number): CodingRank[]

// Get all placements for a student
getPlacementsByStudentId(studentId: number): Placement[]

// Get all internships for a student
getInternshipsByStudentId(studentId: number): Internship[]
```

### Future Backend Integration

The data model is designed to align with typical REST API response formats. Future integration steps:

1. Create API service layer in `src/services/api.js`
2. Replace imports from `mockData.js` with API calls
3. Add loading states and error handling to components
4. Implement React Query or similar for caching and state management
5. No component prop changes required (same data structure)

---

## Design System

### CSS Custom Properties (Design Tokens)

All design values are defined in `src/styles/variables.css` as CSS custom properties on the `:root` element.

#### Color System

**Primary Colors** (Professional Blue Palette):
```css
--primary-blue: #1e3a8a;
--primary-blue-dark: #1e293b;
--primary-blue-darker: #0f172a;
--primary-blue-light: #3b82f6;
--primary-blue-lighter: #60a5fa;
--navy-900: #0c1420;
--navy-800: #0f172a;
--navy-700: #1e293b;
--navy-600: #334155;
```

**Accent Colors** (Premium Gold):
```css
--gold: #f59e0b;
--gold-light: #fbbf24;
--gold-lighter: #fcd34d;
--gold-dark: #d97706;
--gold-darker: #b45309;
```

**Background System** (Layered Depth):
```css
--bg-primary: #ffffff;
--bg-secondary: #f8fafc;
--bg-tertiary: #f1f5f9;
--bg-dark: #0f172a;
--bg-dark-lighter: #1e293b;
--bg-card: #ffffff;
--bg-card-hover: #fafbfc;
--bg-glass: rgba(255, 255, 255, 0.7);
--bg-glass-dark: rgba(15, 23, 42, 0.8);
```

**Text Hierarchy**:
```css
--text-primary: #0f172a;
--text-secondary: #475569;
--text-tertiary: #64748b;
--text-muted: #94a3b8;
--text-white: #ffffff;
--text-white-secondary: rgba(255, 255, 255, 0.9);
--text-white-muted: rgba(255, 255, 255, 0.7);
--text-gold: #f59e0b;
```

**Border System**:
```css
--border-light: #e2e8f0;
--border-medium: #cbd5e1;
--border-dark: #94a3b8;
--border-primary: #3b82f6;
--border-gold: #f59e0b;
```

#### Typography

**Font Families**:
```css
--font-primary: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
--font-heading: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-mono: 'Fira Code', 'Consolas', 'Monaco', monospace;
```

**Font Sizes** (Type Scale):
```css
--font-size-xs: 0.75rem;      /* 12px */
--font-size-sm: 0.875rem;     /* 14px */
--font-size-base: 1rem;       /* 16px */
--font-size-lg: 1.125rem;     /* 18px */
--font-size-xl: 1.25rem;      /* 20px */
--font-size-2xl: 1.5rem;      /* 24px */
--font-size-3xl: 1.875rem;    /* 30px */
--font-size-4xl: 2.25rem;     /* 36px */
--font-size-5xl: 3rem;        /* 48px */
--font-size-6xl: 3.75rem;     /* 60px */
```

**Font Weights**:
```css
--font-weight-normal: 400;
--font-weight-medium: 500;
--font-weight-semibold: 600;
--font-weight-bold: 700;
--font-weight-extrabold: 800;
--font-weight-black: 900;
```

**Line Heights**:
```css
--line-height-tight: 1.2;
--line-height-snug: 1.375;
--line-height-normal: 1.5;
--line-height-relaxed: 1.625;
--line-height-loose: 2;
```

#### Spacing

**Spacing Scale**:
```css
--spacing-xs: 0.25rem;    /* 4px */
--spacing-sm: 0.5rem;     /* 8px */
--spacing-md: 1rem;       /* 16px */
--spacing-lg: 1.5rem;     /* 24px */
--spacing-xl: 2rem;       /* 32px */
--spacing-2xl: 3rem;      /* 48px */
--spacing-3xl: 4rem;      /* 64px */
--spacing-4xl: 6rem;      /* 96px */
--spacing-5xl: 8rem;      /* 128px */
```

#### Border Radius

```css
--radius-sm: 0.375rem;    /* 6px */
--radius-md: 0.5rem;      /* 8px */
--radius-lg: 0.75rem;     /* 12px */
--radius-xl: 1rem;        /* 16px */
--radius-2xl: 1.25rem;    /* 20px */
--radius-3xl: 1.5rem;     /* 24px */
--radius-full: 9999px;
```

#### Shadows (Professional Depth)

**Standard Shadows**:
```css
--shadow-xs: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
--shadow-sm: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1);
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1);
--shadow-2xl: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
--shadow-inner: inset 0 2px 4px 0 rgba(0, 0, 0, 0.05);
```

**Card Shadows** (Premium Elevation):
```css
--shadow-card: 0 1px 3px 0 rgba(0, 0, 0, 0.08), 0 1px 2px -1px rgba(0, 0, 0, 0.08);
--shadow-card-hover: 0 10px 20px -5px rgba(0, 0, 0, 0.12), 0 4px 6px -4px rgba(0, 0, 0, 0.12);
--shadow-card-active: 0 20px 30px -8px rgba(0, 0, 0, 0.15), 0 8px 12px -6px rgba(0, 0, 0, 0.15);
```

#### Transitions

```css
--transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
--transition-base: 250ms cubic-bezier(0.4, 0, 0.2, 1);
--transition-slow: 350ms cubic-bezier(0.4, 0, 0.2, 1);
--transition-slowest: 500ms cubic-bezier(0.4, 0, 0.2, 1);
```

#### Z-Index Layers

```css
--z-base: 0;
--z-dropdown: 1000;
--z-sticky: 1020;
--z-fixed: 1030;
--z-modal-backdrop: 1040;
--z-modal: 1050;
--z-popover: 1060;
--z-tooltip: 1070;
```

#### Blur Effects

```css
--blur-sm: 4px;
--blur-md: 8px;
--blur-lg: 16px;
--blur-xl: 24px;
```

### Global Styles

`src/styles/global.css` provides:
- CSS reset and normalization
- Base HTML element styles
- Typography defaults
- Container utilities
- Common layout patterns

`src/styles/responsive.css` provides:
- Breakpoint definitions
- Responsive utilities
- Mobile-first media queries

### Responsive Breakpoints

```css
/* Mobile First Approach */
/* Base: 0-639px (mobile) */

@media (min-width: 640px) { /* sm: tablets */ }
@media (min-width: 768px) { /* md: small laptops */ }
@media (min-width: 1024px) { /* lg: desktops */ }
@media (min-width: 1280px) { /* xl: large desktops */ }
@media (min-width: 1536px) { /* 2xl: ultra-wide */ }
```

---

## Error Handling

### Client-Side Error Boundaries

Implement React Error Boundaries at strategic levels:

1. **Root Level**: Catch catastrophic errors, display fallback UI
2. **Page Level**: Isolate page errors without crashing entire app
3. **Component Level**: For complex components (Hero, Leaderboard)

**Error Boundary Component**:
```javascript
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback error={this.state.error} />;
    }
    return this.props.children;
  }
}
```

### Data Loading States

For future API integration:

**Loading State**:
```javascript
if (loading) return <LoadingSpinner />;
```

**Error State**:
```javascript
if (error) return <ErrorMessage message={error.message} />;
```

**Empty State**:
```javascript
if (data.length === 0) return <EmptyState message="No achievements found" />;
```

### Graceful Degradation

- **Missing Images**: Use placeholder or UI avatars
- **Missing Data Fields**: Display "-" or "Not available"
- **Network Errors**: Retry button with friendly message
- **Invalid Routes**: 404 page with navigation back to home

---

## Testing Strategy

Since this is a Phase 1 frontend-only implementation focused on UI and mock data, **property-based testing is not applicable**. The testing strategy focuses on:

### Unit Testing

**Component Tests** (Example with React Testing Library):
```javascript
// Test: Navbar renders all navigation links
// Test: Navbar highlights active route
// Test: Mobile menu opens and closes
// Test: AchievementCard displays all props correctly
// Test: Hero trophy animation is present
```

**Data Tests**:
```javascript
// Test: mockData exports expected arrays
// Test: Helper functions return correct filtered data
// Test: Data structures match expected shape
```

### Integration Testing

**Page Rendering Tests**:
```javascript
// Test: Achievements page renders all achievement cards
// Test: Leaderboard page displays sorted student data
// Test: Student Profile page fetches and displays all related data
```

**Navigation Tests**:
```javascript
// Test: Clicking nav link navigates to correct page
// Test: Browser back button works correctly
// Test: Direct URL navigation loads correct page
```

### Visual Regression Testing

Use tools like **Chromatic** or **Percy** for:
- Snapshot testing of all pages
- Responsive layout verification
- Cross-browser consistency
- Animation and transition checks

### Manual Testing Checklist

- **Trophy Animation**: Verify 3D rotateY animation is smooth and continuous
- **Responsive Design**: Test all breakpoints (320px, 640px, 768px, 1024px, 1280px+)
- **Hover States**: Verify all interactive elements have smooth transitions
- **Mobile Menu**: Test open/close, overlay click, navigation
- **Typography**: Verify all text is readable and hierarchy is clear
- **Color Contrast**: Ensure WCAG AA compliance for all text
- **Performance**: Check for 60fps animations, no layout shifts

### Future Backend Testing

When backend is integrated:
- API integration tests with mock server
- Error handling tests (network failures, 404s, 500s)
- Loading state tests
- Authentication and authorization tests (if added)

---

## Performance Optimization

### Current Optimizations

1. **Vite Build Tool**: Fast HMR, optimized production builds, code splitting
2. **CSS Custom Properties**: Single source of truth, no CSS-in-JS overhead
3. **Pure CSS Animations**: GPU-accelerated transforms, no JavaScript animation libraries
4. **Optimized Images**: Use appropriate image formats and sizes (future: WebP, lazy loading)
5. **Component Splitting**: Code split by route with React.lazy() and Suspense

### Recommended Future Optimizations

1. **Image Optimization**:
   - Convert to WebP format
   - Implement lazy loading with Intersection Observer
   - Use responsive image srcsets
   - Compress images with tools like TinyPNG

2. **Code Splitting**:
   ```javascript
   const Achievements = lazy(() => import('./pages/Achievements'));
   const Leaderboard = lazy(() => import('./pages/Leaderboard'));
   ```

3. **Memoization**:
   - Use `React.memo()` for expensive components
   - Use `useMemo()` for expensive calculations
   - Use `useCallback()` for event handlers passed to children

4. **Virtual Scrolling**:
   - For long lists (Leaderboard, Achievements) use `react-window` or `react-virtual`

5. **Bundle Analysis**:
   - Run `npm run build` and analyze bundle size
   - Use `vite-plugin-visualizer` to identify large dependencies

6. **Caching Strategy** (for future backend):
   - Implement React Query or SWR for data caching
   - Set appropriate stale times and cache invalidation

---

## Accessibility

### Semantic HTML

- Use `<nav>`, `<main>`, `<section>`, `<article>`, `<header>`, `<footer>`
- Use `<button>` for interactive elements (not `<div>`)
- Use `<a>` for navigation links

### ARIA Attributes

```javascript
// Mobile menu toggle
<button
  aria-label="Toggle navigation menu"
  aria-expanded={isMobileMenuOpen}
  onClick={toggleMobileMenu}
>
```

```javascript
// Card with link
<article
  role="article"
  aria-labelledby={`achievement-title-${id}`}
>
  <h3 id={`achievement-title-${id}`}>{title}</h3>
</article>
```

### Keyboard Navigation

- All interactive elements focusable with Tab
- Focus visible styles (outline)
- Escape key closes mobile menu and modals
- Enter key activates buttons and links

### Color Contrast

- Text meets WCAG AA standards (4.5:1 for normal text, 3:1 for large text)
- Gold accent on dark backgrounds has sufficient contrast
- Link colors are distinguishable from body text

### Screen Reader Support

- Alt text for all images
- Descriptive link text (avoid "click here")
- ARIA labels for icon-only buttons
- Skip to main content link (future enhancement)

---

## Deployment

### Build Process

```bash
# Development
npm run dev

# Production build
npm run build

# Preview production build locally
npm run preview
```

### Build Output

Vite generates optimized production files in `/dist`:
- Minified JavaScript bundles
- Optimized CSS files
- Static assets with hashed filenames
- index.html entry point

### Hosting Options

**Recommended Platforms** (static hosting):
1. **Vercel**: Automatic deployments from Git, CDN, serverless functions
2. **Netlify**: Similar to Vercel, easy custom domains
3. **GitHub Pages**: Free hosting for public repos
4. **AWS S3 + CloudFront**: Scalable, custom domain, HTTPS
5. **Azure Static Web Apps**: Integrated with Azure services

**Deployment Steps** (Vercel example):
1. Connect GitHub repository to Vercel
2. Configure build settings:
   - Build command: `npm run build`
   - Output directory: `dist`
3. Deploy (automatic on Git push to main branch)

### Environment Variables

For future backend integration:

```bash
# .env.production
VITE_API_BASE_URL=https://api.svrec.edu.in
VITE_CDN_URL=https://cdn.svrec.edu.in
```

Access in code:
```javascript
const API_URL = import.meta.env.VITE_API_BASE_URL;
```

---

## Future Enhancements

### Phase 2: Backend Integration

1. **API Development**:
   - REST or GraphQL API
   - Authentication and authorization
   - Admin panel for data management
   
2. **Database**:
   - PostgreSQL or MongoDB
   - Schema matching current data models
   - Migration from mock data

3. **State Management**:
   - React Query for server state
   - Zustand or Context API for client state

### Phase 3: Advanced Features

1. **Search and Filtering**:
   - Full-text search across all content
   - Filter by department, year, category
   - Sort by date, rating, package

2. **User Authentication**:
   - Student login
   - Admin login
   - Role-based permissions

3. **Interactive Features**:
   - Like/bookmark achievements
   - Comment system
   - Share on social media

4. **Analytics**:
   - Dashboard with charts (Chart.js or Recharts)
   - Trends over time
   - Department comparisons

5. **Admin Panel**:
   - CRUD operations for all data types
   - Upload images
   - Manage users

### Phase 4: Advanced UX

1. **Progressive Web App (PWA)**:
   - Service worker for offline support
   - Install prompt
   - Push notifications

2. **Dark Mode**:
   - Toggle switch
   - Persist preference
   - Automatic based on system preference

3. **Internationalization (i18n)**:
   - Multi-language support
   - RTL layout support

4. **Advanced Animations**:
   - Framer Motion for complex animations
   - Scroll-triggered animations (GSAP or Framer Motion)
   - Page transitions

---

## Conclusion

This design document provides a comprehensive blueprint for the SVREC Student Achievement Portal. The current implementation reflects a premium, professional design system with modular components, a clean architecture, and a focus on visual excellence.

The Internships page serves as the gold standard for the premium design pattern that should be applied to all remaining pages. The design is built to scale, with clear patterns for future backend integration and feature additions.

**Key Design Principles**:
- Premium visual quality with professional polish
- Component-driven architecture for reusability
- CSS custom properties for consistent design system
- Responsive and accessible by default
- Performance-optimized with smooth animations
- Future-ready for backend integration

**Current Status**:
- ✅ Design system complete (variables.css, global.css, responsive.css)
- ✅ Navbar component complete with premium styling
- ✅ Hero component complete with 3D rotating trophy
- ✅ Internships page complete with premium design
- ✅ Mock data complete with realistic dummy data
- 🔄 Remaining pages need premium rebuild following Internships pattern
