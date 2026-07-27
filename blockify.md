# ⚡ BlockifyCSS v1.2 - AI Prompt & Developer Migration Guide

> **AI Instruction Note:** Read this document to understand the syntax, architecture, utility classes, component structures, and conversion mappings of **BlockifyCSS**. Use this guide to instantly migrate standard CSS, Tailwind CSS, or Bootstrap code into pure, high-performance BlockifyCSS markup.

---

## 🎯 Core Framework Principles for AI Code Generators

1. **Mandatory Class Prefix:** All BlockifyCSS utility and component classes are prefixed with `bfy-` (e.g., `bfy-btn`, `bfy-bg-primary`, `bfy-card`, `bfy-w-100`).
2. **Client-Side JIT Syntax:** For arbitrary measurements or custom hex colors, use bracket syntax:
   - `bfy-[property]-[value]` (e.g., `bfy-w-[350px]`, `bfy-h-[80vh]`, `bfy-bg-[#0f172a]`, `bfy-fs-[18px]`).
3. **Responsive Prefixes:** Breakpoints follow WordPress & Elementor standards:
   - Mobile: `mob:` (max 767.98px)
   - Tablet: `tab:` (min 768px)
   - Desktop: `desk:` (min 1024px)
   - Widescreen: `desk-xl:` (min 1440px)
   - *Example:* `class="bfy-w-100 desk:bfy-w-[500px] mob:bfy-d-none"`
4. **Dynamic Hover Prefix:** Append `hover:bfy-*` for smooth hover transitions (0.2s ease):
   - Arka Plan: `hover:bfy-bg-primary`, `hover:bfy-bg-danger`
   - Yazı: `hover:bfy-text-primary`, `hover:bfy-text-success`
   - Kenarlık: `hover:bfy-border-primary`
   - Buton: `hover:bfy-btn-danger`, `hover:bfy-btn-success`
5. **Theme Switching & Presets:** Zero-flicker dark mode is built-in. Set `data-theme="light"`, `dark`, `cyberpunk`, `emerald`, or `sunset` on `<html>`.

---

## 🔄 Quick Migration Cheat-Sheet (Tailwind / Bootstrap -> BlockifyCSS)

| Tailwind CSS | Bootstrap 5 | **BlockifyCSS Equivalent** |
| :--- | :--- | :--- |
| `bg-indigo-600 text-white px-4 py-2 rounded-full` | `btn btn-primary rounded-pill` | `<button class="bfy-btn bfy-btn-primary bfy-btn-pill">` |
| `flex items-center justify-between` | `d-flex align-items-center justify-content-between` | `<div class="bfy-d-flex bfy-align-items-center bfy-justify-content-space-between">` |
| `backdrop-blur-md bg-white/20` | `glass-card` | `<div class="bfy-bg-glass-md">` |
| `grid grid-cols-1 md:grid-cols-3 gap-4` | `row row-cols-1 row-cols-md-3 g-4` | `<div class="bfy-grid bfy-grid-cols-1 tab:bfy-grid-cols-3 bfy-gap-4">` |
| `w-[320px] h-[450px]` | N/A | `<div class="bfy-w-[320px] bfy-h-[450px]">` |
| `hover:bg-red-600` | N/A | `<button class="bfy-btn bfy-btn-light hover:bfy-btn-danger">` |

---

## 📖 29 Core Modules Detailed Technical Specification

---

### 1. 🪗 Accordion
- **Classes:** `.bfy-accordion`, `.bfy-accordion-item`, `.bfy-accordion-button`, `.bfy-accordion-collapse`
- **Behavior:** Clicking a `.bfy-accordion-button` automatically opens its content and closes siblings.
- **Conversion Example:**
  ```html
  <div class="bfy-accordion">
    <div class="bfy-accordion-item">
      <button class="bfy-accordion-button">Akordeon Başlığı</button>
      <div class="bfy-accordion-collapse show">
        <p class="bfy-p-3">Akordeon detay içeriği...</p>
      </div>
    </div>
  </div>
  ```

