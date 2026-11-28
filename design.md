# Cup Theory — Design System

A comprehensive visual design system for the Cup Theory café platform, built on a **Neo-Brutalist** design language that feels editorial, bold, and unmistakably intentional.

---

## Neo-Brutalist Design Philosophy

Cup Theory uses a distinctive Neo-Brutalist design language. Every visual decision reinforces this identity:

- **Bold, intentional typography** with strong hierarchy — headlines command attention, body text stays crisp and readable.
- **Thick visible borders** instead of subtle hairlines — every container, card, and button is outlined with confident, dark strokes.
- **Hard offset shadows** instead of blurry drop shadows — shadows are geometric, solid-colored rectangles that sit behind elements like stacked paper.
- **High-contrast surfaces** and clear geometric compositions — no ambiguity in where one element ends and another begins.
- **Editorial, magazine-like layouts** — asymmetric grids, generous whitespace, and typographic drama borrowed from print design.
- **Playful but sophisticated visual personality** — the design is fun and approachable without being childish or gimmicky.

### What Cup Theory Must NOT Look Like

| ❌ Anti-Pattern | Why It Violates the System |
|----------------|---------------------------|
| Generic SaaS dashboard | Too sterile, too many gray boxes, no personality |
| Standard e-commerce template | Cookie-cutter layouts with no editorial flair |
| Bootstrap site | Default component styling, no visual distinction |
| Glassmorphism UI | Frosted glass and blur effects contradict hard-edge brutalism |
| Conventional Shopify storefront | Over-polished, generic commerce aesthetic |

---

## Color Palette

### Core Colors

| Color | Hex | Swatch | Usage |
|-------|-----|--------|-------|
| **Deep Espresso** | `#392536` | 🟤 | Primary dark surfaces, text, borders, shadows |
| **Rich Plum** | `#6944A5` | 🟣 | Primary buttons, branding, important accents |
| **Soft Lavender** | `#E9DDF7` | 🟪 | Secondary backgrounds, selected/active states |
| **Warm Ivory** | `#FFF9F1` | 🟡 | Main page background |
| **Caramel** | `#C99561` | 🟠 | Promotional accents, highlights |
| **Muted Brown** | `#8B7168` | 🟫 | Secondary text, subtle elements |
| **White** | `#FFFFFF` | ⬜ | Card surfaces, contrast areas |

### Color Rules

These rules define how colors are applied across the interface. Follow them consistently:

| Context | Color | Token |
|---------|-------|-------|
| **Page background** | Warm Ivory | `#FFF9F1` |
| **Card surfaces** | White with Deep Espresso borders | `#FFFFFF` bg, `#392536` border |
| **Primary text** | Deep Espresso | `#392536` |
| **Secondary text** | Muted Brown | `#8B7168` |
| **Primary buttons** | Rich Plum bg, white text, Deep Espresso border | `#6944A5` bg, `#392536` border |
| **Active / selected states** | Soft Lavender | `#E9DDF7` |
| **Promotional accents** | Caramel | `#C99561` |
| **Dark surfaces (sidebar, footer)** | Deep Espresso | `#392536` |

### Tailwind Custom Color Config

```js
// tailwind.config.js — colors
colors: {
  'deep-espresso': '#392536',
  'rich-plum':     '#6944A5',
  'soft-lavender': '#E9DDF7',
  'warm-ivory':    '#FFF9F1',
  'caramel':       '#C99561',
  'muted-brown':   '#8B7168',
}
```

---

## Typography

Cup Theory pairs a dramatic serif display face with a clean sans-serif interface face.

### Display — Playfair Display (Serif)

| Property | Value |
|----------|-------|
| Font Family | `Playfair Display` |
| Available Weights | 600 (SemiBold), 700 (Bold), 800 (ExtraBold), 900 (Black) |
| Use For | Page titles, hero text, section headings, promotional text |
| Size Range | `text-2xl` → `text-6xl` |

### Interface — Inter (Sans-Serif)

| Property | Value |
|----------|-------|
| Font Family | `Inter` |
| Available Weights | 300 (Light), 400 (Regular), 500 (Medium), 600 (SemiBold), 700 (Bold) |
| Use For | Body text, labels, descriptions, buttons, navigation |
| Size Range | `text-sm` → `text-lg` |

### Typography Scale

