# Sabrina Carpenter Fan Page — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a vintage Hollywood-themed, blue-toned single-page fan showcase for Sabrina Carpenter.

**Architecture:** Pure static HTML/CSS/JS. One HTML file with semantic sections, one CSS file with custom properties for the color palette, one JS file for scroll animations and canvas particles. No frameworks, no build tools.

**Tech Stack:** HTML5, CSS3 (custom properties, flexbox, grid, @keyframes), vanilla JavaScript (IntersectionObserver, Canvas API), Google Fonts (Playfair Display, Inter).

## Global Constraints

- No frameworks or build tools — pure static files
- Google Fonts via CDN `<link>` in `<head>`
- All images use `loading="lazy"`
- CSS custom properties at `:root` for all colors
- Respect `prefers-reduced-motion` — disable all animations
- Content fully visible without JS (particles + scroll animations degrade gracefully)
- Responsive: 3 breakpoints (≥1024px, 768-1023px, <768px)

---

### Task 1: Create directory structure and index.html skeleton

**Files:**
- Create: `index.html` (skeleton only — semantic sections with placeholder content)
- Create: `css/style.css` (empty file with license comment)
- Create: `js/main.js` (empty file with `'use strict'`)

- [ ] **Step 1: Scaffold directory structure**

Run:
```bash
mkdir -p "c:/Users/jiaqi/Desktop/study_bank/Vibe Coding/css"
mkdir -p "c:/Users/jiaqi/Desktop/study_bank/Vibe Coding/js"
mkdir -p "c:/Users/jiaqi/Desktop/study_bank/Vibe Coding/assets"
```

- [ ] **Step 2: Write index.html skeleton**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Sabrina Carpenter — Pop's Golden Hour</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,300;14..32,400;14..32,500&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <main>
    <section id="hero">
      <canvas id="particles" aria-hidden="true"></canvas>
      <!-- filled in Task 2 -->
    </section>

    <section id="about">
      <!-- filled in Task 2 -->
    </section>

    <section id="music">
      <!-- filled in Task 2 -->
    </section>

    <section id="connect">
      <!-- filled in Task 2 -->
    </section>

    <footer id="footer">
      <!-- filled in Task 2 -->
    </footer>
  </main>

  <script src="js/main.js"></script>
</body>
</html>
```

- [ ] **Step 3: Write placeholder CSS file**

Write `css/style.css` with just the comment header:
```css
/* ============================================
   Sabrina Carpenter Fan Page
   Vintage Hollywood Glamour — Blue & Gold
   ============================================ */
```

- [ ] **Step 4: Write placeholder JS file**

Write `js/main.js` with:
```js
'use strict';

// Sabrina Carpenter Fan Page
// Scroll animations + particle canvas
```

- [ ] **Step 5: Verify**

Open `index.html` in browser — should render as a blank page with the correct `<title>`, no console errors. Fonts should be loading (check Network tab).

---

### Task 2: Fill in all HTML section content

**Files:**
- Modify: `index.html` — replace placeholder comments with real content

- [ ] **Step 1: Write Hero section content**

Replace `<!-- filled in Task 2 -->` inside `#hero` with:

```html
<section id="hero">
  <canvas id="particles" aria-hidden="true"></canvas>
  <div class="hero-container">
    <div class="hero-text">
      <h1 class="hero-name">Sabrina<br>Carpenter</h1>
      <p class="hero-tagline">Pop's Golden Hour</p>
      <div class="hero-divider"></div>
      <p class="hero-subtitle">The sweetheart of pop — vintage soul, modern fire</p>
    </div>
    <div class="hero-image">
      <div class="hero-photo-frame">
        <img
          src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&h=750&fit=crop&crop=face"
          alt="Sabrina Carpenter"
          loading="eager"
          class="hero-photo"
        >
      </div>
    </div>
  </div>
  <div class="scroll-hint" aria-hidden="true">
    <span class="scroll-arrow">&#8595;</span>
  </div>
</section>
```

- [ ] **Step 2: Write About section content**

Replace the `#about` placeholder with:

```html
<section id="about">
  <div class="about-container">
    <div class="about-image reveal-left">
      <div class="polaroid-frame">
        <img
          src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=500&fit=crop"
          alt="Sabrina Carpenter"
          loading="lazy"
          class="polaroid-photo"
        >
        <span class="polaroid-caption">Sabrina</span>
      </div>
    </div>
    <div class="about-text reveal-right">
      <h2 class="section-title">About</h2>
      <p class="about-paragraph">
        Sabrina Annlynn Carpenter is a multi-platinum singer, songwriter, and actress
        who has captivated audiences worldwide with her witty lyricism, honeyed vocals,
        and magnetic stage presence. From her early days on the Disney Channel to
        selling out arenas, she's carved a lane all her own — one where vintage
        glamour meets razor-sharp pop songcraft.
      </p>
      <p class="about-paragraph">
        With chart-topping albums like <em>Emails I Can't Send</em> and the
        record-breaking <em>Short n' Sweet</em>, Sabrina has become the voice of a
        generation — equal parts confessional storyteller and dazzling entertainer.
        Her signature blend of playful charm and unapologetic honesty makes every
        song feel like a letter from a best friend.
      </p>
    </div>
  </div>
</section>
```

- [ ] **Step 3: Write Music section content**

Replace the `#music` placeholder with:

```html
<section id="music">
  <h2 class="section-title music-heading">Music</h2>
  <div class="album-grid">
    <div class="album-card reveal-up">
      <div class="album-cover-wrapper">
        <img
          src="https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=400&h=400&fit=crop"
          alt="Man's Best Friend"
          loading="lazy"
          class="album-cover"
        >
        <div class="vinyl-disc" aria-hidden="true"></div>
      </div>
      <h3 class="album-name">Man's Best Friend</h3>
      <span class="album-year">2023</span>
    </div>

    <div class="album-card reveal-up">
      <div class="album-cover-wrapper">
        <img
          src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=400&h=400&fit=crop"
          alt="Short n' Sweet"
          loading="lazy"
          class="album-cover"
        >
        <div class="vinyl-disc" aria-hidden="true"></div>
      </div>
      <h3 class="album-name">Short n' Sweet</h3>
      <span class="album-year">2024</span>
    </div>

    <div class="album-card reveal-up">
      <div class="album-cover-wrapper">
        <img
          src="https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=400&h=400&fit=crop"
          alt="Emails I Can't Send"
          loading="lazy"
          class="album-cover"
        >
        <div class="vinyl-disc" aria-hidden="true"></div>
      </div>
      <h3 class="album-name">Emails I Can't Send</h3>
      <span class="album-year">2022</span>
    </div>
  </div>
</section>
```

- [ ] **Step 4: Write Connect section content**

Replace the `#connect` placeholder with:

```html
<section id="connect">
  <h2 class="section-title connect-heading">Connect</h2>
  <div class="social-row reveal-up">
    <!-- Instagram -->
    <a href="https://www.instagram.com/sabrinacarpenter/" target="_blank" rel="noopener noreferrer" class="social-badge" aria-label="Instagram">
      <svg class="social-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5"/>
        <circle cx="12" cy="12" r="5"/>
        <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/>
      </svg>
    </a>
    <!-- YouTube -->
    <a href="https://www.youtube.com/@sabrinacarpenter" target="_blank" rel="noopener noreferrer" class="social-badge" aria-label="YouTube">
      <svg class="social-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
        <polygon points="9.75,15.02 15.5,12 9.75,8.98" fill="currentColor" stroke="none"/>
        <path d="M19.615 6.184c-1.116-.392-5.64-.5-7.615-.5s-6.499.108-7.615.5C3.207 6.653 3 9.412 3 12s.207 5.347 1.385 5.816c1.116.392 5.64.5 7.615.5s6.499-.108 7.615-.5C20.793 17.347 21 14.588 21 12s-.207-5.347-1.385-5.816z"/>
      </svg>
    </a>
    <!-- TikTok -->
    <a href="https://www.tiktok.com/@sabrinacarpenter" target="_blank" rel="noopener noreferrer" class="social-badge" aria-label="TikTok">
      <svg class="social-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.24-.43.34-.93.33-1.44.09-2.81.06-5.63.07-8.45.01-4.73-.01-9.46.02-14.19z"/>
      </svg>
    </a>
    <!-- Spotify -->
    <a href="https://open.spotify.com/artist/74dZpVVXFE4EPnPSPefMhN" target="_blank" rel="noopener noreferrer" class="social-badge" aria-label="Spotify">
      <svg class="social-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
        <circle cx="12" cy="12" r="10"/>
        <path d="M6.5 14.5c4.5-2.5 9-2.5 12 0"/>
        <path d="M6.5 11c5.5-3 11-3 15 0"/>
        <path d="M6.5 7.5c6.5-3.5 13-3.5 18 0"/>
      </svg>
    </a>
    <!-- X (Twitter) -->
    <a href="https://x.com/SabrinaAnnLynn" target="_blank" rel="noopener noreferrer" class="social-badge" aria-label="X (Twitter)">
      <svg class="social-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
        <path d="M4 4l6.5 8.5L4 20h1.5l5.5-6.5 4.5 6.5H20l-7-9 6-7h-1.5l-5 6L8 4H4z"/>
      </svg>
    </a>
  </div>
</section>
```