---

### 2. 🚨 Alerts
- **Classes:** `.bfy-alert`, `.bfy-alert-success`, `.bfy-alert-danger`, `.bfy-alert-warning`, `.bfy-alert-info`, `.bfy-alert-close`
- **Attributes:** `data-bfy-dismiss="alert"`
- **Conversion Example:**
  ```html
  <div class="bfy-alert bfy-alert-success">
    <span>İşlem tamamlandı!</span>
    <button type="button" class="bfy-alert-close" data-bfy-dismiss="alert">&times;</button>
  </div>
  ```

---

### 3. 📐 Alignment
- **Text Alignment:** `.bfy-text-left`, `.bfy-text-center`, `.bfy-text-right`
- **Flex Alignment:** `.bfy-align-items-start`, `.bfy-align-items-center`, `.bfy-align-items-end`, `.bfy-justify-content-start`, `.bfy-justify-content-center`, `.bfy-justify-content-end`, `.bfy-justify-content-space-between`, `.bfy-justify-content-space-around`

---

### 4. ✨ Animations
- **Classes:** `.bfy-animate-on-scroll`, `.bfy-slideInUp`, `.bfy-fadeIn`, `.bfy-zoomIn`, `.bfy-pulse`
- **Behavior:** Triggered via IntersectionObserver when scrolled into view.
- **Conversion Example:**
  ```html
  <div class="bfy-card bfy-animate-on-scroll bfy-slideInUp">
    Aşağıdan kayarak gelen animasyonlu kart.
  </div>
  ```

---

### 5. 🏷️ Badges
- **Color Variants:** `.bfy-badge-primary`, `.bfy-badge-secondary`, `.bfy-badge-success`, `.bfy-badge-danger`, `.bfy-badge-warning`, `.bfy-badge-info`, `.bfy-badge-dark`, `.bfy-badge-light`
- **Shapes:** `.bfy-badge-pill`
- **Status Dot:** `.bfy-badge-dot` (6px pulsing live status indicator)
- **Conversion Example:**
  ```html
  <span class="bfy-badge bfy-badge-primary bfy-badge-pill">Öne Çıkan</span>
  <span class="bfy-badge-dot bfy-badge-success"></span> Canlı Sistem
  ```

---

### 6. 🖼️ Borders
- **Widths:** `.bfy-border`, `.bfy-border-0`, `.bfy-border-top`, `.bfy-border-bottom`
- **Colors:** `.bfy-border-primary`, `.bfy-border-success`, `.bfy-border-danger`, `.bfy-border-light-emphasis`
- **Radius:** `.bfy-rounded-sm` (4px), `.bfy-rounded-md` (8px), `.bfy-rounded-lg` (16px), `.bfy-rounded-pill` (50rem), `.bfy-rounded-circle` (50%)

---

### 7. 🔘 Buttons
- **Solid Variants:** `.bfy-btn-primary`, `.bfy-btn-secondary`, `.bfy-btn-success`, `.bfy-btn-danger`, `.bfy-btn-warning`, `.bfy-btn-info`, `.bfy-btn-light`, `.bfy-btn-dark`
- **Outline Variants:** `.bfy-btn-outline-primary`, `.bfy-btn-outline-success`, `.bfy-btn-outline-danger`
- **Sizes:** `.bfy-btn-sm` (small), Base (default), `.bfy-btn-lg` (large)
- **Shapes:** `.bfy-btn-rounded`, `.bfy-btn-pill`, `.bfy-btn-circle`, `.bfy-btn-square`, `.bfy-btn-block`
- **Dynamic Hover Overrides:** `.hover:bfy-btn-danger`, `.hover:bfy-btn-success`, `.hover:bfy-btn-primary`
- **Conversion Example:**
  ```html
  <button type="button" class="bfy-btn bfy-btn-primary bfy-btn-pill bfy-btn-lg">
    Ana Buton
  </button>
  <button type="button" class="bfy-btn bfy-btn-light hover:bfy-btn-danger">
    Kırmızı Hover Buton
  </button>
  ```

