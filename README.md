# NOVARA — Responsive Landing Page

A modern, minimal, and fully responsive one-page landing website created for **NOVARA**, a fictional Digital Solutions & Technology brand. Built with semantic HTML5, custom CSS3, and vanilla JavaScript with a focus on typographic hierarchy, visual clarity, accessibility, and zero horizontal overflow across mobile and desktop screens.

---

## Project Overview

This project showcases a complete, production-ready static landing page for a technology and digital innovation company. Rather than relying on heavy CSS/JS frameworks, it demonstrates clean front-end engineering using CSS custom properties, CSS Grid, Flexbox, responsive media queries, and modular vanilla JavaScript.

---

## About the Project

**NOVARA** represents a modern digital engineering and design practice that helps organisations build clean web platforms, thoughtful interfaces, and dependable software systems.

The website is structured around eight cohesive sections:

1. **Navigation Bar** — Sticky translucent header with brand wordmark, section links, prominent `Get Started` CTA, active section indicator, and an accessible mobile hamburger drawer.
2. **Hero Section** — High-contrast headline, supporting description, dual CTA buttons, engineering pillars summary, and a custom editorial technology visual.
3. **About Section** — Two-column desktop layout introducing NOVARA's mission, studio visual, and core principles.
4. **Services Section** — Structured grid highlighting **Web Development**, **UI/UX Design**, **Digital Solutions**, and **Technology Consulting**, each with custom SVG icons and hover interactions.
5. **Our Approach Section** — Four-stage delivery process (**Understand**, **Plan**, **Design**, **Build**) with connected architectural step indicators.
6. **Why Choose Us Section** — Sticky editorial intro paired with four core strengths: **User-focused design**, **Quality development**, **Modern technology**, and **Reliable solutions**.
7. **Contact / CTA Section** — Closing call to action paired with a functional client-side validated inquiry form and confirmation feedback state.
8. **Footer** — Deep navy footer containing brand positioning, working section links, copyright details, and a smooth `Back to top` anchor.

---

## Features

- **Fully Responsive Layout** — Adapts cleanly across 375px, 390px, 430px mobile viewports, tablets, laptops, and wide desktop screens with zero horizontal scrolling.
- **Accessible Mobile Navigation** — Full-viewport mobile drawer triggered by a hamburger button with `aria-expanded` / `aria-controls` states, Escape key dismissal, automatic close on link click, and resize handling.
- **Smooth Scrolling & Active Link Highlighting** — Native CSS smooth scrolling with header-offset padding and `IntersectionObserver`-powered active nav states.
- **Interactive Contact Form Validation** — Validates Full Name, Email Address (format check), and Project Overview (minimum length check) on blur, live edit, and submit, displaying accessible inline errors and a clean success confirmation view.
- **Subtle Motion with Accessibility Support** — Lightweight scroll-reveal transitions via `IntersectionObserver` that automatically disable when `prefers-reduced-motion: reduce` is enabled.
- **Zero External Framework Dependencies** — Pure HTML5, CSS3, and vanilla JavaScript with locally hosted images and inline SVG icons for reliability.

---

## Technologies Used

- **HTML5** — Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<footer>`), ARIA attributes, and accessible form controls.
- **CSS3** — CSS Custom Properties (design tokens), CSS Grid, Flexbox, `clamp()` fluid typography, hairline architectural borders, subtle transitions, and targeted media queries.
- **Vanilla JavaScript (ES6+)** — Mobile drawer controls, scroll header styling, `IntersectionObserver` section tracking and reveal animations, CTA focus helpers, and client-side form validation.
- **Google Fonts** — `Plus Jakarta Sans`, `Inter`, and `JetBrains Mono` (with clean system font fallbacks).

---

## Project Folder Structure

```text
novara-landing-page/
│
├── index.html
├── style.css
├── script.js
├── assets/
│   └── images/
│       ├── hero-visual.jpg
│       └── about-studio.jpg
└── README.md
```

---

## Installation Instructions

1. **Clone the repository:**

   ```bash
   git clone https://github.com/Antaraaaa14/landing-page.git
   ```

2. **Navigate into the project directory:**

   ```bash
   cd landing-page
   ```

No package installation or build step is required.

---

## How to Run the Project Locally

You can open the site directly or serve it through a lightweight local server:

### Option 1: Open directly in a browser
Double-click `index.html` or open it from your browser's **File > Open File** menu.

### Option 2: Run with Python's built-in HTTP server (Recommended)
```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.