- [ ] **Step 5: Write Footer content**

Replace the `#footer` placeholder with:

```html
<footer id="footer">
  <div class="footer-line"></div>
  <p class="footer-text">&copy; 2025 Sabrina Carpenter Fan Page &middot; Made with <span class="footer-heart">&#10084;</span></p>
</footer>
```

- [ ] **Step 6: Verify**

Open `index.html` in browser. All text content should be visible (unstyled but readable). All images should load (or show alt text). Check console for no errors.

---

### Task 3: Write CSS — Base, variables, typography, layout

**Files:**
- Modify: `css/style.css` — add all base styles

- [ ] **Step 1: Write the full CSS base layer**

Replace the placeholder content in `css/style.css` with:

```css
/* ============================================
   Sabrina Carpenter Fan Page
   Vintage Hollywood Glamour — Blue & Gold
   ============================================ */

/* --- CSS Custom Properties --- */
:root {
  --blue-deep: #0f1a3a;
  --blue-navy: #16234a;
  --blue-mid: #1c3060;
  --gold: #c9a96e;
  --gold-glow: rgba(201, 169, 110, 0.3);
  --gold-soft: rgba(201, 169, 110, 0.12);
  --cream: #f5f0e8;
  --cream-muted: #c5bfb5;
  --cream-dim: rgba(245, 240, 232, 0.6);
  --font-heading: 'Playfair Display', 'Times New Roman', serif;
  --font-body: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  --max-width: 1200px;
  --section-padding: 6rem 2rem;
}

/* --- Reset --- */
*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* --- Base --- */
html {
  scroll-behavior: smooth;
  font-size: 16px;
}

body {
  font-family: var(--font-body);
  background-color: var(--blue-deep);
  color: var(--cream);
  line-height: 1.7;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

img {
  display: block;
  max-width: 100%;
}

a {
  color: inherit;
  text-decoration: none;
}

/* --- Section Titles --- */
.section-title {
  font-family: var(--font-heading);
  font-size: clamp(2.2rem, 4vw, 3.4rem);
  font-weight: 600;
  color: var(--gold);
  text-align: center;
  margin-bottom: 3rem;
  letter-spacing: 1px;
}

/* --- Utility --- */
.reveal-left,
.reveal-right,
.reveal-up {
  opacity: 0;
  transition: opacity 0.8s ease, transform 0.8s ease;
}

.reveal-left.visible,
.reveal-right.visible,
.reveal-up.visible {
  opacity: 1;
  transform: translate(0, 0);
}

.reveal-left  { transform: translateX(-40px); }
.reveal-right { transform: translateX(40px); }
.reveal-up    { transform: translateY(40px); }
```

- [ ] **Step 2: Verify in browser**

Refresh — confirm CSS variables load (inspect `:root` in DevTools). Body should have the deep blue background. Headings should render in Playfair Display.

---

### Task 4: Write CSS — Hero section

**Files:**
- Modify: `css/style.css` — append Hero styles

- [ ] **Step 1: Write Hero CSS**