---

### 8. 🃏 Cards & Glassmorphism
- **Base Card:** `.bfy-card`, `.bfy-card-body`, `.bfy-card-header`, `.bfy-card-footer`
- **Hover Lift:** `.bfy-card-hover-lift` (translates -4px on hover with shadow expansion)
- **Glassmorphism Depth System:**
  - `.bfy-bg-glass-xs` (4px blur)
  - `.bfy-bg-glass-sm` (8px blur)
  - `.bfy-bg-glass` / `.bfy-bg-glass-base` (12px blur)
  - `.bfy-bg-glass-md` (16px blur)
  - `.bfy-bg-glass-lg` (24px blur)
  - `.bfy-bg-glass-xl` (32px blur)

---

### 9. 🎨 Colors & Theme Presets
- **Color Tokens:** `primary`, `primary-emphasis`, `secondary`, `secondary-emphasis`, `success`, `danger`, `warning`, `info`, `light`, `dark`, `body`, `body-emphasis`
- **Theme Presets (`data-theme` attribute):**
  - `"light"`: Modern Indigo Clean
  - `"dark"`: Midnight Slate (`#0f172a`) Zero-Flicker
  - `"cyberpunk"`: Neon Cyan (`#06b6d4`) & Pink
  - `"emerald"`: Deep Forest Mint (`#022c22`)
  - `"sunset"`: Crimson Sunset (`#e11d48`)
- **JS API:** `BFYTheme.setTheme('cyberpunk')`, `BFYTheme.toggleTheme()`

---

### 10. 📦 Container
- **Standard Container:** `.bfy-container` (Desktop: 960px | Widescreen: 1320px | Auto centered)
- **Fluid Container:** `.bfy-container-fluid` (100% width)

---

### 11. 👁️ Display
- **Modes:** `.bfy-d-block`, `.bfy-d-inline-block`, `.bfy-d-flex`, `.bfy-d-grid`, `.bfy-d-none`
- **Responsive Display:** `mob:bfy-d-none`, `tab:bfy-d-block`, `desk:bfy-d-none`

---

### 12. 🔽 Dropdowns
- **Classes:** `.bfy-dropdown`, `data-bfy-dropdown-toggle`, `.bfy-dropdown-menu`, `.bfy-dropdown-item`, `.bfy-dropdown-divider`, `.bfy-dropdown-header`
- **Conversion Example:**
  ```html
  <div class="bfy-dropdown">
    <button class="bfy-btn bfy-btn-primary" data-bfy-dropdown-toggle>Seçenekler ▼</button>
    <div class="bfy-dropdown-menu">
      <a href="#" class="bfy-dropdown-item">Düzenle</a>
      <div class="bfy-dropdown-divider"></div>
      <a href="#" class="bfy-dropdown-item bfy-text-danger">Sil</a>
    </div>
  </div>
  ```

---

### 13. 🧩 Flexbox & Gutters
- **Flex Layout:** `.bfy-d-flex`, `.bfy-flex-col`, `.bfy-flex-row`, `.bfy-flex-wrap`, `.bfy-flex-1`
- **Gutters (Gaps):** `.bfy-g-0` (0px), `.bfy-g-1` (0.25rem), `.bfy-g-2` (0.5rem), `.bfy-g-3` (1rem), `.bfy-g-4` (1.5rem), `.bfy-g-5` (3rem)

---

