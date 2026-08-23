# VK Portfolio — Vigneshwarar Kannan

> **Full Stack Developer | Python & Java | ML Enthusiast**

A premium, modern, highly interactive personal portfolio website built with HTML5, CSS3, Bootstrap 5, and Vanilla JavaScript.

---

## 🚀 Live Preview

Open `index.html` directly in any browser — no build step required.

---

## 📁 Project Structure

```
VK_Portfolio/
├── index.html              # Main HTML file
├── css/
│   ├── style.css           # Core design system & all component styles
│   ├── animations.css      # VK Antigravity Engine & all animations
│   └── responsive.css      # Responsive breakpoints (320px → 1920px)
├── js/
│   ├── main.js             # Core: loader, navbar, theme, scroll
│   ├── animations.js       # Antigravity engine, particles, typed text
│   └── github.js           # Live GitHub API integration
├── assets/
│   ├── images/             # (Add portfolio images here)
│   ├── icons/              # (Add favicon here)
│   └── resume/
│       └── Vigneshwarar_Kannan_Resume.pdf   ← PLACE RESUME HERE
└── README.md
```

---

## ⚡ Setup Instructions

### 1. Add your Resume

Place your resume PDF inside:
```
assets/resume/Vigneshwarar_Kannan_Resume.pdf
```

### 2. Add a Favicon

Create a `favicon.ico` or `favicon.png` and add to `assets/icons/`.  
Then add to `<head>` in `index.html`:
```html
<link rel="icon" type="image/png" href="assets/icons/favicon.png" />
```

### 3. Open the Portfolio

Simply open `index.html` in your browser:
- Double-click `index.html`, or
- Use a local server: `npx serve .` or VS Code Live Server

---

## 🎨 Features

| Feature | Status |
|---|---|
| Premium light-blue × dark-navy design | ✅ |
| VK Antigravity Engine (floating physics) | ✅ |
| Dark / Light mode with localStorage | ✅ |
| Page loader animation | ✅ |
| Typed text hero | ✅ |
| Scroll progress bar | ✅ |
| Sticky glassmorphism navbar | ✅ |
| Custom cursor (desktop only) | ✅ |
| Magnetic buttons | ✅ |
| Card 3D tilt | ✅ |
| Scroll reveal (IntersectionObserver) | ✅ |
| Animated counters | ✅ |
| Floating particles | ✅ |
| Parallax background | ✅ |
| Animated timeline | ✅ |
| Interactive terminal | ✅ |
| Live GitHub API integration | ✅ |
| GitHub API error handling + fallback | ✅ |
| LeetCode stats dashboard | ✅ |
| Fully responsive (320px → 1920px) | ✅ |
| Accessibility (ARIA, keyboard nav) | ✅ |
| Reduced motion support | ✅ |
| SEO meta tags + JSON-LD | ✅ |
| Open Graph + Twitter cards | ✅ |
| No horizontal scrolling | ✅ |
| Works without JavaScript (basic) | ✅ |
| Print styles | ✅ |

---

## 🌐 External Profiles

| Platform | URL |
|---|---|
| GitHub | https://github.com/vkcodes-dev |
| LinkedIn | https://www.linkedin.com/in/vigneshwarar-k-1918b8310/ |
| LeetCode | https://leetcode.com/u/VK_Dev_Rise/ |
| Email | vigneshwarark.professional@gmail.com |

---

## 🛠️ Tech Stack

- **HTML5** — Semantic, accessible markup
- **CSS3** — Custom properties, Grid, Flexbox, animations
- **Bootstrap 5.3** — Layout and components
- **Bootstrap Icons 1.11** — Icon library
- **Google Fonts** — Inter + JetBrains Mono
- **Vanilla JavaScript** — No frameworks or build tools

---

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Android)

---

## 📝 Customization Guide

### Update LeetCode stats
Edit the hardcoded values in `index.html` LeetCode section as your profile grows.

### Add new projects
Copy a `.project-card` block in the Projects section of `index.html`.

### Change accent color
Edit `--primary-blue` in `css/style.css`:
```css
:root {
  --primary-blue: #2563EB;  /* Change this */
  --secondary-blue: #3B82F6;
}
```

### Add profile photo
Replace the `.about-avatar` div with an `<img>` tag in `index.html`.

---

## 📄 License

© 2026 Vigneshwarar Kannan. All rights reserved.

---

*Built with purpose. Designed with precision.*
