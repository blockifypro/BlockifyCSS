# BlockifyCSS (BFY Framework)

BFY Framework is a modern, lightweight, mobile-first SCSS framework packed with `:root` CSS custom properties, built-in zero-flicker Dark Mode management, precision breakpoints, client-side JIT engine, 12-column grid, and scroll animations.

---

## 🚀 Features

- 🎨 **CSS Custom Properties (`:root`)**: 100% of design tokens (colors, spacing, typography, radius, shadows, global gap) are defined under `:root` for runtime customization.
- 🌙 **Built-in Dark Mode System (`BFYTheme`)**:
  - Instant theme caching via `localStorage` (Zero Flicker on reload/navigation).
  - OS theme preference detection (`prefers-color-scheme: dark`).
  - Automatic button binding via `data-bfy-theme-toggle` attribute.
- 📐 **Precision Breakpoint Ranges**:
  - `mob`: Mobile up to `767px` (`max-width: 767px`).
  - `tab`: Tablet range `767.00000001px – 1024px`.
  - `desk`: Desktop `> 1024.00000001px`.
- ⚡ **Advanced Client-Side JIT Engine**: Use arbitrary values on the fly with responsive prefix support! E.g. `mob:bfy-bg-[#253685]`, `bfy-w-[350px]`, `bfy-p-[20px]`, `desk:bfy-fs-[24px]`.
- 📊 **12-Column Responsive CSS Grid**: Clean 12-column grid system (`bfy-grid-cols-1` to `12`) with responsive modifiers (`mob:`, `tab:`, `desk:`).
- 📦 **Flexbox & Alignment**: Utility classes for flex direction, alignment, justification, and wrapping.
- 📜 **Scroll Animations**: Add `.bfy-animate-on-scroll` with entrance effects like `.bfy-slideInUp`, `.bfy-fadeIn`, or `.bfy-zoomIn`.
- 📚 **Bootstrap Docs-Style Demo**: Includes comprehensive interactive documentation with live `:root` variable controls.

---

## 📦 Quick Start

### 1. Include in HTML

Link the production minified CSS and JavaScript in your HTML document:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My BFY App</title>
  <link rel="stylesheet" href="css/blockify.min.css">
  <script src="js/blockify.js"></script>
</head>
<body>

  <!-- Dark Mode Toggle Button (Zero JS Config Required) -->
  <button data-bfy-theme-toggle class="bfy-btn bfy-bg-light bfy-text-body-emphasis bfy-rounded">
    🌙 Dark Mode
  </button>

  <h1 class="bfy-fs-1 bfy-text-primary">Hello BFY Framework!</h1>

</body>
</html>
```

---

## 🌙 Dark Mode Usage & JS API

### HTML Attribute Method
Add `data-bfy-theme-toggle` to any button or link to instantly make it a Dark Mode toggle:
```html
<button data-bfy-theme-toggle class="bfy-btn bfy-bg-primary bfy-text-white">
  Toggle Theme
</button>
```

### JavaScript API (`window.BFYTheme`)
```javascript
// Toggle Theme (Light <-> Dark)
BFYTheme.toggleTheme();

// Set Specific Theme ('light' | 'dark' | 'auto')
BFYTheme.setTheme('dark');

// Get Currently Active Effective Theme ('light' | 'dark')
console.log(BFYTheme.getCurrentEffectiveTheme());
```

---

## 🛠️ Development & Build Scripts

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Watch SCSS Changes**:
   ```bash
   npm run watch
   ```

3. **Build Production Assets** (Compiles both `blockify.css` and minified `blockify.min.css`):
   ```bash
   npm run build
   ```

---

## 📁 Repository Structure

```
bfy-framework/
├── css/
│   ├── blockify.css          # Expanded CSS
│   └── blockify.min.css      # Minified Production CSS
├── js/
│   └── blockify.js           # Core JS & JIT Engine & Dark Mode API
├── scss/
│   ├── _variables.scss       # Design Tokens & Breakpoint Definitions
│   ├── _colors.scss          # Color Tokens & Dark Mode Overrides
│   ├── _grid.scss            # 12-Column Grid
│   ├── _flexbox.scss         # Flexbox Utilities
│   └── blockify.scss         # Main SCSS Entry Point
└── demo/
    ├── index.html            # Documentation Overview & Live Inspector
    └── colors.html           # Color Palette & Theme Demo
```

---

## 📄 License

[MIT License](LICENSE)