| Level | Size | Font | Weight | Tailwind Classes |
|-------|------|------|--------|-----------------|
| **Hero headline** | 3rem – 4rem (48–64px) | Playfair Display | Bold / ExtraBold | `text-5xl md:text-6xl font-display font-bold` |
| **Section title** | 1.75rem – 2.25rem (28–36px) | Playfair Display | Bold | `text-2xl md:text-3xl font-display font-bold` |
| **Card title** | 1.125rem – 1.25rem (18–20px) | Inter | SemiBold | `text-lg font-sans font-semibold` |
| **Body** | 0.875rem – 1rem (14–16px) | Inter | Regular | `text-sm md:text-base font-sans font-normal` |
| **Caption / Label** | 0.75rem – 0.875rem (12–14px) | Inter | Medium | `text-xs md:text-sm font-sans font-medium` |
| **Price** | 1.125rem – 1.5rem (18–24px) | Inter | Bold | `text-lg md:text-xl font-sans font-bold` |

### Tailwind Font Config

```js
// tailwind.config.js — fontFamily
fontFamily: {
  display: ['"Playfair Display"', 'Georgia', 'serif'],
  sans:    ['"Inter"', 'system-ui', 'sans-serif'],
}
```

---

## Borders

Borders in Neo-Brutalism are **visible, structural, and confident**. They define every container and interactive element.

### Border Specifications

| Variant | CSS | Tailwind | Usage |
|---------|-----|----------|-------|
| **Standard** | `2px solid #392536` | `border-2 border-deep-espresso` | Cards, inputs, default containers |
| **Emphasis** | `3px solid #392536` | `border-3 border-deep-espresso` | Featured cards, promo sections, important callouts |

### Border Rules

- **Cards**: Always have a visible dark border — never borderless floating cards.
- **Buttons**: 2px solid borders on all variants (primary, secondary, ghost).
- **Inputs**: 2px solid borders; thicken to 3px or add color ring on focus.
- **Border radius**: Use `rounded-lg` (8px) or `rounded-xl` (12px). **Never** use fully rounded pills (`rounded-full`) on rectangular elements — that contradicts the geometric brutalist aesthetic.
- **Dividers**: Use `border-t-2 border-deep-espresso` for horizontal rules, not `<hr>` with default styling.

---

## Shadows

All shadows are **hard offset rectangles** — solid color, zero blur. This is the single most recognizable trait of the Neo-Brutalist style.

### Shadow Tokens

| Token | CSS Value | Tailwind Class | Usage |
|-------|-----------|----------------|-------|
| **Standard** | `5px 5px 0px #392536` | `shadow-brutal` | Default cards, buttons, containers |
| **Small** | `3px 3px 0px #392536` | `shadow-brutal-sm` | Tags, badges, small elements |
| **Large** | `8px 8px 0px #392536` | `shadow-brutal-lg` | Hero cards, featured sections, modals |
| **Hover** | `7px 7px 0px #392536` | `shadow-brutal-hover` | Hover state — shadow grows |
| **Active / Pressed** | `2px 2px 0px #392536` | `shadow-brutal-active` | Click/tap — shadow shrinks (pressed in) |
| **Plum Accent** | `5px 5px 0px #6944A5` | `shadow-brutal-plum` | Branding elements, special promo cards |

### Tailwind Shadow Config

```js
// tailwind.config.js — boxShadow
boxShadow: {
  'brutal':        '5px 5px 0px #392536',
  'brutal-sm':     '3px 3px 0px #392536',
  'brutal-lg':     '8px 8px 0px #392536',
  'brutal-hover':  '7px 7px 0px #392536',
  'brutal-active': '2px 2px 0px #392536',
  'brutal-plum':   '5px 5px 0px #6944A5',
}
```

> **Never** use CSS `box-shadow` with blur radius (`0px 4px 12px rgba(...)`) — that belongs to flat/material design, not brutalism.

---

## Buttons

Buttons are tactile — they visually respond to interaction by translating on the X/Y axis while the shadow compensates, creating a physical "press" effect.

### Primary Button

The main call-to-action. Rich Plum background with hard shadow.

```css
.btn-primary {
  background: #6944A5;
  color: #FFFFFF;
  border: 2px solid #392536;
  box-shadow: 5px 5px 0px #392536;
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 0.875rem;
  padding: 10px 24px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 150ms ease;
}

.btn-primary:hover {
  transform: translate(-2px, -2px);
  box-shadow: 7px 7px 0px #392536;
}

.btn-primary:active {
  transform: translate(2px, 2px);
  box-shadow: 2px 2px 0px #392536;
}
```

### Secondary Button

Used for secondary actions. White or Warm Ivory background, dark border, same shadow behavior.

