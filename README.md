<h1 align="center" style="position: relative;">
  <br>
    DevsparkShop Theme
  <br>
</h1>

A premium Shopify OS 2.0 theme built for luxury e-commerce. Features a complete design system, accessible components, internationalization support, and advanced commerce functionality including wishlists, product recommendations, and concierge contact pages.

**Version:** 2.0.0  
**Platform:** Shopify OS 2.0  
**Theme Author:** DevsparkShop

<p align="center">
  <a href="./LICENSE.md"><img src="https://img.shields.io/badge/License-MIT-green.svg" alt="License"></a>
</p>

## 🎯 Key Features

### Commerce
- ✅ **Product Pages** – Dynamic variant selection, gallery, quick add-to-cart, product recommendations, recently viewed
- ✅ **Collections & Search** – Tag-based filtering, sorting, pagination, infinite scroll
- ✅ **Cart & Checkout** – Slide-out cart drawer (AJAX), full cart page, inline quantity controls
- ✅ **Wishlist** – localStorage-based persistent wishlist with add/remove functionality
- ✅ **Product Cards** – Responsive grid with vendor, star ratings, quick-add buttons

### Design & UX
- ✅ **Design System** – Comprehensive CSS variables for colors, spacing, typography, shadows, transitions
- ✅ **Responsive Layout** – Mobile-first breakpoints (480px, 768px, 1024px, 1280px)
- ✅ **Dark Mode Support** – Color tokens support light/dark switching
- ✅ **Typography** – Configurable heading & body fonts, font sizes, weights, line heights, letter spacing
- ✅ **Layout Options** – Full-width, contained, grid-based section building

### Accessibility
- ✅ **Keyboard Navigation** – Focus traps, focus-visible rings, proper focus management
- ✅ **ARIA Support** – Semantic HTML, live regions, aria-labels with i18n interpolation
- ✅ **Color Contrast** – WCAG 2.1 AA compliant colors throughout
- ✅ **Screen Reader Ready** – Proper heading hierarchy, alt text, accessible forms

### Internationalization & Localization
- ✅ **Multi-Language Support** – English, French, Arabic translations (extensible)
- ✅ **RTL Languages** – Automatic direction detection (Arabic, Hebrew, Farsi, Urdu)
- ✅ **Currency Selector** – Locale-aware currency formatting via Intl.NumberFormat
- ✅ **Translation Keys** – 240+ localization keys with interpolation support ({{ title }}, {{ count }}, {{ page }})

### Advanced Sections
- 📄 **Hero Banner** – Full-width hero with CTA, mobile-optimized images
- 🛍️ **Featured Products** – Dynamic grid with show/hide controls (vendor, rating, CTA)
- 👥 **Product Recommendations** – Shopify's native product recommendations section
- 📚 **Blog** – Article grid, pagination, categorization
- 📸 **Client Stories** – Testimonial/case study section
- ✨ **Luxury Promo** – Promotional card with CTAs
- 👔 **Concierge Contact** – Service request & appointment booking forms with error/success messaging

### Developer Experience
- ✅ **Modular Architecture** – Clean separation of sections, blocks, snippets
- ✅ **Schema-Driven Customization** – Theme Editor integration for all components
- ✅ **Liquid Best Practices** – LiquidDoc comments, CSS/JS isolation, semantic HTML
- ✅ **JS Modules** – CartAPI, CartDrawer, QuickAdd, Wishlist, CollectionFilters classes
- ✅ **Comprehensive Config** – Typography, colors, layout, spacing all customizable

## Getting Started

### Prerequisites

Ensure you have the latest Shopify CLI installed:

