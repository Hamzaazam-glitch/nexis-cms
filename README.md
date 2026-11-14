# NexisCMS

> Modern, API-first headless CMS landing page and interactive administrative preview.

[![Next.js](https://img.shields.io/badge/Next.js-16.2.9-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-blue?logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?logo=vercel)](https://vercel.com/)

🔗 **Live Deployment:** [https://nexis-cms.vercel.app](https://nexis-cms.vercel.app)

---

## Preview

![NexisCMS Dashboard Preview](./public/dashboard_mockup.png)

---

## Overview

**NexisCMS** is a conceptual landing page and interactive frontend demonstration for a modern, API-first headless content management platform. Built using Next.js 16 and Tailwind CSS v4, it showcases administrative workflows, structured content schemas, and responsive UI layouts for managing blogs, services, and careers.

> **Note:** The current repository is a frontend presentation interface featuring interactive demonstration data and client-side state; it does not connect to a live production database or authentication backend.

---

## Features

- **Interactive Dashboard Preview:** Client-side tabbed admin console simulating management of analytics, blogs, services, careers, team permissions, and API key generation.
- **Structured Feature Pillars:** Highlighted capabilities for API-first distribution, granular role-based access, and structured content schemas.
- **Workflow Stepdown:** 3-step visual narrative covering content modeling, editing, and decoupled delivery.
- **Interactive Pricing Matrix:** Dynamic monthly and annual billing switcher comparing Starter, Pro, and Enterprise plans.
- **Accordion FAQ:** Expandable question-and-answer component detailing headless CMS concepts and adoption.
- **Responsive Layout:** Engineered for fluid display across mobile viewports, tablets, and desktop workstations.

---

## Tech Stack

| Layer | Technology | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Framework** | [Next.js](https://nextjs.org/) | `16.2.9` | App Router, SSR/SSG rendering, and asset optimization |
| **UI Library** | [React](https://react.dev/) | `19.2.4` | Component architecture and state management |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) | `^4.0` | Utility-first responsive CSS design system |
| **Animation** | [Framer Motion](https://www.framer.com/motion/) | `^12.42.2` | Micro-interactions and transition physics |
| **Icons** | [Lucide React](https://lucide.dev/) | `^1.21.0` | Clean SVG iconography |
| **Tooling** | [ESLint](https://eslint.org/) | `^9.0` | Code quality and linting |

---

## Project Structure

```text
src/
├── app/
│   ├── favicon.ico       # Site favicon
│   ├── globals.css       # Global design variables & Tailwind CSS imports
│   ├── layout.js         # Root HTML shell and document metadata
│   └── page.js           # Main landing page assembling all presentation sections
└── components/
    ├── CTA.jsx               # Final call-to-action conversion banner
    ├── DashboardPreview.jsx  # Interactive tabbed administrative mockup
    ├── FAQ.jsx               # Expandable accordion frequently asked questions
    ├── Features.jsx          # 6-pillar headless architecture breakdown
    ├── Footer.jsx            # Multi-column navigation, links, and copyright
    ├── Hero.jsx              # Hero headline, value proposition, and telemetry
    ├── HowItWorks.jsx        # 3-step content delivery flow
    ├── Navbar.jsx            # Floating responsive navigation bar
    ├── Pricing.jsx           # Monthly/annual tier comparison cards
    ├── Testimonials.jsx      # Client proof points and stakeholder feedback
    └── WhyChooseUs.jsx       # Architectural and operational advantages
```

---

## Getting Started

### Prerequisites
- Node.js `18.17` or higher
- npm (or compatible package manager)

### Installation
```bash
# Clone the repository
git clone https://github.com/Hamzaazam-glitch/nexis-cms.git

# Navigate into project directory
cd nexis-cms

# Install dependencies
npm install
```

### Running Locally
```bash
# Start development server
npm run dev

# Run ESLint validation
npm run lint

# Build for production
npm run build

# Start production server
npm run start
```
Open [http://localhost:3000](http://localhost:3000) in your browser to inspect the application.

---

## Environment Variables

**None required.** The application currently runs entirely client-side using demonstration data and mock states.

---

## Deployment

Optimized for deployment on [Vercel](https://vercel.com). Import the GitHub repository into your Vercel workspace to build and serve using default Next.js configurations.

---

## Planned Roadmap

- [ ] **Persistent Database Layer:** Integrate Supabase / PostgreSQL for live schema storage and blog persistence.
- [ ] **Authentication & User Roles:** Add NextAuth / Supabase Auth for multi-tenant administrative roles.
- [ ] **Public Headless Content API:** Provide secured REST and GraphQL endpoints for external client consumption.
- [ ] **Block Content Editor:** Implement a visual rich-text/markdown editor for post composition.

---

## Author

**Muhammad Hamza Azam**
- **Portfolio:** [portfolio-one-theta-94wvsnqdsd.vercel.app](https://portfolio-one-theta-94wvsnqdsd.vercel.app)
- **GitHub:** [@Hamzaazam-glitch](https://github.com/Hamzaazam-glitch)
- **LinkedIn:** [hamzaaazam](https://www.linkedin.com/in/hamzaaazam)