### 14. 📝 Forms & Floating Labels
- **Base Controls:** `.bfy-form-control`, `.bfy-form-select`, `.bfy-form-label`, `.bfy-form-text`
- **Floating Labels (Collision-Free):** `.bfy-form-floating` (automatically hides placeholder until interaction)
- **Switches & Checks:** `.bfy-form-check`, `.bfy-form-check-input`, `.bfy-form-switch`
- **Conversion Example:**
  ```html
  <div class="bfy-form-floating bfy-mb-3">
    <input type="email" class="bfy-form-control" id="fEmail" placeholder="name@example.com">
    <label for="fEmail">E-Posta Adresi</label>
  </div>

  <div class="bfy-form-check bfy-form-switch">
    <input class="bfy-form-check-input" type="checkbox" id="sw1" checked>
    <label class="bfy-form-check-label" for="sw1">Bildirimleri Al</label>
  </div>
  ```

---

### 15. 📊 Grid System (12-Column)
- **Grid Container:** `.bfy-grid`, `.bfy-grid-cols-12`
- **Spans:** `.bfy-grid-col-span-1` through `.bfy-grid-col-span-12`
- **Responsive Grid:** `bfy-grid-cols-1 tab:bfy-grid-cols-2 desk:bfy-grid-cols-4`

---

### 16. 🪟 Modals
- **Classes:** `.bfy-modal`, `.bfy-modal-dialog`, `.bfy-modal-content`, `.bfy-modal-header`, `.bfy-modal-body`, `.bfy-modal-footer`
- **Attributes:** `data-bfy-modal-target="#modalID"`, `data-bfy-modal-close`
- **Features:** Auto backdrop blur, ESC key listener, scroll lock.

---

### 17. 🧭 Navbar
- **Classes:** `.bfy-navbar`, `.bfy-navbar-brand`, `data-bfy-navbar-toggle="#navId"`, `.bfy-navbar-collapse`, `.bfy-navbar-nav`, `.bfy-nav-item`, `.bfy-nav-link`
- **Behavior:** Toggles mobile menu drawer automatically on small viewports.

---

### 18. 📌 Position & Z-Index
- **Positions:** `.bfy-position-relative`, `.bfy-position-absolute`, `.bfy-position-fixed`, `.bfy-position-sticky`
- **Offsets:** `.bfy-top-0`, `.bfy-bottom-0`, `.bfy-left-0`, `.bfy-right-0`
- **Z-Index:** `.bfy-z-0`, `.bfy-z-10`, `.bfy-z-50`, `.bfy-z-100`, `.bfy-z-9999`

---

### 19. ⏳ Preloader
- **Overlay:** `.bfy-preloader`, `.bfy-preloader.bfy-glass`
- **Delay Attribute:** `data-bfy-preloader-delay="2000"` (milliseconds)
- **JS API:** `BFYPreloader.hide(delay)`
- **Safety:** 5-second max safety fallback prevents permanent page locking.

---

### 20. 📈 Progress Bars
- **Container:** `.bfy-progress`, `.bfy-progress-sm`, `.bfy-progress-lg`
- **Bar Types:** `.bfy-progress-bar`, `.bfy-progress-bar-striped`, `.bfy-progress-bar-animated`
- **Scroll Fill:** `.bfy-progress-fill-on-scroll` with `data-bfy-progress-val="85"`

---

### 21. 📏 Sizing
- **Widths:** `.bfy-w-25`, `.bfy-w-50`, `.bfy-w-75`, `.bfy-w-100`, `.bfy-w-auto`
- **Heights:** `.bfy-h-25`, `.bfy-h-50`, `.bfy-h-75`, `.bfy-h-100`, `.bfy-h-auto`
- **JIT Sizing:** `bfy-w-[420px]`, `bfy-h-[85vh]`

---

### 22. 💀 Skeleton (Shimmer Placeholders)
- **Base:** `.bfy-skeleton`
- **Variants:** `.bfy-skeleton-text`, `.bfy-skeleton-title`, `.bfy-skeleton-avatar`, `.bfy-skeleton-button`

---