- [Shopify CLI](https://shopify.dev/docs/api/shopify-cli) – Deploy, preview, and manage themes
- VS Code + [Shopify Liquid Extension](https://shopify.dev/docs/storefronts/themes/tools/shopify-liquid-vscode) – Recommended for development

### Clone & Setup

```bash
# Clone this repository
git clone <repository-url>
cd shopifytheme

# Preview the theme
shopify theme dev

# Upload to your store
shopify theme push
```

## Theme Architecture

```
.
├── assets/                    # Static files (CSS, JS, images, fonts)
│   ├── critical.css          # Global design tokens, utilities, RTL support
│   ├── theme.js              # Commerce modules (Cart, QuickAdd, Wishlist, etc.)
│   └── ...
├── blocks/                    # Reusable component blocks
│   ├── group.liquid          # Container block for layout composition
│   └── text.liquid           # Text block with style options
├── config/                    # Theme configuration
│   ├── settings_schema.json  # Theme Editor settings (typography, colors, layout)
│   └── settings_data.json    # Default settings values
├── layout/                    # Page wrapper templates
│   ├── theme.liquid          # Main document shell with i18n setup
│   └── password.liquid       # Password-protected store layout
├── locales/                   # Translation files
│   ├── en.default.json       # English (master, 240+ keys)
│   ├── fr.json               # French translations
│   └── ar.json               # Arabic translations (RTL)
├── sections/                  # Full-width page components
│   ├── header.liquid         # Navigation, mobile menu, currency selector, account links
│   ├── footer.liquid         # Footer with links, copyright, meta
│   ├── main-product.liquid   # Product page with options, gallery, recommendations
│   ├── cart.liquid           # Full cart page with line items, summary, checkout
│   ├── cart-drawer.liquid    # Slide-out cart drawer for AJAX updates
│   ├── collection.liquid     # Collection page with filtering, sorting
│   ├── collections-grid.liquid # All collections browsing
│   ├── search.liquid         # Search results with filters
│   ├── blog.liquid           # Article list with pagination
│   ├── article.liquid        # Single article with comments
│   ├── featured-products.liquid # Curated product grid with options
│   ├── hero-banner.liquid    # Hero section with CTA
│   ├── client-stories.liquid # Testimonials/case studies
│   ├── luxury-promo.liquid   # Promotional card
│   ├── product-recommendations.liquid # Native Shopify recommendations
│   ├── contact-concierge.liquid # Service & appointment request forms
│   ├── customer-login.liquid    # Customer login page
│   ├── customer-register.liquid # Customer registration page
│   ├── customer-account.liquid  # Customer account dashboard
│   └── ...
├── snippets/                  # Reusable code fragments
│   ├── product-card.liquid   # Product grid card with image, title, price, CTA
│   ├── cart-drawer-item.liquid # Individual line item in drawer
│   ├── pagination.liquid     # Previous/next page navigation
│   ├── star-rating.liquid    # 5-star product rating display
│   ├── article-card.liquid   # Blog article card
│   ├── image.liquid          # Responsive image with srcset
│   ├── css-variables.liquid  # Design system token output
│   └── meta-tags.liquid      # SEO meta tags, social sharing
└── templates/                 # Page type definitions
    ├── index.json            # Homepage template
    ├── product.json          # Product page template
    ├── collection.json       # Collection page template
    ├── cart.json             # Cart page template
    ├── blog.json             # Blog listing template
    ├── article.json          # Article page template
    ├── page.json             # Generic page template
    ├── search.json           # Search results template
    ├── gift_card.liquid      # Gift card page
    └── ...
```

## Design System

### Color Tokens
The theme includes a comprehensive color palette customizable via Theme Editor:

```liquid
--color-primary         /* Brand/CTA color */
--color-secondary       /* Secondary actions */
--color-text            /* Primary text */
--color-text-muted      /* Secondary text */
--color-border          /* Dividers, input borders */
--color-bg              /* Background */
--color-overlay         /* Modal/drawer overlay */
--color-sale            /* Sale/discount badges */
```

### Spacing Scale
```css
--space-1   /* 4px  */
--space-2   /* 8px  */
--space-3   /* 12px */
--space-4   /* 16px */
--space-5   /* 20px */
/* ... up to space-16 (64px) */
```

### Typography
- **Heading Font:** Configurable (default: Inter)
- **Body Font:** Configurable (default: system stack)
- **Font Sizes:** clamp() for responsive scaling
- **Letter Spacing:** Customizable per element
- **Line Heights:** Configurable ranges

### Responsive Breakpoints
```liquid
$mobile:     480px   /* Phones */
$tablet:     768px   /* Tablets */
$desktop:    1024px  /* Desktops */
$wide:       1280px  /* Wide screens */
```

## Core JavaScript Modules

### CartAPI
Shopify Cart API wrapper for AJAX-based cart management:

```javascript
CartAPI.get()              // Fetch current cart
CartAPI.add(variantId, qty) // Add item to cart
CartAPI.update(key, qty)   // Update quantity
CartAPI.remove(key)        // Remove item
```

### CartDrawer
Slide-out drawer controlled by header cart button. Automatically syncs with AJAX cart updates.

```javascript
CartDrawer.open()          // Show drawer
CartDrawer.close()         // Hide drawer
CartDrawer.toggle()        // Toggle visibility
```

### QuickAdd
Quick "Add to Cart" buttons on product cards with loading states and validation.

### Wishlist
localStorage-based persistent wishlist:

```javascript
Wishlist.add(productId)    // Add to wishlist
Wishlist.remove(productId) // Remove from wishlist
Wishlist.has(productId)    // Check if in wishlist
Wishlist.getAll()          // Get all wishlist items
```

### CollectionFilters
Tag-based collection filtering and sorting:

```javascript
CollectionFilters.applyFilter(tag)  // Filter by tag
CollectionFilters.sort(sortBy)      // Sort (featured, newest, price)
CollectionFilters.reset()           // Clear filters
```

## Localization & i18n

### Translation Keys (240+ keys)
All user-facing text uses the Liquid `t` filter with translation keys:

```liquid
{{ 'sections.header.open_menu' | t }}
{{ 'products.quick_add_to_cart' | t }}
{{ 'general.pagination.page' | t: page: paginate.current_page, pages: paginate.pages }}
```

### Supported Languages
- **English** (en.default.json) – Master translations
- **French** (fr.json) – Complete French translations
- **Arabic** (ar.json) – RTL-aware Arabic translations

### RTL Support
Automatic direction detection for RTL languages (Arabic, Hebrew, Farsi, Urdu):

```liquid
{% if localization.locale.iso_code == 'ar' or 'he' or 'fa' or 'ur' %}
  <!-- RTL layout applied -->
{% endif %}
```

CSS handles RTL automatically via `[dir="rtl"]` selectors:

```css
[dir="rtl"] .component {
  direction: rtl;
  text-align: right;
  margin-inline: var(--space-4); /* Logical property */
}
```

### Currency Formatting
Locale-aware currency formatting using native Intl.NumberFormat:

```javascript
new Intl.NumberFormat(locale, {
  style: 'currency',
  currency: currencyCode
}).format(amount);
```

## Development Workflow

### Add a Translation Key
1. **Extract hardcoded text** from any section/snippet
2. **Add to `locales/en.default.json`** with hierarchical key structure
3. **Add translations** to `locales/fr.json`, `locales/ar.json`
4. **Use in templates:** `{{ 'scope.key' | t }}`

Example:
```json
{
  "sections": {
    "hero": {
      "title": "Welcome to our store"
    }
  }
}
```

```liquid
<h1>{{ 'sections.hero.title' | t }}</h1>
```

### Create a New Section
1. Create file: `sections/my-section.liquid`
2. Add HTML markup, optional blocks support via `{% content_for 'blocks' %}`
3. Add `{% stylesheet %}` for scoped CSS
4. Add `{% javascript %}` for interactive behavior (optional)
5. Add `{% schema %}` JSON with Theme Editor settings
6. Translate all labels using `t:` prefix in schema

Example:
```liquid
<div class="my-section">
  {{ section.settings.title }}
</div>

{% stylesheet %}
  .my-section { padding: var(--space-8); }
{% endstylesheet %}

{% schema %}
{
  "name": "t:general.my_section",
  "settings": [{
    "type": "text",
    "id": "title",
    "label": "t:labels.title",
    "default": "My Section"
  }]
}
{% endschema %}
```

### Create a New Snippet
Snippets are reusable code fragments. Always include LiquidDoc header:

```liquid
{% doc %}
  Renders a button.

  @param {string} text - Button label
  @param {string} [url] - Optional link URL
  @param {string} [style] - Button style (primary, secondary)

  @example
  {% render 'button', text: 'Click me', url: '/shop' %}
{% enddoc %}

<a href="{{ url }}" class="btn btn--{{ style }}">
  {{ text }}
</a>
```

## Performance & Best Practices

### CSS/JS Loading
- `{% stylesheet %}` and `{% javascript %}` tags are component-scoped (appears once per page)
- `critical.css` loads synchronously for immediate paint
- All JS assets load deferred to prevent render-blocking

### Image Optimization
- Responsive `<img>` tags with `srcset` and `sizes`
- Native Shopify image URL generation with `width` and `crop`
- WebP support via `image_url` filter
- Lazy loading via `loading="lazy"` attribute

### Accessibility
- Semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`)
- ARIA labels on interactive elements
- Focus management for modals/drawers
- Color contrast WCAG 2.1 AA compliant
- Keyboard-navigable (Tab, Shift+Tab, Escape for modals)

### Browser Support
- Modern evergreen browsers (Chrome, Firefox, Safari, Edge)
- CSS Grid, Flexbox, custom properties
- Fetch API for AJAX cart
- LocalStorage for wishlist

## Build & Deploy

### Local Development
```bash
shopify theme dev
```
Opens theme at http://127.0.0.1:9292/

### Preview Link
```bash
shopify theme dev --store=your-store.myshopify.com
```

### Upload Theme
```bash
shopify theme push
```

### List Remote Themes
```bash
shopify theme list
```

## Git Commit History

The theme has evolved through 15+ commits:

| Commit | Feature |
|--------|---------|
| 1ae6745 | Initial Shopify theme structure with base configs |
| 25ac277 | Color scheme & styling updates |
| 823e192 | Dark mode support |
| 1ae6745 | Search section enhancement |
| ee0996f | Color updates & improved styling |
| f3e7cd6 | Concierge contact page with service forms |
| 06efb7f | Client stories, luxury promo sections |
| d8cfc3d | Hero banner & featured products |
| f3ef5a3 | Header logo with brand fallback |
| 8edf230 | Main product section & image optimization |
| 78cc651 | Customer account templates & blog pagination |
| b336544 | Theme v2.0.0, typography & color settings |
| 816d43b | Wishlist, recently viewed, product recommendations |
| 6fc41f4 | Concierge form enhancements |
| 0f83633 | Contact form improvements |
| 797011f | **Localization & accessibility (Latest)** – Full i18n/l10n (EN/FR/AR), RTL support, WCAG 2.1 AA compliance |

## File Statistics

- **Sections:** 25+ modular components
- **Snippets:** 8 reusable fragments
- **Locales:** 3 languages (EN, FR, AR)
- **Translation Keys:** 240+ with interpolation support
- **Theme Settings:** 40+ customizable options
- **CSS Variables:** 50+ design tokens
- **JS Modules:** 5 core commerce modules

## Testing

### Manual Testing
- Test each section in Theme Editor
- Verify cart drawer AJAX sync
- Test wishlist add/remove
- Test collection filters
- Test mobile responsiveness (480px, 768px)
- Test RTL layouts in Arabic
- Test keyboard navigation (Tab, Shift+Tab, Escape)

### Browser DevTools
- Chrome DevTools: Performance, Accessibility, Lighthouse
- Check for console errors
- Test with screen reader (NVDA, JAWS, VoiceOver)

## Documentation Files

- [AGENTS.md](./AGENTS.md) – Comprehensive theme development guide for AI agents
- [CONTRIBUTING.md](./CONTRIBUTING.md) – Contribution guidelines
- [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) – Community standards
- [CLAUDE.md](./CLAUDE.md) – Claude AI assistant instructions
- [copilot-instructions.md](./copilot-instructions.md) – GitHub Copilot context

## Support & Resources

- **Shopify Theme Development:** https://shopify.dev/docs/storefronts/themes
- **Liquid Reference:** https://shopify.dev/docs/api/liquid
- **Theme Editor API:** https://shopify.dev/docs/api/admin-rest/2024-01/resources/theme
- **Shopify CLI:** https://shopify.dev/docs/api/shopify-cli

## License

Licensed under the [MIT License](./LICENSE.md).

## Credits

**DevsparkShop Theme v2.0.0**  
A modern, accessible Shopify OS 2.0 theme with full internationalization support and a comprehensive design system.
