# SVREC Student Achievement Portal

A modern, professional Student Achievement & Career Portal for SVREC built with React.js, featuring student achievements, certifications, coding ranks, placements, internships, and more.

## 🎯 Project Overview

This is Phase 1: Frontend Only - a React-based web application that faithfully recreates the reference design with:

- **Modern UI/UX**: Professional, responsive interface matching the reference design exactly
- **9 Navigation Pages**: Home, Achievements, Certifications, Coding Ranks, Placements, Internships, Leaderboard, Gallery, Student Profile
- **3D Trophy Animation**: Continuous horizontal 3D rotation using CSS rotateY() and perspective
- **Mock Data Architecture**: Centralized data structure ready for future API integration
- **Fully Responsive**: Works seamlessly on desktop, laptop, tablet, and mobile devices

## 🚀 Features

### ✨ Landing Page
- Hero section with animated 3D rotating trophy
- Statistics cards (1200+ Achievements, 850+ Certifications, 500+ Coding Ranks, 300+ Placements, 250+ Internships)
- Four core values display
- Gradient backgrounds with smooth animations

### 📄 Main Pages
1. **Achievements** - Card-based achievement showcase
2. **Certifications** - Professional certification display
3. **Coding Ranks** - Coding platform performance metrics
4. **Placements** - Job placement records with company logos
5. **Internships** - Internship history table
6. **Leaderboard** - Points-based student ranking system
7. **Gallery** - Event and achievement photo gallery
8. **Student Profile** - Comprehensive individual student profiles

## 🛠️ Technology Stack

- **React.js** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **CSS3** - Styling with CSS variables
- **JavaScript (ES6+)** - Modern JavaScript

## 📁 Project Structure

```
src/
├── assets/
│   ├── images/
│   └── icons/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── StatCard.jsx
│   ├── AchievementCard.jsx
│   ├── CertificationCard.jsx
│   └── ... (other components)
├── pages/
│   ├── Home.jsx
│   ├── Achievements.jsx
│   ├── Certifications.jsx
│   ├── CodingRanks.jsx
│   ├── Placements.jsx
│   ├── Internships.jsx
│   ├── Leaderboard.jsx
│   ├── Gallery.jsx
│   └── StudentProfile.jsx
├── data/
│   └── mockData.js
├── styles/
│   ├── variables.css
│   ├── global.css
│   └── responsive.css
├── App.jsx
└── main.jsx
```

## 🎨 Design System

### Color Palette
- **Primary Blue**: #1e3a8a
- **Gold Accent**: #fbbf24
- **Dark Navy**: #0f172a
- **Background**: #ffffff, #f8fafc

### Typography
- **Font Family**: Inter, System Fonts
- **Heading Weights**: 700-800
- **Body Weight**: 400-600

### Spacing & Layout
- **Container Max Width**: 1280px
- **Grid Gaps**: 16px - 48px
- **Border Radius**: 8px - 24px

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portal
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

### Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 🎯 Key Features

### 3D Trophy Animation
The hero section features a **continuous horizontal 3D rotation** of the trophy using:
- CSS `@keyframes`
- `rotateY()` transformation
- `perspective` for 3D effect
- Smooth, professional animation without JavaScript

### Mock Data Structure
All data is centralized in `src/data/mockData.js`:
- `students` - Student information
- `achievements` - Achievement records
- `certifications` - Certification details
- `codingRanks` - Coding platform statistics
- `placements` - Placement information
- `internships` - Internship records
- `leaderboard` - Student rankings
- `gallery` - Event photos

This structure is designed to be easily replaced with API calls in future phases.

### Responsive Design
The application is fully responsive with breakpoints:
- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile Landscape**: 481px - 767px
- **Mobile Portrait**: 480px and below

## 📱 Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Home | Landing page with hero and statistics |
| `/achievements` | Achievements | Achievement showcase |
| `/certifications` | Certifications | Certification display |
| `/coding-ranks` | CodingRanks | Coding performance metrics |
| `/placements` | Placements | Job placement records |
| `/internships` | Internships | Internship history |
| `/leaderboard` | Leaderboard | Student rankings |
| `/gallery` | Gallery | Event photo gallery |
| `/student-profile` | StudentProfile | Individual student profile |

## 🎨 Component Reusability

Components are designed to accept data through props:

```jsx
<AchievementCard achievement={achievementData} />
<CertificationCard certification={certData} />
<StatCard icon="🎓" number="1200+" label="Achievements" />
```

## 🔄 Future Backend Integration

The application is structured for easy backend integration:

```
React (Frontend)
    ↓
REST API
    ↓
Node.js + Express
    ↓
MongoDB
```

To integrate:
1. Replace mock data imports with API calls
2. Use fetch/axios in components
3. Add loading and error states
4. Implement authentication if needed

## 🌟 Design Fidelity

This application **faithfully recreates the reference design** with:
- Exact color matching
- Typography consistency
- Spacing and alignment precision
- Visual hierarchy preservation
- Animation accuracy
- Professional polish

## 📝 Development Guidelines

### Adding New Features
1. Create components in `src/components/`
2. Add pages in `src/pages/`
3. Update routes in `App.jsx`
4. Follow existing naming conventions
5. Use CSS variables from `variables.css`

### Code Style
- Use functional components with hooks
- Follow component-per-file structure
- Use meaningful variable names
- Add comments for complex logic
- Keep components modular and reusable

## 🐛 Known Issues

None at this time. The application runs error-free with all features implemented.

## 📄 License

This project is developed for SVREC (Sri Venkateswara Engineering College).

## 👥 Contributors

Built as a comprehensive student achievement portal for SVREC.

## 🙏 Acknowledgments

- SVREC for the project requirements
- Reference design specifications
- React and Vite communities

---

**Version**: 1.0.0 (Phase 1 - Frontend Only)  
**Last Updated**: August 20, 2026  
**Status**: Production Ready ✅
