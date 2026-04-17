# Healentra

A responsive healthcare landing page built with React, Vite, and Tailwind CSS.

This project was developed as a frontend interview assignment and recreates a modern telemedicine-style website with a strong focus on layout structure, section-based composition, responsive behavior, and polished visual presentation.

## Live Demo

- Live Site: [react-task-six-omega.vercel.app](https://react-task-six-omega.vercel.app)
- Portfolio: [allahditta.vercel.app](https://allahditta.vercel.app)

## Project Overview

The website is designed as a one-page healthcare experience with:

- a hero section with navigation and branding
- an online consultation overview section
- service highlights and care categories
- a patient journey flow
- a platform benefits section
- doctor profiles
- testimonials
- a FAQ section
- a functional footer with internal links

The layout is component-based and organized for readability and maintenance rather than keeping the whole UI inside a single file.

## Tech Stack

- React 19
- Vite
- Tailwind CSS v4
- ESLint

## Features

- Responsive layout for desktop, tablet, and mobile
- Reusable section and common UI components
- Data-driven content for cards, navigation, FAQs, and footer links
- Clean component structure for easier maintenance
- Tailwind-based styling with custom spacing, typography, and layout control
- Internal anchor navigation across the page

## Project Structure

```text
src/
  components/
    common/
    sections/
  data/
  App.jsx
  main.jsx
  index.css
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

### 3. Build for production

```bash
npm run build
```

### 4. Run lint checks

```bash
npm run lint
```

## Available Scripts

- `npm run dev` starts the Vite development server
- `npm run build` creates a production build
- `npm run preview` previews the production build locally
- `npm run lint` runs ESLint

## Notes

- The project uses local assets placed in `public/figma` for the visual presentation.
- The interface was broken down into reusable sections to keep the codebase cleaner and closer to production-style frontend structure.
- Styling is primarily handled through Tailwind utilities with a small global stylesheet in `src/index.css`.

## Author

**Allah Ditta**

- GitHub: [AllahDitta-1](https://github.com/AllahDitta-1)
- Portfolio: [allahditta.vercel.app](https://allahditta.vercel.app)
