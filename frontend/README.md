# NextLand — Next.js + Tailwind Landing Page

This repository contains a professional landing page built with Next.js and Tailwind CSS using JSX.

## Quick Start

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Create environment file:

```bash
cp .env.local.example .env.local
```

Set backend API URL in `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api
```

Build production:

```bash
npm run build
npm run start
```

## Structure

- pages/ — Next.js pages
- components/ — React components used to build the landing page
- styles/ — Tailwind globals and utilities
- public/ — static assets

## Notes
- Tailwind is configured in `tailwind.config.js`.
- This is a simple, clean starting point. Customize content, images, and styles as needed.

## Design & Enhancements
- Improved typography with Inter font and gradient accents.
- Subtle background "floating blob" and micro-interactions for depth.
- Responsive, accessible components and modern CTA styling.
- Buttons and cards include hover/transition effects for better UX.
- New leadership theme: dark hero with serif headings and gold CTAs

