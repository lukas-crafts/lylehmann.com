# Architecture Documentation

## Overview

Lukas Yair Lehmann's personal website built with modern web technologies focused on accessibility and performance.

## Tech Stack

- **Framework**: Astro 6 (Static Site Generator with Server-Side Rendering)
- **Rendering**: Preact for interactive islands
- **Styling**: Tailwind CSS 4 with custom design tokens
- **Build Tool**: Vite (via Astro)
- **Package Manager**: Bun
- **Deployment**: Vercel (server-side rendering with static fallback)
- **Testing**: Vitest (unit), Playwright (E2E)

## Architecture Diagram

```mermaid
graph TB
    User[User] --> Vercel[Vercel Edge Network]
    Vercel --> SSR[Server-Side Rendering]
    Vercel --> Static[Static Assets CDN]
    
    SSR --> Astro[Astro 6 Framework]
    Astro --> Preact[Preact Components]
    Astro --> MDX[MDX Content]
    
    Preact --> Search[Search Widget]
    Preact --> Portfolio[Portfolio Filter]
    
    MDX --> Blog[Blog Posts]
    MDX --> CaseStudies[Case Studies]
    MDX --> PortfolioItems[Portfolio Items]
    
    Astro --> Tailwind[Tailwind CSS 4]
    Astro --> VercelAnalytics[Vercel Analytics]
    
    Static --> CSS[Compiled CSS]
    Static --> JS[Bundle JS]
    Static --> Images[Optimized Images]
    
    GitHub[GitHub] --> VercelActions[GitHub Actions]
    VercelActions --> Vercel
    
    style User fill:#f9f9f9,stroke:#10b981
    style Vercel fill:#000000,stroke:#fff,color:#fff
    style Astro fill:#BC52EE,stroke:#fff,color:#fff
    style Preact fill:#673ABB,stroke:#fff,color:#fff
```

## Service Dependencies

| Service | Purpose | Type |
|--------|---------|------|
| Vercel | Hosting & SSR | External |
| GitHub Actions | CI/CD | External |
| Vercel Analytics | Basic metrics | External |
| Sentry | Error tracking | External (configured) |

## Data Flow

1. **Build Time**: Astro compiles MDX content, Preact components, and Tailwind styles
2. **Deploy Time**: GitHub Actions triggers Vercel deployment
3. **Runtime**: Vercel serves SSR pages with static fallbacks
4. **Client Side**: Preact islands hydrate for interactivity (Search, Portfolio filters)

## Content Structure

```text
src/
├── content/           # MDX collections (blog, portfolio, case-studies)
├── components/        # Reusable Preact & Astro components
│   ├── widgets/     # Interactive widgets (Search, TOC)
│   └── mdx/         # MDX-specific components
├── layouts/          # Page layouts
├── pages/            # Astro pages and API routes
└── utils/            # Utility functions
```

## Key Features

- **Accessibility First**: WCAG compliant, semantic HTML, screen reader support
- **Hybrid Rendering**: Static where possible, SSR where needed
- **Image Optimization**: Sharp encoder with AVIF/WebP formats
- **Search**: Client-side search with debounced live results
- **Syntax Highlighting**: Shiki with One Dark Pro theme
