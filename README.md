# TransitFlow

A Sydney public transport interface prototype built with Next.js, React and Tailwind CSS. The current departure cards, fares, weather and disruption alerts are demonstration data, not live transport information. Use official transport services for real journeys.

## Features

- Responsive dashboard, alerts, map placeholder, trips and profile pages.
- Journey cards for trains, metro, buses and light rail, shown in Sydney time.
- Saved journeys persist in browser storage and appear on the Trips page.
- Native sharing, with clipboard fallback and clear failure feedback.
- Keyboard-accessible save buttons and a skip-to-content link.

Favourites stay on the current device/browser and disappear if its storage is cleared. The map and profile are prototypes, with no account service or routing integration.

## Run and check

Install with `npm ci`, then use `npm run dev`. `npm run lint` checks source quality and `npm run build` checks a production build. Set `NEXT_PUBLIC_SITE_URL` to the real deployment origin before publishing so metadata points to the correct host.

## Before connecting live data

Add a verified transport provider, show when results were fetched, handle missing or stale services, and validate fares and disruptions against that provider. Until then keep the demo notice visible. No paid transport API has been connected.
