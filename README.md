# 🌌 ASTRAYANA '26 - Galaxy-Themed Fest Website

A visually stunning, immersive college fest website with a cosmic/galaxy theme, featuring animated mascots, glassmorphism effects, and a signature glowing yellow path.

## ✨ Features

- **Galaxy Theme**: Deep blues, purples, blacks with neon accents (cyan, yellow, magenta)
- **Signature Yellow Path**: Animated cosmic path that flows across all pages
- **Robot Mascots**: ORBIT (EVE-inspired) and SCRAP (WALL-E inspired) appear throughout
- **Glassmorphism UI**: Frosted glass panels with backdrop blur
- **Smooth Animations**: Floating effects, pulsing glows, hover lifts
- **Fully Responsive**: Mobile-first design that looks great on all devices
- **No Backend Required**: All data is hardcoded for easy deployment

## 📁 Project Structure

```
astrayana-fest/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── CosmicButton.jsx    # Animated glassmorphism buttons
│   │   ├── CosmicPath.jsx      # SVG yellow path animations
│   │   ├── EventCard.jsx       # Event display cards with modal
│   │   ├── Footer.jsx          # Space-themed footer
│   │   ├── GlassCard.jsx       # Glassmorphism card wrapper
│   │   ├── Mascots.jsx         # ORBIT & SCRAP mascot components
│   │   ├── Navbar.jsx          # Sticky transparent navbar
│   │   ├── PassCard.jsx        # Pricing/pass cards
│   │   ├── SectionWrapper.jsx  # Page section wrapper
│   │   ├── SponsorCard.jsx     # Sponsor logo cards
│   │   └── StarField.jsx       # Animated star background
│   ├── data/                # Hardcoded dummy data
│   │   ├── events.js           # Event listings
│   │   ├── passes.js           # Pass/ticket pricing
│   │   ├── siteData.js         # Navigation, about, contact
│   │   └── sponsors.js         # Sponsor information
│   ├── pages/               # Page components
│   │   ├── LandingPage.jsx     # Homepage with hero section
│   │   ├── AboutPage.jsx       # About the fest
│   │   ├── EventsPage.jsx      # Event listings with filters
│   │   ├── PassesPage.jsx      # Pass/ticket pricing
│   │   ├── SponsorsPage.jsx    # Sponsor showcase
│   │   ├── ContactPage.jsx     # Contact form & info
│   │   ├── LoginPage.jsx       # Login UI (no backend)
│   │   └── SignupPage.jsx      # Signup UI (no backend)
│   ├── App.js               # Main app with routing
│   ├── index.js             # React entry point
│   └── index.css            # Tailwind + custom CSS
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Navigate to the project folder
```bash
cd astrayana-fest
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm start
```

4. Open http://localhost:3000 in your browser

### Build for Production

```bash
npm run build
```

## 🎨 Design System

### Colors
| Color | Hex | Usage |
|-------|-----|-------|
| Void (Background) | #050505 | Main background |
| Nebula | #1a1a2e | Gradients, overlays |
| Neon Yellow | #FFD700 | Primary accent, path |
| Neon Cyan | #00F0FF | CTAs, highlights |
| Neon Orange | #FFA500 | Path glow, warnings |

### Typography
- **Display Font**: Syncopate (futuristic, wide tracking)
- **Body Font**: Space Grotesk (readable, tech feel)
- **Accent Font**: Orbitron (monospace, numbers)

## 🤖 Mascots

### ORBIT (The Guide)
- EVE-inspired sleek robot
- Cyan glow effects
- Appears in hero sections, guides users

### SCRAP (The Builder)
- WALL-E inspired boxy robot
- Orange/yellow tones
- Appears in CTAs, footer

## 📱 Pages

1. **Landing Page** - Hero with countdown, stats, featured events
2. **About Page** - Story, mission, team, highlights
3. **Events Page** - Filterable event grid with modal details
4. **Passes Page** - Pricing cards, comparison table, FAQ
5. **Sponsors Page** - Tiered sponsor display, partnership info
6. **Contact Page** - Form, contact info, social links
7. **Login Page** - Holographic keypad style login
8. **Signup Page** - Multi-step registration form

## 📦 Dependencies

- react ^18.x - UI library
- react-router-dom ^6.x - Client-side routing
- tailwindcss ^4.x - Utility-first CSS

---

**Built with 💜 for the Cosmos**

*Astrayana '26 - Explore the Infinite*
