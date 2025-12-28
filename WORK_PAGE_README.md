# Work Page Implementation

## Overview
This document describes the implementation of the new work page with a projects portfolio featuring tabs for different project categories.

## Components Created

### 1. ProjectsPortfolio.js
A new React component that displays a portfolio of construction projects with:
- **Header Section**: "Our Work" icon and title, "Projects" heading, and description
- **Tabbed Navigation**: 7 tabs for different project categories:
  - All
  - Buildings
  - Residential
  - Hospitality
  - Public Buildings
  - Heavy Industrial
  - Renovation
- **Project Grid**: Responsive grid layout showing project cards with:
  - Project images
  - Project titles
  - Category tags
  - "View project" buttons with hover effects

### 2. ProjectsPortfolio.module.css
CSS module file containing all the styling for the portfolio component:
- Responsive grid layout (3 columns on desktop, 1 column on mobile)
- Tab styling with hover effects and active states
- Project card animations and hover effects
- Mobile-responsive design
- Smooth transitions and animations

### 3. theme-icons.css
Basic CSS file for theme icons used in the portfolio:
- Custom icon font definitions
- Icon placeholders using Unicode symbols

## Features

### Interactive Tabs
- Click to switch between project categories
- Active tab highlighting
- Responsive tab layout for mobile devices

### Project Cards
- Hover effects with image scaling
- Overlay with "View project" button
- Category tags display
- Smooth animations

### Responsive Design
- Desktop: 3-column grid
- Tablet: 3-column grid
- Mobile: 1-column grid with horizontal scrolling tabs

## Usage

The ProjectsPortfolio component is now integrated into the work page (`/work`) and replaces the previous ProjectsSection component.

## File Structure
```
src/
├── components/
│   └── ProjectsPortfolio.js
├── styles/
│   ├── ProjectsPortfolio.module.css
│   └── theme-icons.css
└── pages/
    └── work.js (updated)
```

## Dependencies
- React hooks (useState)
- CSS Modules
- Next.js framework

## Browser Support
- Modern browsers with CSS Grid support
- Mobile-responsive design
- Vendor prefixes for older browser compatibility