```css
.btn-secondary {
  background: #FFFFFF;
  color: #392536;
  border: 2px solid #392536;
  box-shadow: 5px 5px 0px #392536;
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 0.875rem;
  padding: 10px 24px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 150ms ease;
}

.btn-secondary:hover {
  transform: translate(-2px, -2px);
  box-shadow: 7px 7px 0px #392536;
  background: #FFF9F1;
}

.btn-secondary:active {
  transform: translate(2px, 2px);
  box-shadow: 2px 2px 0px #392536;
}
```

### Ghost Button

For tertiary actions. Transparent background, dark border, no shadow. Hover reveals a tinted background.

```css
.btn-ghost {
  background: transparent;
  color: #392536;
  border: 2px solid #392536;
  box-shadow: none;
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 0.875rem;
  padding: 10px 24px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 150ms ease;
}

.btn-ghost:hover {
  background: #E9DDF7;
}

.btn-ghost:active {
  background: #d4c4eb;
}
```

### Button Size Variants

| Size | Padding | Font Size | Min Height |
|------|---------|-----------|------------|
| Small | `6px 16px` | `0.75rem` | `32px` |
| Default | `10px 24px` | `0.875rem` | `40px` |
| Large | `14px 32px` | `1rem` | `48px` |

---

## Cards

### Product Card

The primary commerce element. Each product card is a self-contained, bordered unit.

```
┌─────────────────────────────┐  ← 2px border (#392536)
│                             │
│      [Product Image]        │  ← aspect-ratio: 4/3 or 3/2
│       (full-width)          │
│                             │
├─────────────────────────────┤  ← optional divider
│                             │
│  Product Name               │  ← font-sans, font-semibold, text-lg
│  Short description here     │  ← font-sans, text-muted-brown, text-sm
│                             │
│  ₹ 349.00                   │  ← font-sans, font-bold, text-xl
│                             │
│  ┌─────────────────────┐    │
│  │   Add to Cart  🛒   │    │  ← Primary button (full-width or auto)
│  └─────────────────────┘    │
│                             │
└─────────────────────────────┘
        ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓  ← 5px 5px hard shadow (#392536)
```

**Specifications:**
- Background: `#FFFFFF`
- Border: `2px solid #392536`
- Shadow: `5px 5px 0px #392536`
- Border radius: `rounded-xl` (12px)
- Image: full-width, `aspect-ratio: 4/3` or `3/2`, `object-fit: cover`
- Product name: Inter, SemiBold, `text-lg`, `#392536`
- Description: Inter, Regular, `text-sm`, `#8B7168`
- Price: Inter, Bold, `text-xl`, `#392536`
- CTA: Primary button at bottom
- **Hover state**: `transform: translateY(-4px)`, shadow increases to `7px 7px 0px`

### Offer / Promo Card

For promotions, discounts, and featured deals.

```
┌─────────────────────────────┐  ← 3px border (#392536)
│                             │
│  🎉 LIMITED TIME OFFER      │  ← Caption label, uppercase, font-medium
│                             │
│  Buy 2 Get 1 Free           │  ← Playfair Display, Bold, text-2xl
│  on all single-origin       │
│  pour-overs                 │
│                             │
│  ₹599  ₹349                │  ← Strikethrough original + Caramel price
│                             │
│  ┌─────────────────────┐    │
│  │   Grab the Deal →   │    │  ← Primary or accent button
│  └─────────────────────┘    │
│                             │
└─────────────────────────────┘
```

**Specifications:**
- Background: `#E9DDF7` (Soft Lavender) or `#FFF9F1` (Warm Ivory)
- Border: `3px solid #392536`
- Headline: Playfair Display, Bold
- Original price: strikethrough, Muted Brown
- Discount price: Bold, Caramel (`#C99561`)
- Shadow: `shadow-brutal` or `shadow-brutal-plum`

---

## Navigation / Sidebar

The sidebar is the primary navigation structure on desktop. It uses a distinctive concave active indicator.

### Sidebar Specifications

| Property | Value |
|----------|-------|
| **Background** | Deep Espresso (`#392536`) |
| **Text & Icons** | White (`#FFFFFF`) |
| **Expanded Width** | `260px` |
| **Collapsed Width** | `80px` |
| **Position** | Fixed left |
| **Z-index** | `50` |

### Structure

```
┌──────────────────────┐
│  ☕ Cup Theory        │  ← Logo + brand name (Playfair Display)
│                      │
├──────────────────────┤
│                      │
│  🏠  Dashboard       │  ← Nav item (inactive)
│  📦  Products        │  ← Nav item (inactive)
│  ╭────────────────── │
│  │ 🛒  Orders     ◄──┼── Active item with concave indicator
│  ╰────────────────── │     Background color = page bg (#FFF9F1)
│  📊  Analytics       │  ← Nav item (inactive)
│  ⚙️  Settings        │  ← Nav item (inactive)
│                      │
├──────────────────────┤
│                      │
│  👤  Profile         │  ← Bottom-pinned user section
│                      │
└──────────────────────┘
```