Append to `css/style.css`:

```css
/* ============================================
   Hero Section
   ============================================ */
#hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: radial-gradient(ellipse at 30% 50%, var(--blue-mid) 0%, var(--blue-deep) 70%);
}

#particles {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}

.hero-container {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 3rem;
  max-width: var(--max-width);
  width: 100%;
  padding: 2rem;
}

.hero-text {
  flex: 1 1 50%;
}

.hero-name {
  font-family: var(--font-heading);
  font-size: clamp(3.2rem, 7vw, 6rem);
  font-weight: 700;
  color: var(--gold);
  line-height: 1.05;
  letter-spacing: 2px;
  margin-bottom: 1rem;
}

.hero-tagline {
  font-family: var(--font-heading);
  font-style: italic;
  font-size: clamp(1.2rem, 2.5vw, 1.6rem);
  color: var(--gold);
  opacity: 0.85;
  letter-spacing: 3px;
}

.hero-divider {
  width: 80px;
  height: 2px;
  background: var(--gold);
  margin: 1.5rem 0;
  opacity: 0.6;
}

.hero-subtitle {
  font-family: var(--font-body);
  font-size: clamp(0.95rem, 1.5vw, 1.1rem);
  color: var(--cream-muted);
  font-weight: 300;
  letter-spacing: 0.5px;
}

/* Hero photo */
.hero-image {
  flex: 1 1 40%;
  display: flex;
  justify-content: center;
}

.hero-photo-frame {
  position: relative;
  transform: rotate(2deg);
  padding: 6px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 4px;
  box-shadow:
    0 0 30px var(--gold-glow),
    0 20px 60px rgba(0, 0, 0, 0.4);
  transition: transform 0.5s ease, box-shadow 0.5s ease;
}

.hero-photo-frame:hover {
  transform: rotate(1deg) scale(1.02);
  box-shadow:
    0 0 50px var(--gold-glow),
    0 30px 80px rgba(0, 0, 0, 0.5);
}

.hero-photo {
  width: 100%;
  max-width: 420px;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  border-radius: 2px;
  filter: brightness(1.05) contrast(1.05);
}

/* Scroll hint */
.scroll-hint {
  position: absolute;
  bottom: 2.5rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1;
}

.scroll-arrow {
  display: block;
  font-size: 1.6rem;
  color: var(--gold);
  animation: bounce 2s ease-in-out infinite;
  opacity: 0.7;
  cursor: default;
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
  40% { transform: translateY(-10px); }
  60% { transform: translateY(-5px); }
}
```

- [ ] **Step 2: Verify**

Refresh browser. Hero section should be full-screen with blue radial gradient. Text left, photo right with tilted frame and gold glow. Scroll arrow bouncing at bottom.

---

### Task 5: Write CSS — About section

**Files:**
- Modify: `css/style.css` — append About styles

- [ ] **Step 1: Write About CSS**

Append to `css/style.css`:

```css
/* ============================================
   About Section
   ============================================ */
#about {
  background-color: var(--blue-navy);
  background-image:
    repeating-linear-gradient(
      0deg,
      transparent,
      transparent 2px,
      rgba(255, 255, 255, 0.008) 2px,
      rgba(255, 255, 255, 0.008) 4px
    );
  padding: var(--section-padding);
}

.about-container {
  max-width: var(--max-width);
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 5rem;
}

.about-image {
  flex: 0 0 auto;
}

.polaroid-frame {
  background: #faf8f3;
  padding: 14px 14px 50px 14px;
  border-radius: 3px;
  box-shadow:
    0 4px 15px rgba(0, 0, 0, 0.3),
    0 12px 40px rgba(0, 0, 0, 0.2);
  transform: rotate(-2deg);
  transition: transform 0.4s ease;
  max-width: 320px;
}

.polaroid-frame:hover {
  transform: rotate(0deg) scale(1.03);
}

.polaroid-photo {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  border-radius: 1px;
}

.polaroid-caption {
  display: block;
  text-align: center;
  font-family: 'Courier New', Courier, monospace;
  font-size: 0.9rem;
  color: #555;
  margin-top: 10px;
  letter-spacing: 1px;
}

.about-text {
  flex: 1 1 auto;
}

.about-text .section-title {
  text-align: left;
  margin-bottom: 1.5rem;
}

.about-paragraph {
  font-size: 1.05rem;
  color: var(--cream-muted);
  margin-bottom: 1.2rem;
  line-height: 1.85;
  font-weight: 300;
}

.about-paragraph em {
  font-style: italic;
  color: var(--cream);
}

.about-paragraph:last-child {
  margin-bottom: 0;
}
```

