# RegenFi - Regenerative Finance Infrastructure

A modern web application for tokenizing regenerative land projects into multi-collateral stablecoins.

![RegenFi](https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&h=400&fit=crop)

## Overview

RegenFi enables investors to fund regenerative environmental projects while earning sustainable yields through a CDP (Collateralized Debt Position) mechanism. Projects tokenize real-world impact (reforestation, regenerative agriculture, ocean conservation) as collateral for stablecoin minting.

## Features

### 🌱 Homepage
- Hero section with value proposition
- Closed financial loop visualization
- Feature highlights

### 💰 Investor Portal
- Portfolio overview with total holdings, APY, collateral ratio
- Browse regenerative projects (Amazon Reforestation, Agriculture Fund, Ocean DAO)
- Mint CDP positions
- Track impact scores

### 🌳 Project Portal
- Token supply management
- CDP position monitoring
- Impact metrics (carbon sequestered, land restored, jobs created)
- Asset onboarding

### ⚙️ Admin Dashboard
- System health monitoring
- Collateralization overview
- Protocol revenue tracking
- Active projects management

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **Lucide React** - Icons
- **CSS Variables** - Theming
- **Custom Animations** - Smooth interactions

## Design System

### Colors
- Forest: `#1a3d2e` (primary)
- Sage: `#7d9f8c` (secondary)
- Sand: `#f5f0e8` (background)
- Cream: `#faf8f4` (surface)
- Amber: `#d4a853` (accent)

### Typography
- Display: Fraunces (serif)
- Body: DM Sans (sans-serif)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
regenfi/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    └── App.jsx          # All components and styles
```

## Key Components

- **Navigation** - Responsive header with mobile menu
- **HomePage** - Landing page with hero, loop diagram, features
- **InvestorPortal** - Browse projects, mint CDPs, portfolio
- **ProjectPortal** - Token management, CDP positions, impact metrics
- **AdminDashboard** - System health, governance, revenue
- **Footer** - Site links and branding

## Improvements Over Original

1. **Better Visual Design**
   - Custom color palette with earth tones
   - Typography hierarchy with Fraunces + DM Sans
   - Subtle noise texture and gradients
   - Card hover animations

2. **Enhanced UX**
   - Fixed navigation with scroll detection
   - Smooth page transitions
   - Mobile-responsive layout
   - Interactive tabs and forms

3. **Cleaner Code**
   - Single-file React architecture
   - CSS variables for theming
   - Reusable component patterns
   - Modern ES6+ syntax

## License

MIT
