# Pure Havoc — Shopify Theme

A Shopify Online Store theme for Pure Havoc, styled with a dark editorial streetwear look and motion inspired by the energy of [grvnth.xyz](https://grvnth.xyz/).

## What’s included

- A custom editorial homepage hero with the newest published product and its product link.
- A **Featured** product grid that updates from the store’s products and sorts newest first.
- The transparent Pure Havoc logo in `assets/pure-havoc-logo.png`.
- Dark styling, subtle grain, glass-like details, hover effects, and scroll reveals.
- Reduced-motion support and Shopify’s existing cart, product, collection, and theme editor features.

## Theme source

The repository root contains the Shopify theme. The main Shopify folders are:

- `assets/` — styles, scripts, icons, and the Pure Havoc logo
- `blocks/` — theme blocks
- `config/` — theme settings and configuration
- `layout/` — storefront layout files
- `locales/` — translations
- `sections/` — storefront sections, including the custom hero and product list
- `snippets/` — reusable Liquid components
- `templates/` — page templates, including the homepage

## Preview or install in Shopify

1. Download the repository as a ZIP, or use the `purehavoc-shopify-theme.zip` file in this repo.
2. In Shopify admin, open **Online Store → Themes**.
3. Choose **Add theme → Upload zip file** and select the ZIP.
4. Preview the uploaded theme first. Publish it from Shopify only when you’re happy with the preview.

The GitHub source is for editing and version history. Updating files here does not automatically publish changes to the live Shopify store.

## Product selection note

The homepage reads products from Shopify’s `collections.all` and sorts the products available to Liquid by `published_at`. For large catalogs, Shopify’s Liquid collection pagination limit can affect which products are available to this theme code.
