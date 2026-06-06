# Plotted – Landing Page Brief

## What to build

A single-page, static HTML landing page for **Plotted** — an iOS daily planner app. No frameworks, no build tools. One `index.html` file with embedded CSS (and minimal vanilla JS if needed for animations). Mobile-responsive.

---

## App overview

**Plotted** is a calm, minimal daily planner for iPhone. You lay out your day on a visual timeline, focus on one task at a time, and actually finish what you planned.

---

## Color palette & feel

- Dark background (near-black, e.g. `#0d0d0d` or `#111`)
- Accent: warm amber / golden yellow (e.g. `#f5c842` or similar)
- Text: off-white `#f0f0f0`, muted gray `#888` for secondary
- Typeface: system font stack (`-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`)
- Aesthetic: calm, focused, premium — like the app itself

---

## Page sections (top to bottom)

### 1. Hero
- App name: **Plotted**
- Tagline: *"Plan your day. Actually finish it."*
- Sub-copy (1 sentence): *A minimal daily planner that keeps you on the timeline, not stuck in a list.*
- CTA button: **Download on the App Store** (use a placeholder `#` link)
- Optional: subtle animated gradient or faint grid/timeline lines in the background

### 2. Features (3-column grid, icon + title + short description)

| Icon (emoji ok) | Title | Description |
|---|---|---|
| 🕐 | **Visual Timeline** | Drag tasks onto a 24-hour timeline so you can see exactly where your day fits. |
| 🔁 | **Recurring Tasks** | Set tasks to repeat daily, weekly, or on custom schedules — they just show up. |
| 🎯 | **Focus Timer** | Lock in on one task with a full-screen focus mode and a clean countdown clock. |
| 📋 | **Templates** | Save your ideal day as a template and apply it in one tap. |
| 📊 | **Weekly Stats** | See your completion streaks and how your week shaped up at a glance. |
| 📤 | **Share Your Day** | Export a beautiful summary card of your day to share or save to Photos. |

### 3. "How it works" (3 simple steps, horizontal on desktop / stacked on mobile)
1. **Add your tasks** — type what you need to do and assign a time slot.
2. **Work the timeline** — follow your day block by block with focus mode.
3. **Review & repeat** — check stats, roll over unfinished tasks, and go again tomorrow.

### 4. App Store CTA banner
- Centered text: *"Available now on iPhone"*
- App Store badge / button (use the official SVG badge or a styled button)
- Small note: *"Free to download"*

### 5. Footer
- App name + tagline
- Copyright: `© 2025 Plotted`
- No nav links needed

---

## Technical requirements

- Single `index.html` with `<style>` block (no external CSS files)
- No JavaScript frameworks — vanilla JS only, and only if needed
- Fully responsive (works on 375px phones and 1440px desktops)
- Smooth scroll behavior
- Subtle entrance animations (fade-in on scroll is fine, CSS only preferred)
- No placeholder lorem ipsum text — use the copy provided above

---

## Do NOT include

- Login / signup forms
- Blog or news sections
- Pricing section
- Any images (use emoji or CSS shapes as decorative elements)
