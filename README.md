# 🌌 MERAZ '26 - College Fest Website

**Theme: Astrayana - From Campus to Cosmos**

A visually stunning, immersive college techno-cultural fest website with a cosmic/galaxy theme. Features animated mascots, glassmorphism effects, a signature glowing yellow cosmic path, and a complete event management system with user authentication.

![MERAZ 2026](https://img.shields.io/badge/MERAZ-2026-FFD700?style=for-the-badge&labelColor=050505)
![React](https://img.shields.io/badge/React-19.x-00F0FF?style=for-the-badge&labelColor=050505)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-FF00FF?style=for-the-badge&labelColor=050505)

## ✨ Features

### 🎨 Visual Design
- **Galaxy Theme**: Deep blues, purples, blacks with neon accents (cyan, yellow, magenta)
- **Signature Yellow Path**: Animated cosmic path that flows across all pages
- **Robot Mascots**: ORBIT (EVE-inspired) and SCRAP (WALL-E inspired) appear throughout
- **Glassmorphism UI**: Frosted glass panels with backdrop blur
- **Smooth Animations**: Floating effects, pulsing glows, hover lifts
- **Fully Responsive**: Mobile-first design that looks great on all devices
- **Star Field Background**: Dynamic animated starfield across all pages

### 🔐 Authentication System
- **User Registration**: Sign up with name, email, phone, college, and password
- **User Login**: Secure login with email and password
- **Persistent Sessions**: User data stored in browser localStorage
- **Profile Management**: View and manage your account details

### 🎪 Event Management
- **Browse Events**: Explore all fest events with category filters
- **Event Registration**: One-click registration for any event
- **Event Deregistration**: Easily unregister from events
- **Registration Tracking**: All registrations saved and synced to profile

### 🎟️ Pass & Add-on System
- **Multiple Pass Tiers**: Explorer, Voyager, and Cosmic passes with different perks
- **Add-on Selection**: Workshop access, merchandise, accommodation options
- **Smart Cart Flow**: 
  1. Select a pass → Auto-scroll to add-ons
  2. Choose add-ons or skip → Proceed to cart
- **Shopping Cart**: Review order, remove items, see total
- **Payment Demo**: Simulated payment gateway with confirm/cancel
- **Purchase History**: All purchases reflected in profile

### 👤 Profile Dashboard
- **Personal Info Tab**: View your registered details and fest ID
- **My Pass Tab**: View purchased pass with features and add-ons
- **My Events Tab**: List of registered events with unregister option
- **Digital Badge Tab**: Personalized fest badge with QR placeholder
- **Unique Fest ID**: Auto-generated ID (e.g., MERAZ-26-NA1234)

## 📁 Project Structure

```
meraz-fest/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── CosmicButton.jsx    # Animated glassmorphism buttons
│   │   ├── CosmicPath.jsx      # SVG yellow path animations
│   │   ├── EventCard.jsx       # Event cards with registration
│   │   ├── Footer.jsx          # Space-themed footer
│   │   ├── GlassCard.jsx       # Glassmorphism card wrapper
│   │   ├── Mascots.jsx         # ORBIT & SCRAP mascot components
│   │   ├── Navbar.jsx          # Sticky navbar with cart icon
│   │   ├── PassCard.jsx        # Pass pricing cards
│   │   ├── SectionWrapper.jsx  # Page section wrapper
│   │   ├── SponsorCard.jsx     # Sponsor logo cards
│   │   └── StarField.jsx       # Animated star background
│   ├── data/                # Hardcoded event & pass data
│   │   ├── events.js           # Event listings
│   │   ├── passes.js           # Pass/ticket pricing
│   │   ├── siteData.js         # Navigation, about, contact
│   │   └── sponsors.js         # Sponsor information
│   ├── pages/               # Page components
│   │   ├── LandingPage.jsx     # Homepage with hero & countdown
│   │   ├── AboutPage.jsx       # About the fest
│   │   ├── EventsPage.jsx      # Event listings with filters
│   │   ├── PassesPage.jsx      # Pass selection + add-ons flow
│   │   ├── CartPage.jsx        # Shopping cart & checkout
│   │   ├── SponsorsPage.jsx    # Sponsor showcase
│   │   ├── ContactPage.jsx     # Contact form & info
│   │   ├── LoginPage.jsx       # User login
│   │   ├── SignupPage.jsx      # User registration
│   │   └── ProfilePage.jsx     # User dashboard
│   ├── utils/
│   │   └── auth.js             # Authentication & storage utilities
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

1. Clone or navigate to the project folder
```bash
cd meraz-fest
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
| Void (Background) | `#050505` | Main background |
| Nebula | `#1a1a2e` | Gradients, overlays |
| Neon Yellow | `#FFD700` | Primary accent, path, highlights |
| Neon Cyan | `#00F0FF` | CTAs, active states |
| Neon Pink | `#FF00FF` | Secondary accents |
| Neon Orange | `#FFA500` | Path glow, warnings |

### Typography
- **Display Font**: Syncopate (futuristic, wide tracking)
- **Body Font**: Space Grotesk (readable, tech feel)
- **Accent Font**: Orbitron (monospace, numbers, prices)

## 🤖 Mascots

### ORBIT (The Guide)
- EVE-inspired sleek robot
- Cyan glow effects
- Appears in hero sections, guides users

### SCRAP (The Builder)
- WALL-E inspired boxy robot
- Orange/yellow tones
- Appears in CTAs, footer, passes

## 📱 Pages Overview

| Page | Description |
|------|-------------|
| **Landing** | Hero with countdown, stats, featured events, mascots |
| **About** | Story, mission, team highlights |
| **Events** | Filterable event grid with registration |
| **Passes** | 3-tier pass selection + add-ons with cart flow |
| **Cart** | Order summary, payment demo |
| **Sponsors** | Tiered sponsor display |
| **Contact** | Contact form & social links |
| **Login** | Holographic-style login form |
| **Signup** | Multi-field registration form |
| **Profile** | Personal info, pass, events, digital badge |

## 🔧 Local Storage Keys

| Key | Purpose |
|-----|---------|
| `meraz_users` | Registered user accounts |
| `meraz_current_user` | Currently logged-in user |
| `meraz_registrations` | Event registrations |
| `meraz_cart` | Shopping cart (pass + add-ons) |
| `meraz_purchases` | Completed purchases |

## 📦 Dependencies

- `react` ^19.x - UI library
- `react-router-dom` ^7.x - Client-side routing
- `tailwindcss` ^3.x - Utility-first CSS

## 🎯 User Flow

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Sign Up   │────▶│    Login    │────▶│   Browse    │
└─────────────┘     └─────────────┘     └─────────────┘
                                               │
                    ┌──────────────────────────┼──────────────────────────┐
                    ▼                          ▼                          ▼
             ┌─────────────┐           ┌─────────────┐           ┌─────────────┐
             │   Events    │           │   Passes    │           │   Profile   │
             │ (Register)  │           │ (Select)    │           │ (View All)  │
             └─────────────┘           └─────────────┘           └─────────────┘
                    │                          │                          ▲
                    │                          ▼                          │
                    │                  ┌─────────────┐                    │
                    │                  │   Add-ons   │                    │
                    │                  │ (Optional)  │                    │
                    │                  └─────────────┘                    │
                    │                          │                          │
                    │                          ▼                          │
                    │                  ┌─────────────┐                    │
                    │                  │    Cart     │                    │
                    │                  │ (Checkout)  │                    │
                    │                  └─────────────┘                    │
                    │                          │                          │
                    └──────────────────────────┴──────────────────────────┘
                                        (Reflects in Profile)
```

---

<p align="center">
  <strong>Built with 💜 for the Cosmos</strong><br>
  <em>MERAZ '26 - Astrayana: From Campus to Cosmos</em><br>
  <em>March 15-17, 2026 • Explore the Infinite</em>
</p>
