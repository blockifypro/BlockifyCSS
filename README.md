# BlockifyCSS Framework

BFY is a modern, mobile-first SCSS flexbox and grid framework packed with layout tools, scroll animations, fluid typography, and a dynamic JIT (Just-in-Time) color parser.

## Features

- **Responsive Grid System**: 12-column grid (`bfy-grid-cols-1` to `12`) with breakpoint modifiers (`mob:`, `tab:`, `desk:`).
- **Flexbox Utilities**: Easy alignment, justification, and layout classes.
- **Fluid Typography**: Built-in CSS `clamp()` means your font sizes (`bfy-fs-1` to `bfy-fs-6`) automatically scale smoothly between mobile and desktop.
- **Scroll Animations**: Add `.bfy-animate-on-scroll` to any element along with entrance animations like `.bfy-slideInUp` or `.bfy-zoomIn`.
- **Dynamic JIT Colors**: Use arbitrary colors on the fly! e.g., `bfy-bg-[#253685]`, `bfy-text-[tomato]`. No CSS compilation required.

## Installation

1. Clone or download the repository.
2. Link the CSS and JS files in your HTML:
```html
<link rel="stylesheet" href="css/blockify.css">
<script src="js/blockify.js"></script>
```
3. Run `npm install` if you wish to modify the SCSS files.

## Development

To compile the SCSS to CSS during development:
```bash
npm run watch
```

To build for production (minified):
```bash
npm run build:min
```

## Documentation

View the included HTML files (like `index.html`, `grid.html`, `flexbox.html`, `animations.html`, etc.) in your browser for detailed documentation and interactive examples of all framework components.

## License

MIT License
