---
name: Focus-Friendly Minimalist
colors:
  surface: '#1f0f0d'
  surface-dim: '#1f0f0d'
  surface-bright: '#483432'
  surface-container-lowest: '#190a08'
  surface-container-low: '#281715'
  surface-container: '#2c1b19'
  surface-container-high: '#382523'
  surface-container-highest: '#44302d'
  on-surface: '#fbdbd7'
  on-surface-variant: '#e5bdb8'
  inverse-surface: '#fbdbd7'
  inverse-on-surface: '#3f2c29'
  outline: '#ac8884'
  outline-variant: '#5c403c'
  surface-tint: '#ffb4aa'
  primary: '#ffb4aa'
  on-primary: '#690004'
  primary-container: '#ff5447'
  on-primary-container: '#5c0003'
  inverse-primary: '#bd0e12'
  secondary: '#ffb4aa'
  on-secondary: '#660607'
  secondary-container: '#87201a'
  on-secondary-container: '#ff9a8e'
  tertiary: '#f5bc7e'
  on-tertiary: '#482900'
  tertiary-container: '#b9874e'
  on-tertiary-container: '#3f2300'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdad5'
  primary-fixed-dim: '#ffb4aa'
  on-primary-fixed: '#410001'
  on-primary-fixed-variant: '#930007'
  secondary-fixed: '#ffdad5'
  secondary-fixed-dim: '#ffb4aa'
  on-secondary-fixed: '#410002'
  on-secondary-fixed-variant: '#87201a'
  tertiary-fixed: '#ffddbb'
  tertiary-fixed-dim: '#f5bc7e'
  on-tertiary-fixed: '#2b1700'
  on-tertiary-fixed-variant: '#653e0b'
  background: '#1f0f0d'
  on-background: '#fbdbd7'
  surface-variant: '#44302d'
typography:
  display-timer:
    fontFamily: Inter
    fontSize: 72px
    fontWeight: '600'
    lineHeight: 80px
    letterSpacing: -0.02em
  display-timer-mobile:
    fontFamily: Inter
    fontSize: 56px
    fontWeight: '600'
    lineHeight: 64px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 22px
    fontWeight: '500'
    lineHeight: 28px
  headline-sm:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '500'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  margin: 2rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system embodies a modern, clean, and warm aesthetic tailored for deep work and productivity. It merges functional utility with an inviting atmosphere to reduce cognitive load during focus sessions.

- **Personality:** Calm, purposeful, warm, and unobtrusive.
- **Target Audience:** Knowledge workers, students, and creators seeking distraction-free time management.
- **Emotional Response:** Serenity, readiness, and sustained motivation.
- **Design Style:** A blend of Minimalism and Soft Tonal Layers, utilizing high-clarity typography, generous whitespace, and gentle ambient shadows to establish natural visual hierarchy.

## Colors

The palette is anchored by a vibrant tomato red primary color that signals active focus, supported by warm terracotta accents and a calming dark mode foundation. 

- **Primary (`#FF453A`):** Used for primary action buttons, active timer states, and core focal points.
- **Secondary (`#D95C50`):** Warm terracotta used for secondary indicators, hover states, and supporting UI elements.
- **Tertiary (`#E0A96D`):** Soft amber accent reserved for completion badges, breaks, and milestone rewards.
- **Neutrals:** Deep charcoal backgrounds paired with off-white typography ensure high contrast and comfortable viewing during extended evening sessions.

## Typography

Typography is crisp, neutral, and highly legible, allowing the user's attention to rest naturally on the timer digits.

- **Scale:** Engineered for rapid glanceability. The massive timer display scales down gracefully on mobile screens to prevent wrapping.
- **Weights:** Restricted to regular (400), medium (500), and semibold (600) to maintain a clean, uncluttered visual rhythm.

## Layout & Spacing

A centered, fluid layout philosophy creates a meditative, single-tasking environment.

- **Grid System:** Single-column centric max-width layout for desktop views (max 640px) to keep focus anchored in the center of the screen.
- **Breakpoints:** Fluid scaling from mobile up to desktop with generous outer margins (`2rem`) that preserve breathing room on all screen sizes.

## Elevation & Depth

Depth is conveyed through soft, low-opacity ambient shadows and subtle tonal surface layering rather than harsh borders.

- **Surfaces:** Cards and interactive containers sit on elevated tonal layers above the primary background using diffused, low-opacity shadows tinted with warm undertones.
- **States:** Interactive elements lift subtly on hover with increased shadow diffusion, reinforcing tactile responsiveness without visual noise.

## Shapes

Rounded geometries soften the digital interface, creating a welcoming and friendly environment that discourages visual fatigue.

- **Radius:** Base UI elements utilize a `0.5rem` radius, while major cards and modals scale up to `1rem` and `1.5rem` (`rounded-lg` and `rounded-xl`).
- **Pills:** Used exclusively for status chips, tags, and mode-switching controls (`3` style level).

## Components

- **Buttons:** Primary buttons feature solid tomato red fills with rounded-md corners, subtle shadow elevation, and smooth opacity transitions on hover. Ghost and secondary variants rely on warm terracotta outlines or subtle tonal fills.
- **Chips:** Pill-shaped selectors used for switching between Pomodoro, Short Break, and Long Break modes. Active states use the primary color fill with high-contrast text.
- **Lists:** Clean task lists with generous vertical padding, featuring inline completion checkboxes and subtle drag handles.
- **Checkboxes & Radios:** Minimalist circular geometry with custom primary-colored accent fills and smooth checkmark animations.
- **Input Fields:** Borderless or soft-bordered text inputs set against contrasting tonal surfaces with clear focus rings.
- **Cards:** Soft-rounded containers housing timer modules, task lists, and session analytics, elevated with gentle ambient shadows.
- **Timer Display:** The hero component featuring extra-large tabular figures designed to prevent layout shift during countdowns.