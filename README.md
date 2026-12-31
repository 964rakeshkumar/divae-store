# Divaé

A multi-brand women's store for **divaé.store**, selling cosmetics, clothing, footwear and accessories.

## Run locally

```bash
npm install
npm run dev
```

## Build for hosting

```bash
npm run build
```

This stays a Vite app. Cloudflare Workers serve `dist` and the `/api/chat` shopping assistant from `wrangler.jsonc`.

For the assistant while developing, run the Worker in one terminal and the Vite app in another:

```bash
npm run build
npm run dev:api
npm run dev
```

Workers AI has no local simulator. After `npx wrangler login`, `wrangler dev` calls the real model. The model name is in `src/chat-config.js`.

## Add or edit catalogue items

Do not edit components to add stock. Use the data files:

- `src/data/categories.js` — the four worlds and their sub-items
- `src/data/brands.js` — sample houses
- `src/data/products.js` — products, prices, shades, sizes and colours
- `src/config.js` — store details and the WhatsApp number

Brand names, prices and pictures in the current catalogue are clearly fake placeholders. Do not publish real brand names or logos until they are confirmed.

## WhatsApp orders

Set `whatsappNumber` in `src/config.js` with digits only, including the country code. The product page and bag then open WhatsApp with the product, house, size or shade, and price already filled in.

## Features

- Four category tabs, mega menu, mobile bottom navigation and filter sheets
- Shop by Brand with search and A–Z listing
- Filters, sorting, search, wishlist, bag and empty states
- Product pages and WhatsApp ordering
- Shopping assistant that searches the catalogue first, then asks Workers AI
