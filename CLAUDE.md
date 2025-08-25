# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production 
- `npm run start` - Start production server
- `npm run lint` - Run ESLint (note: errors are ignored during builds)

## Architecture Overview

This is a Next.js 15 landing page for SnapFig, a Japanese service that creates AI-generated 3D figurines from photos. The application is built with:

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript (build errors are currently ignored in config)
- **Styling**: Tailwind CSS with shadcn/ui component library
- **UI Components**: Radix UI primitives via shadcn/ui
- **Icons**: Lucide React

## Code Structure

- **Single Page Application**: All content is rendered on the main page (`/app/page.tsx`)
- **Component Architecture**: Landing page is composed of sectioned components in `/components/snapfig/`:
  - `header.tsx` - Navigation header
  - `hero-section.tsx` - Main hero with CTA
  - `value-props-section.tsx` - Value propositions
  - `process-section.tsx` - How it works
  - `gallery-section.tsx` - Example figurines
  - `use-cases-section.tsx` - Use case scenarios
  - `design-selection-section.tsx` - Design options
  - `pricing-section.tsx` - Pricing plans
  - `faq-section.tsx` - FAQ accordion
  - `order-section.tsx` - Order form
  - `footer.tsx` - Site footer
  - `tiktok-embed-placeholder.tsx` - Social proof placeholder

## Design System

- **Brand Colors**: 
  - Turquoise (`#50B4A7`) - Primary brand color
  - Lime (`#A4D855`) - Secondary/accent color  
  - Off-white (`#f8f5f0`) - Background accent
- **Animations**: Custom keyframes defined in Tailwind config for floating, rotating, and scaling elements
- **Japanese Content**: All UI text is in Japanese (lang="ja")

## Component Patterns

- Uses shadcn/ui components from `/components/ui/`
- Path aliases configured: `@/*` maps to project root
- Client components use `"use client"` directive
- Smooth scrolling navigation between sections
- Responsive design with mobile-first approach

## Notable Configuration

- **Next.js**: ESLint and TypeScript errors ignored during builds
- **Images**: Unoptimized (likely for static deployment)
- **Tailwind**: CSS variables for theming, custom animations
- **Package Manager**: Uses pnpm (pnpm-lock.yaml present)