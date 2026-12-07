# Pure Havoc — Shopify Theme

A Shopify Online Store theme for Pure Havoc, with a monochrome editorial look inspired by the visual style and motion of [grvnth.xyz](https://grvnth.xyz/).

## Storefront design

- A full-height, centered homepage hero with the newest published product featured automatically.
- Four floating glass forms, soft ambient light, gentle pointer parallax, and scroll reveals.
- Magnetic hero buttons, a sweeping highlight, pointer glow, and polished product-card hover effects.
- Instrument Serif headlines with Inter body text, monochrome styling, and glass-like buttons.
- A **Featured** product grid that updates from the store’s products and sorts newest first.
- Shopify cart, product, collection, and theme editor features, with reduced-motion support.

## Theme source

The repository root contains the Shopify theme code:

- `assets/` — custom Pure Havoc styles and motion source
- `blocks/` — theme blocks
- `config/` — theme settings and configuration
- `layout/` — storefront layout files
- `locales/` — translations
- `sections/` — storefront sections, including the custom hero and product list
- `snippets/` — reusable Liquid components
- `templates/` — page templates, including the homepage

The downloadable theme ZIP includes the full `assets/` folder and all files needed to install the theme in Shopify.

## Preview or install in Shopify

1. Download `purehavoc-shopify-theme-fixed.zip` from this repository.
2. In Shopify admin, open **Online Store → Themes**.
3. Choose **Add theme → Upload zip file** and select the ZIP.
4. Preview the uploaded theme first. Publish it from Shopify only when you’re happy with the preview.

Updating files in GitHub keeps the source and version history up to date. It does not automatically publish changes to the live Shopify store.

## Product selection note

The homepage reads products from Shopify’s `collections.all` and sorts the products available to Liquid by `published_at`. For large catalogs, Shopify’s Liquid collection pagination limit can affect which products are available to this theme code.