### 23. 📐 Spacing (Margin & Padding Scale)
- **Padding:** `.bfy-p-0` (0), `.bfy-p-1` (0.25rem), `.bfy-p-2` (0.5rem), `.bfy-p-3` (1rem), `.bfy-p-4` (1.5rem), `.bfy-p-5` (3rem)
- **Directions:** `pt`, `pb`, `pl`, `pr`, `py`, `px` (e.g., `.bfy-py-3`, `.bfy-px-4`)
- **Margins:** `.bfy-m-0` .. `.bfy-m-5`, `.bfy-mt-*`, `.bfy-mb-*`, `.bfy-ms-auto` (margin-start auto), `.bfy-me-auto`

---

### 24. 🌀 Spinners
- **Border Spinner:** `.bfy-spinner-border` (with color utilities e.g. `.bfy-text-primary`)
- **Grow Spinner:** `.bfy-spinner-grow`

---

### 25. 📋 Tables
- **Classes:** `.bfy-table`, `.bfy-table-striped`, `.bfy-table-hover`, `.bfy-table-bordered`, `.bfy-table-responsive`

---

### 26. 🗂️ Tabs
- **Nav Links:** `.bfy-nav-tabs`, `.bfy-nav-pills`, `data-bfy-tab-target="#paneId"`
- **Content:** `.bfy-tab-content`, `.bfy-tab-pane`, `.bfy-tab-pane.show.active`

---

### 27. 🔔 Toast Notification Engine
- **JS API:** `BFYToast.show(options)`
- **Security:** Automatic XSS HTML escaping built-in.
- **Example:**
  ```javascript
  BFYToast.show({
    title: 'İşlem Başarılı',
    message: 'Verileriniz sunucuya kaydedildi.',
    type: 'success', // success | danger | warning | info
    duration: 4000,
    position: 'top-right' // top-right | top-left | bottom-right
  });
  ```

---

### 28. 💬 Tooltip
- **Attribute:** `data-bfy-tooltip="Tooltip Metni"`
- **Security:** Renders via safe DOM `textContent`. Zero JS setup required.
- **Example:**
  ```html
  <button class="bfy-btn bfy-btn-primary" data-bfy-tooltip="Bilgi almak için tıklayın">
    Hover Me
  </button>
  ```

---

### 29. 🔤 Typography
- **Fluid Sizes:** `.bfy-fs-1` (3.5rem clamp), `.bfy-fs-2`, `.bfy-fs-3`, `.bfy-fs-4`, `.bfy-fs-5`, `.bfy-fs-6`
- **Font Weights:** `.bfy-fw-light` (300), `.bfy-fw-regular` (400), `.bfy-fw-medium` (500), `.bfy-fw-semibold` (600), `.bfy-fw-bold` (700), `.bfy-fw-black` (900)
- **Truncate:** `.bfy-text-truncate`

---

## 🤖 AI Code Conversion Guidelines & Prompt Instructions

When converting existing HTML/CSS or Tailwind code into **BlockifyCSS**:

1. **Replace Generic Buttons:**
   * *From:* `<button class="px-4 py-2 bg-blue-600 text-white rounded">`
   * *To:* `<button class="bfy-btn bfy-btn-primary">`

2. **Replace Tailwind Utilities with BlockifyCSS JIT:**
   * *From:* `<div class="w-[320px] h-[200px] bg-[#1e293b]">`
   * *To:* `<div class="bfy-w-[320px] bfy-h-[200px] bfy-bg-[#1e293b]">`

3. **Convert Dark Mode & Glass Effects:**
   * *From:* `<div class="bg-white/10 backdrop-blur-md dark:bg-slate-900/80">`
   * *To:* `<div class="bfy-bg-glass-md">`

4. **Convert Responsive Breakpoints:**
   * *From:* `<div class="hidden md:block lg:flex">`
   * *To:* `<div class="bfy-d-none tab:bfy-d-block desk:bfy-d-flex">`

5. **Convert Form Control Inputs:**
   * *From:* `<input type="text" class="form-control">`
   * *To:* `<input type="text" class="bfy-form-control">`

---

*BlockifyCSS Framework v1.2 Documentation - Standard Specification for AI & Human Developers.*