### Option 3: VS Code Live Server
Open the project folder in VS Code, right-click `index.html`, and choose **Open with Live Server**.

---

## Responsive Design Details

The stylesheet uses fluid typography (`clamp()`), flexible CSS Grid tracks (`minmax(0, ...)`), proportional responsive images (`max-width: 100%; height: auto`), and four structured breakpoints:

| Breakpoint | Target Devices | Key Layout Adaptations |
| :--- | :--- | :--- |
| **Desktop (`> 1024px`)** | Laptops & large monitors | Two-column Hero, About, Why Choose Us, and Contact layouts; 2x2 Services grid; 4-column Process timeline; horizontal header navigation. |
| **Small Desktop / Landscape Tablet (`<= 1024px`)** | Small laptops & tablets | Single-column Hero, About, Why Choose Us, and Contact stacks; 2x2 Process grid. |
| **Navigation Collapse (`<= 860px`)** | Tablets & mobile | Desktop nav links and header CTA collapse into the responsive hamburger menu drawer. |
| **Portrait Tablet (`<= 768px`)** | Tablets | Single-column Services grid and single-column form rows; tighter section padding. |
| **Mobile (`<= 480px`, tested at `375px`, `390px`, `430px`)** | Smartphones | Full-width stacked CTA buttons, single-column Process steps, refined fluid heading sizes, comfortable touch targets, and verified zero horizontal overflow (`scrollWidth === clientWidth`). |

---

## Project Screenshots

Add desktop and mobile screenshots of the rendered website here for GitHub presentation:

```markdown
### Desktop View
![NOVARA Desktop View](assets/images/screenshot-desktop.png)

### Mobile View (375px)
![NOVARA Mobile View](assets/images/screenshot-mobile.png)
```

### How to Add Screenshots
1. Open the website locally in Chrome or Firefox.
2. Take a desktop screenshot (e.g., `1440×900`) and a mobile screenshot using DevTools Device Toolbar set to `375×812`.
3. Save the PNG files inside `assets/images/` as `screenshot-desktop.png` and `screenshot-mobile.png`.
4. Replace the fenced code block above with standard Markdown image links pointing to those files, then commit and push your changes.

---

## Key Implementation Details

- **Design System Consistency:** A disciplined neutral palette (`#F8F9FB` canvas, `#EFF2F6` tinted sections, `#0F172A` navy typography, `#1D4ED8` cobalt accent) keeps the visual hierarchy clear without heavy gradients or cluttered cards.
- **Overflow Prevention:** Every grid column uses `minmax(0, ...)` to prevent intrinsic content expansion, images enforce `max-width: 100%`, and containers adapt padding cleanly on narrow screens.
- **Accessible Form UX:** The contact form uses `novalidate` paired with custom JavaScript validation, `aria-invalid`, `aria-describedby`, and `aria-live="polite"` error messages so screen readers and keyboard users receive immediate, clear feedback.
- **Graceful Degradation:** Scroll-reveal opacity transitions only activate when JavaScript adds `.js-enhanced` and the user has not requested reduced motion—ensuring content always stays visible if JavaScript is unavailable.

---

## Future Improvements

- Connect the contact form to a backend endpoint or serverless form handler (such as Formspree, Netlify Forms, or a custom Node.js API) for live email delivery.
- Add a dark mode toggle using CSS custom properties and `localStorage` persistence.
- Expand into multi-page case studies showcasing individual NOVARA client projects.
- Integrate automated Lighthouse and accessibility CI checks on push.

---

## Internship Task Information

- **Internship Platform:** UpStartInterns
- **Internship Domain:** Full Stack Development
- **Task Number:** Task 01
- **Task Name:** Responsive Landing Page
