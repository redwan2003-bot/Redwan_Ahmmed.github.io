---
description: Repository Information Overview
alwaysApply: true
---

# Personal Website Information

## Summary
A personal website built with Gatsby.js, showcasing the portfolio, projects, and blog posts of Charisma Kausar. The site is hosted on GitHub Pages and features a responsive design with smooth animations. The project was based on a starter template by Brittany Chiang.

## Structure
- **content/**: Contains markdown files for projects, jobs, blog posts, and activities
- **src/**: Source code including React components, styles, and configuration
- **static/**: Static assets including PDFs and images
- **.github/**: GitHub Actions workflow for automated deployment
- **gatsby-*.js**: Gatsby configuration files for site building and routing

## Language & Runtime
**Language**: JavaScript (React)
**Version**: React 18.2.0
**Build System**: Gatsby.js (v5.10.0)
**Package Manager**: pnpm

## Dependencies
**Main Dependencies**:
- gatsby: ^5.10.0 (React-based static site generator)
- react: ^18.2.0 (UI library)
- styled-components: ^5.3.0 (CSS-in-JS styling)
- animejs: ^3.1.0 (Animation library)
- framer-motion: ^11.0.3 (Animation framework)
- gatsby-plugin-image/sharp: Image optimization
- gatsby-transformer-remark: Markdown processing

**Development Dependencies**:
- eslint: ^8.42.0 (Code linting)
- prettier: ^2.2.1 (Code formatting)
- husky: ^8.0.3 (Git hooks)
- lint-staged: ^13.2.2 (Pre-commit linting)

## Build & Installation
```bash
# Install dependencies
pnpm install

# Development server
pnpm start
# or
pnpm run develop

# Build for production
pnpm run build

# Deploy to GitHub Pages
pnpm run deploy
```

## Deployment
**CI/CD**: GitHub Actions
**Workflow**: `.github/workflows/actions.yaml`
**Hosting**: GitHub Pages
**Deploy Command**:
```bash
pnpm run deploy
```
**Automated Deployment**: Triggered on push to main branch or monthly via cron job