- [ ] **Step 2: Verify**

Refresh, scroll to About section. Polaroid frame on left (slightly tilted), text on right. Section has subtle grain texture. Both sides slide in on scroll.

---

### Task 6: Write CSS — Music section

**Files:**
- Modify: `css/style.css` — append Music styles

- [ ] **Step 1: Write Music CSS**

Append to `css/style.css`:

```css
/* ============================================
   Music Section
   ============================================ */
#music {
  background-color: var(--blue-deep);
  padding: var(--section-padding);
}

.music-heading {
  margin-bottom: 3.5rem;
}

.album-grid {
  max-width: var(--max-width);
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2.5rem;
}

.album-card {
  background: var(--blue-navy);
  border-radius: 6px;
  padding: 1.5rem;
  border: 1px solid transparent;
  transition:
    transform 0.4s ease,
    box-shadow 0.4s ease,
    border-color 0.4s ease;
  cursor: default;
}

.album-card:hover {
  transform: translateY(-8px);
  border-color: var(--gold);
  box-shadow:
    0 0 25px var(--gold-glow),
    0 16px 48px rgba(0, 0, 0, 0.35);
}

.album-cover-wrapper {
  position: relative;
  margin-bottom: 1.2rem;
  overflow: hidden;
  border-radius: 3px;
}

.album-cover {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.album-card:hover .album-cover {
  transform: scale(1.05);
}

/* Vinyl disc overlay */
.vinyl-disc {
  position: absolute;
  bottom: -10px;
  left: -10px;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: radial-gradient(
    circle at center,
    #222 0%,
    #222 10%,
    #c9a96e 10.5%,
    #c9a96e 12%,
    #1a1a1a 12.5%,
    #1a1a1a 30%,
    #333 30.5%,
    #1a1a1a 31%,
    #1a1a1a 50%,
    #2a2a2a 50.5%,
    #1a1a1a 51%
  );
  opacity: 0.55;
  transition: opacity 0.4s ease, transform 0.6s ease;
}

.album-card:hover .vinyl-disc {
  opacity: 0.75;
  transform: rotate(30deg);
}

.album-name {
  font-family: var(--font-heading);
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--cream);
  margin-bottom: 0.3rem;
}

.album-year {
  font-size: 0.9rem;
  color: var(--gold);
  letter-spacing: 1px;
  font-weight: 400;
}
```

- [ ] **Step 2: Verify**

Refresh, scroll to Music. Three album cards in a row. Hover: card lifts, gold glow border, cover zooms, vinyl disc rotates.

---

### Task 7: Write CSS — Connect & Footer sections

**Files:**
- Modify: `css/style.css` — append Connect + Footer styles

- [ ] **Step 1: Write Connect + Footer CSS**

Append to `css/style.css`:

```css
/* ============================================
   Connect Section
   ============================================ */
#connect {
  background-color: var(--blue-navy);
  padding: var(--section-padding);
}

.connect-heading {
  margin-bottom: 2.5rem;
}

.social-row {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1.5rem;
  flex-wrap: wrap;
  max-width: var(--max-width);
  margin: 0 auto;
}

.social-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  border: 1.5px solid var(--gold);
  border-radius: 12px;
  color: var(--cream-muted);
  transition:
    transform 0.3s ease,
    border-color 0.3s ease,
    box-shadow 0.3s ease,
    color 0.3s ease,
    background-color 0.3s ease;
}

.social-badge:hover {
  transform: scale(1.15);
  border-color: var(--gold);
  box-shadow: 0 0 20px var(--gold-glow);
  color: var(--gold);
  background-color: var(--gold-soft);
}

.social-icon {
  width: 26px;
  height: 26px;
  stroke: currentColor;
}

/* ============================================
   Footer
   ============================================ */
#footer {
  background-color: var(--blue-deep);
  padding: 2.5rem 2rem;
  text-align: center;
}

.footer-line {
  width: 60px;
  height: 1px;
  background: var(--cream-dim);
  margin: 0 auto 1.5rem;
}

.footer-text {
  font-size: 0.85rem;
  color: var(--cream-dim);
  font-weight: 300;
  letter-spacing: 0.5px;
}

.footer-heart {
  color: #e0556a;
}
```

