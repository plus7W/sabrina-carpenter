# Sabrina Carpenter Fan Page — Design Spec

**Date:** 2026-06-23
**Type:** Static single-page fan showcase
**Visual style:** Vintage Hollywood glamour, blue-toned

---

## Purpose

A visually stunning single-page fan showcase for singer Sabrina Carpenter, with a vintage Old Hollywood aesthetic dominated by deep blue tones and gold accents. The page should feel like a classic movie-star magazine spread.

---

## Color Palette

| Role | Color | Hex |
|------|-------|-----|
| Primary background | Deep sapphire blue | `#0f1a3a` |
| Card / section background | Navy blue | `#16234a` |
| Accent / highlight | Gold | `#c9a96e` |
| Text primary | Cream white | `#f5f0e8` |
| Text secondary | Muted cream | `#c5bfb5` |
| Overlay / glow | Gold glow | `rgba(201, 169, 110, 0.3)` |

---

## Typography

- **Headings:** `Playfair Display` (Google Fonts, serif) — evokes vintage film title cards
- **Body / UI:** `Inter` (Google Fonts, sans-serif) — clean and readable
- **Taglines / accents:** `Playfair Display` italic

---

## File Structure

```
Vibe Coding/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── assets/
    └── (placeholder — images from Unsplash)
```

Pure static HTML/CSS/JS. No frameworks, no build tools. Opens via double-click.

---

## Sections

### 1. Hero (Full-Screen)

- Full viewport height, deep sapphire blue background
- **Left:** "Sabrina Carpenter" in `Playfair Display`, gold `#c9a96e`, large. Tagline "Pop's Golden Hour" beneath in smaller italic gold
- **Right:** Artist photo with vintage film border (thin white outline, slight tilt ~2°), gold outer glow
- **Background effect:** CSS-generated golden star particles floating and twinkling (JS canvas or CSS @property)
- **Scroll hint:** Downward arrow at bottom center, gold, with subtle bounce animation

### 2. About

- Layout: two-column magazine spread
- **Left column:** Casual photo of Sabrina in polaroid-style frame (white border, handwritten-style label), slides in from left on scroll
- **Right column:** Heading "About" in gold serif, body text in cream white, generous line-height. Text slides in from right on scroll
- **Background:** Slightly lighter navy `#16234a` with CSS grain texture overlay
- **Content:** Brief intro paragraph about Sabrina — her artistry, breakout albums, signature style

### 3. Music (Albums)

- Heading "Music" in gold serif
- **Three album cards** in a horizontal row (vertical stack on mobile):
  1. *Man's Best Friend*
  2. *Short n' Sweet*
  3. *Emails I Can't Send*
- **Card design:** Vinyl-cover inspired
  - Square album cover image
  - Album name + release year below
  - Semi-transparent circle overlay (vinyl disc) on bottom-left corner
- **Hover effect:** Card lifts (`translateY(-8px)`), gold glow border, cover image scales to 1.05x, vinyl circle rotates
- **Release info:** Each card shows title + year

### 4. Connect (Social Links)

- Heading "Connect" in gold serif
- **Icons** in a horizontal row, centered: Instagram, YouTube, TikTok, Spotify, X (Twitter)
- **Each icon:** Inside a vintage stamp/badge frame — rounded square with thin gold border `#c9a96e`
- **Hover:** Icon scales to 1.15x, border glows gold, background shifts to subtle blue
- All links open in new tab, pointing to Sabrina's official accounts

### 5. Footer

- Thin cream/white line separator (low opacity)
- Centered text: "© 2025 Sabrina Carpenter Fan Page · Made with ❤️"
- Cream white, 60% opacity, small size

---

## Animations

| Animation | Trigger | Method |
|-----------|---------|--------|
| Golden star particles | Page load (continuous) | JS canvas behind hero |
| Fade-in + slide-up | Scroll into viewport | IntersectionObserver + CSS class toggle |
| Card hover lift + glow | Mouse hover | CSS transition |
| Vinyl disc spin | Card hover | CSS `@keyframes rotate` |
| Scroll arrow bounce | Page load (continuous) | CSS `@keyframes bounce` |
| Social icon scale + glow | Mouse hover | CSS transition |
| About polaroid slide-in (L) | Scroll to About | IntersectionObserver |
| About text slide-in (R) | Scroll to About | IntersectionObserver |

---

## Responsive Design

| Breakpoint | Layout changes |
|------------|---------------|
| ≥ 1024px | Default desktop layout |
| 768px – 1023px | Tighter padding, smaller type |
| < 768px | Hero stacks vertically (text top, photo bottom). About becomes single-column. Album cards stack vertically. Social icons wrap. |

---

## Technical Decisions

- **No frameworks** — project is small enough that raw HTML/CSS/JS is cleaner and faster
- **Google Fonts** for `Playfair Display` and `Inter` via CDN `<link>`
- **IntersectionObserver** for scroll-triggered animations (no scroll event listener, performant)
- **CSS custom properties** (`:root` variables) for the color palette — easy to tweak
- **Canvas element** (optional, behind hero) for particle effect; degrades gracefully if JS off
- **Images:** Unsplash URLs as placeholders; user can swap with actual photos

---

## Edge Cases & States

- **Loading:** Fonts load asynchronously; system serif/sans-serif as fallback
- **No JS:** Particles won't render, scroll animations won't fire — content is still fully visible and readable
- **Slow network:** Minimal assets (3 files + fonts + ~4 images); images have `loading="lazy"`
- **Keyboard:** All interactive elements are focusable links; no custom focus-visible overrides needed
- **Reduced motion:** Respect `prefers-reduced-motion` — disable all animations and auto-play effects
