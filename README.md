# SWARA.EXE

Interactive Retro Arcade Personal Portfolio System

## Overview
**SWARA.EXE** is an interactive, pixel-art arcade personal portfolio and digital resume for Swara Desai, CSE (Data Science) student at DJSCE. Built with a vibrant retro arcade interface, CRT monitor styling, and companion character animations.

## Features
- **Arcade Boot Sequence**: Retro bootloader with interactive "ENTER SYSTEM" prompt and progress loading bar.
- **Player Profile**: Interactive 3D flip card (Pixel Character / Real Photo), core stats, career goals, and quick action buttons.
- **Mission Map**: Interactive level map displaying completed projects with categorized mission briefings and tech stack tags.
- **Skill Tree**: Branching tech and creative skill trees with unlocked abilities and XP levels.
- **Quest Log**: Adventure journal timeline documenting academic milestones and internship experience.
- **Transmission Station**: Game Boy console interface with direct communication channels (Email, GitHub, LinkedIn).
- **Pixel Companion System**: Animated companion that follows the player across different arcade views (desktop).
- **Mobile Responsive Design**: Fully responsive layout with top-right section counters, contained scrollable mission map, side-by-side stats and buttons, and auto-hiding navigation bar on scroll.

## Technology Stack
- **HTML5**: Semantic document structure with accessible ARIA attributes.
- **CSS3**: Pure Vanilla CSS, CSS Grid, Flexbox, custom properties (CSS variables), keyframe animations, and CRT scanline effects.
- **JavaScript (ES6+)**: Pure Vanilla JavaScript with zero external frameworks or runtime dependencies.

## Project Structure
```text
personalportfolio/
├── index.html          # Main HTML entry point
├── css/
│   ├── style.css       # Core design tokens, typography, and companion system
│   ├── boot.css        # Arcade boot sequence and start screen styles
│   └── desktop.css     # Arcade shell, view layouts, components, and responsive queries
├── js/
│   ├── boot.js         # Boot sequence and loading animation controller
│   ├── data.js         # Portfolio data source (projects, skills, experience, links)
│   └── main.js         # Arcade view switcher, map & skill tree renderer, mobile nav controller
├── assets/
│   └── avatar/         # Pixel art sprites, photo assets, and companion characters
├── public/             # Favicons and SVG icons
└── README.md           # Project documentation
```

## Running Locally
This is a static website requiring no build tools or package managers. You can run it directly:

1. Open `index.html` in any modern web browser, or
2. Serve it with a local static server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   ```