- [ ] **Step 2: Verify**

Refresh, scroll to Connect. Five social badges in a row with gold border. Hover scales and glows. Footer with line + copyright.

---

### Task 8: Write CSS — Responsive layout and motion preferences

**Files:**
- Modify: `css/style.css` — append media queries

- [ ] **Step 1: Write responsive + reduced-motion CSS**

Append to `css/style.css`:

```css
/* ============================================
   Responsive — Tablet (768px – 1023px)
   ============================================ */
@media (max-width: 1023px) {
  :root {
    --section-padding: 4rem 1.5rem;
  }

  .hero-container {
    gap: 2rem;
  }

  .about-container {
    gap: 3rem;
  }

  .album-grid {
    gap: 1.5rem;
  }
}

/* ============================================
   Responsive — Mobile (< 768px)
   ============================================ */
@media (max-width: 767px) {
  :root {
    --section-padding: 3rem 1.2rem;
  }

  /* Hero: stack vertically */
  .hero-container {
    flex-direction: column;
    text-align: center;
    padding-top: 4rem;
    padding-bottom: 5rem;
  }

  .hero-divider {
    margin: 1.2rem auto;
  }

  .hero-photo {
    max-width: 280px;
  }

  .hero-photo-frame {
    transform: rotate(1deg);
  }

  /* About: single column */
  .about-container {
    flex-direction: column;
    text-align: center;
  }

  .about-text .section-title {
    text-align: center;
  }

  .polaroid-frame {
    max-width: 240px;
    margin: 0 auto;
  }

  /* Music: stack cards */
  .album-grid {
    grid-template-columns: 1fr;
    max-width: 380px;
  }

  /* Connect: tighter icons */
  .social-row {
    gap: 1rem;
  }

  .social-badge {
    width: 52px;
    height: 52px;
  }

  .social-icon {
    width: 22px;
    height: 22px;
  }
}

/* ============================================
   Reduced Motion
   ============================================ */
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  .scroll-arrow {
    animation: none;
  }

  .reveal-left,
  .reveal-right,
  .reveal-up {
    opacity: 1;
    transform: none;
    transition: none;
  }

  .album-card,
  .album-cover,
  .vinyl-disc,
  .hero-photo-frame,
  .polaroid-frame,
  .social-badge {
    transition: none;
  }

  .album-card:hover .album-cover,
  .album-card:hover .vinyl-disc,
  .album-card:hover {
    transform: none;
  }

  .social-badge:hover {
    transform: none;
  }
}
```

- [ ] **Step 2: Verify responsive layout**

Use Chrome DevTools responsive mode. Test at 375px (mobile), 768px (tablet), 1440px (desktop). All sections should reflow correctly. Enable `prefers-reduced-motion: reduce` emulation — animations should stop.

---

### Task 9: Write JS — IntersectionObserver scroll animations

**Files:**
- Modify: `js/main.js` — add IntersectionObserver

- [ ] **Step 1: Write IntersectionObserver JS**

Replace placeholder content in `js/main.js` with:

```js
'use strict';

// ============================================
// Scroll Reveal Animations
// ============================================
(function () {
  // Respect reduced motion preference
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const revealElements = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-up');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px',
    }
  );

  revealElements.forEach((el) => observer.observe(el));
})();
```

- [ ] **Step 2: Verify scroll animations**

Refresh, scroll down slowly. About section images/text should slide in from left/right. Music cards should fade and slide up. Each element animates only once (observer unobserve).

---

### Task 10: Write JS — Canvas particle effect

**Files:**
- Modify: `js/main.js` — append particle canvas code