### Active Indicator — Concave Curve

The active navigation item features a distinctive concave cutout where the page background color visually extends into the sidebar, creating a tab-like effect:

- The active item's row takes on the **page background color** (`#FFF9F1`).
- The row has **rounded corners on the left side** (`border-radius: 12px 0 0 12px`).
- Above and below the active item, small **concave curves** (pseudo-elements with inverse border-radius) create a smooth transition between the dark sidebar and the light active area.
- The active item text color switches to **Deep Espresso** (`#392536`).
- Transition: `transform` and `top` animate smoothly over `200–300ms ease`.

### Navigation Items

5 primary nav items using [Lucide](https://lucide.dev/) icons:

| Icon | Label | Route |
|------|-------|-------|
| `LayoutDashboard` | Dashboard | `/dashboard` |
| `Package` | Products | `/products` |
| `ShoppingCart` | Orders | `/orders` |
| `BarChart3` | Analytics | `/analytics` |
| `Settings` | Settings | `/settings` |

---

## Forms & Inputs

All form elements maintain the brutalist border language.

### Text Input

```css
.input {
  width: 100%;
  padding: 12px 16px;
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem;
  color: #392536;
  background: #FFFFFF;
  border: 2px solid #392536;
  border-radius: 8px;
  outline: none;
  transition: all 150ms ease;
}

.input:focus {
  border-color: #6944A5;
  box-shadow: 0 0 0 3px #E9DDF7;
  background: #FFFFFF;
}

.input::placeholder {
  color: #8B7168;
}

.input-error {
  border-color: #DC2626;
}
```

### Form Layout Rules

- **Labels**: Always visible above the input, never floating or inline. Use Inter Medium, `text-sm`, Deep Espresso.
- **Helper text**: Below the input, `text-xs`, Muted Brown.
- **Error text**: Below the input, `text-xs`, red (`#DC2626`), with an error icon.
- **Spacing**: `16px` gap between label and input, `24px` gap between form groups.
- **Required indicator**: Red asterisk after label text.

### Select / Dropdown

Same border treatment as text inputs. Custom chevron icon (Lucide `ChevronDown`), never native browser styling.

### Checkbox / Radio

Custom styled with Deep Espresso borders, Rich Plum fill when checked.

### Textarea

Same as text input but with `min-height: 120px` and `resize: vertical`.

---

## Responsive Behavior

### Breakpoints

| Breakpoint | Range | Layout |
|------------|-------|--------|
| **Desktop** | ≥ 1024px | Full sidebar (260px) + multi-column content layouts |
| **Tablet** | 768px – 1023px | Collapsed sidebar (80px icons only) or slide-over drawer + 2-column grids |
| **Mobile** | < 768px | Bottom tab navigation or hamburger menu + single-column stack |

### Responsive Rules

- **Grid columns**: 4 cols → 2 cols → 1 col as screen narrows.
- **Touch targets**: Minimum `44px × 44px` for all interactive elements on touch devices.
- **No horizontal scroll**: Content must reflow — never overflow horizontally.
- **Images**: Responsive with `max-width: 100%` and maintained aspect ratios.
- **Sidebar transition**: Smooth collapse animation (width transition over 200ms).
- **Typography scaling**: Hero headlines scale down from `text-6xl` → `text-4xl` → `text-3xl` on mobile.

### Mobile Navigation

On screens below 768px, the sidebar is replaced with either:

1. **Bottom tab bar** (preferred for 5 or fewer items):
   - Fixed to bottom, `64px` height
   - Deep Espresso background
   - White icons with labels below
   - Active item highlighted with Soft Lavender pill

2. **Hamburger slide-over**:
   - Menu icon in top-left header
   - Full-height drawer slides in from left
   - Same styling as desktop sidebar
   - Semi-transparent overlay behind

---

## Animations & Transitions

All animations serve a purpose — they provide spatial feedback and make the interface feel tactile.

### Animation Tokens

| Element | Trigger | Animation | Duration | Easing |
|---------|---------|-----------|----------|--------|
| **Sidebar active indicator** | Route change | `translateY` to new position | `200–300ms` | `ease` |
| **Button hover** | Mouse enter | `translate(-2px, -2px)` + shadow grow | `150ms` | `ease` |
| **Button press** | Mouse down | `translate(2px, 2px)` + shadow shrink | `150ms` | `ease` |
| **Card hover** | Mouse enter | `translateY(-4px)` + shadow grow | `200ms` | `ease` |
| **Page transition** | Navigation | Fade opacity `0 → 1` | `150ms` | `ease-in-out` |
| **Toast notification** | Trigger | Slide in from top-right | `300ms` | `ease-out` |
| **Modal** | Open/close | Fade + scale `0.95 → 1` | `200ms` | `ease` |

### Reduced Motion

Always respect the user's motion preferences:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## Accessibility

Cup Theory must be usable by everyone. These are non-negotiable requirements.

### Contrast Ratios

| Combination | Ratio | Passes |
|-------------|-------|--------|
| Deep Espresso on Warm Ivory | ~12.5:1 | ✅ AAA |
| Deep Espresso on White | ~13.5:1 | ✅ AAA |
| White on Rich Plum | ~5.8:1 | ✅ AA Large / AA |
| Muted Brown on White | ~4.6:1 | ✅ AA |
| White on Deep Espresso | ~13.5:1 | ✅ AAA |

### Keyboard Navigation

- All interactive elements must be reachable via `Tab` / `Shift+Tab`.
- Focus order follows visual reading order (top-to-bottom, left-to-right).
- `Enter` or `Space` activates buttons and links.
- `Escape` closes modals and drawers.
- Arrow keys navigate within menus and dropdowns.

### Focus Indicators

```css
*:focus-visible {
  outline: 3px solid #6944A5;
  outline-offset: 2px;
}
```

Never remove focus outlines without providing a visible alternative.

### Semantic HTML

- Use `<nav>` for navigation regions.
- Use `<main>` for primary content.
- Use `<button>` for clickable actions (never `<div onclick>`).
- Use `<a>` for navigation links.
- Use heading hierarchy (`h1` → `h6`) correctly — one `h1` per page.
- Use `<ul>` / `<ol>` for lists.

### ARIA

- `aria-label` on icon-only buttons (e.g., hamburger menu, close button).
- `aria-current="page"` on the active navigation item.
- `aria-expanded` on collapsible elements.
- `aria-live="polite"` on toast notification containers.
- `role="dialog"` and `aria-modal="true"` on modals.

### Images

- All `<img>` tags must have descriptive `alt` text.
- Decorative images use `alt=""` and `aria-hidden="true"`.
- Product images should describe the product: `alt="Ethiopian Yirgacheffe single-origin coffee beans, 250g bag"`.

---

## Component Quick Reference

A cheat sheet of Tailwind class patterns for common components:

### Card
```html
<div class="bg-white border-2 border-deep-espresso rounded-xl shadow-brutal p-6
            hover:-translate-y-1 hover:shadow-brutal-hover transition-all duration-200">
  <!-- content -->
</div>
```

### Primary Button
```html
<button class="bg-rich-plum text-white border-2 border-deep-espresso rounded-lg
               shadow-brutal font-semibold px-6 py-2.5
               hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-hover
               active:translate-x-0.5 active:translate-y-0.5 active:shadow-brutal-active
               transition-all duration-150">
  Button Text
</button>
```

### Input
```html
<input class="w-full px-4 py-3 bg-white border-2 border-deep-espresso rounded-lg
              text-deep-espresso placeholder:text-muted-brown
              focus:border-rich-plum focus:ring-3 focus:ring-soft-lavender
              transition-all duration-150"
       placeholder="Enter value..." />
```

### Section Heading
```html
<h2 class="font-display text-3xl font-bold text-deep-espresso">
  Section Title
</h2>
```

### Price Display
```html
<span class="font-sans text-xl font-bold text-deep-espresso">₹349.00</span>
<!-- or with discount -->
<span class="font-sans text-sm text-muted-brown line-through">₹599.00</span>
<span class="font-sans text-xl font-bold text-caramel">₹349.00</span>
```

---

## File & Asset Conventions

| Asset | Format | Notes |
|-------|--------|-------|
| Product images | WebP (with JPEG fallback) | Max 800×600, optimized for web |
| Icons | Lucide React components | Consistent 24×24 default size, 1.5px stroke |
| Logo | SVG | Scalable, with both light and dark variants |
| Fonts | Google Fonts CDN or self-hosted WOFF2 | Playfair Display + Inter |

---

> **This design system is the single source of truth for all Cup Theory interfaces.** Every component, page, and feature must conform to these specifications. When in doubt, choose the bolder, more geometric, more editorial option — that's the Cup Theory way.
