# TransitFlow

A Sydney public transport interface prototype built with Next.js, React and Tailwind CSS. The current departure cards, fares, weather and disruption alerts are demonstration data, not live transport information. Use official transport services for real journeys.

## Features

- Responsive dashboard, alerts, location/map links, trips and device-settings pages.
- Working demo-route search by line/mode and train/metro shortcuts.
- Saved-route count and a confirmed local-data clear action.
- Journey cards for trains, metro, buses and light rail, shown in Sydney time.
- Saved journeys persist in browser storage and appear on the Trips page.
- Native sharing, with clipboard fallback and clear failure feedback.
- Keyboard-accessible save buttons and a skip-to-content link.

Favourites stay on the current device/browser and disappear if its storage is cleared. Maps open OpenStreetMap externally; opening the current-location link shares the displayed coordinates with that provider. No account service, live tracking or routing integration is connected.

## Run and check

Install with `npm ci`, then use `npm run dev`. `npm run lint` checks source quality and `npm run build` checks a production build. Set `NEXT_PUBLIC_SITE_URL` to the real deployment origin before publishing so metadata points to the correct host.

## Before connecting live data

Add a verified transport provider, show when results were fetched, handle missing or stale services, and validate fares and disruptions against that provider. Until then keep the demo notice visible. No paid transport API has been connected.

## Release and deployment preparation

See [RELEASE.md](RELEASE.md) for Vercel configuration, verification results and release limitations. Separate LinkedIn copy and a screenshot sequence are in [PROJECT_POSTS.md](PROJECT_POSTS.md). Deployment configuration is prepared; no new Vercel production release is claimed until its status is verified.