- [ ] **Step 1: Write particle canvas JS**

Append to `js/main.js`:

```js

// ============================================
// Golden Star Particles
// ============================================
(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const canvas = document.getElementById('particles');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width, height;
  const particles = [];
  const PARTICLE_COUNT = 80;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    canvas.width = width;
    canvas.height = height;
  }

  class Particle {
    constructor() {
      this.reset(true);
    }

    reset(initial) {
      this.x = Math.random() * width;
      this.y = initial ? Math.random() * height : height + 10;
      this.size = Math.random() * 2.5 + 0.8;
      this.speedY = Math.random() * 0.3 + 0.15;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.opacity = Math.random() * 0.5 + 0.15;
      this.flickerSpeed = Math.random() * 0.02 + 0.005;
      this.flickerOffset = Math.random() * Math.PI * 2;
      this.goldenHue = Math.random() * 15 + 35; // 35-50: warm gold range
    }

    update() {
      this.y -= this.speedY;
      this.x += this.speedX + Math.sin(this.y * 0.01 + this.flickerOffset) * 0.1;
      this.opacity = 0.15 + Math.abs(Math.sin(Date.now() * this.flickerSpeed + this.flickerOffset)) * 0.45;

      if (this.y < -10 || this.x < -10 || this.x > width + 10) {
        this.reset(false);
      }
    }

    draw(ctx) {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = `hsl(${this.goldenHue}, 60%, 70%)`;

      // Draw a tiny 4-point star shape
      const cx = this.x;
      const cy = this.y;
      const r = this.size;
      ctx.beginPath();
      ctx.moveTo(cx, cy - r);
      ctx.lineTo(cx + r * 0.3, cy - r * 0.3);
      ctx.lineTo(cx + r, cy);
      ctx.lineTo(cx + r * 0.3, cy + r * 0.3);
      ctx.lineTo(cx, cy + r);
      ctx.lineTo(cx - r * 0.3, cy + r * 0.3);
      ctx.lineTo(cx - r, cy);
      ctx.lineTo(cx - r * 0.3, cy - r * 0.3);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }
  }

  // Init particles
  resize();
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (const p of particles) {
      p.update();
      p.draw(ctx);
    }

    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resize);
  animate();
})();
```

- [ ] **Step 2: Verify particle effect**

Refresh. Load the page — golden star particles should float upward in the hero background, twinkling. Resize browser — particles should adapt to new hero dimensions.

---

### Task 11: Final integration test and polish

**Files:**
- Verify: `index.html`, `css/style.css`, `js/main.js`

- [ ] **Step 1: Full walkthrough**

Open `index.html` and scroll through the entire page:
- Hero: particles animate, photo frame tilted with glow, scroll arrow bounces
- Scroll down → About: polaroid slides in from left, text from right
- Scroll down → Music: 3 album cards fade up. Hover each: lift, glow, zoom, vinyl spin
- Scroll down → Connect: social badges hover: scale, glow
- Footer: line + text visible

- [ ] **Step 2: Cross-check against spec**

Verify each requirement from the design spec:
- [ ] Color palette matches: `#0f1a3a`, `#16234a`, `#c9a96e`, `#f5f0e8`, `#c5bfb5`
- [ ] Fonts: Playfair Display for headings, Inter for body
- [ ] 5 sections: Hero, About, Music, Connect, Footer
- [ ] Hero: full-screen, particles, tilted photo, tagline, scroll arrow
- [ ] About: polaroid + two-column text, grain texture
- [ ] Music: 3 cards — Man's Best Friend, Short n' Sweet, Emails I Can't Send
- [ ] Connect: 5 social badges with correct links
- [ ] Responsive: 3 breakpoints working
- [ ] Reduced motion: animations disabled
- [ ] No JS fallback: content visible
- [ ] Images have `loading="lazy"` (hero `eager`)

- [ ] **Step 3: DevTools audit**

- Lighthouse: Run mobile + desktop audits. Target ≥ 90 performance, ≥ 95 accessibility.
- Console: No errors or warnings.
- Network: Verify fonts load, images lazy-load below the fold.

- [ ] **Step 4: Fix any issues found**
