# TransitFlow release preparation

Sydney transport interface prototype with sample departures, route search, saved trips and external map links.

## Current status

Source fixes and launch preparation are tracked in this repository. Vercel deployment is blocked pending authorization of the existing project workspace. There is no verified Vercel production URL for this release. LinkedIn content is drafted, not posted.

## Vercel settings

Import this GitHub repository with **Root Directory left at the repository root**. The committed `vercel.json` supplies its build settings. Do not select an inner artifact folder: the pnpm projects use shared workspace libraries.

Framework: Next.js. Install: `npm ci --ignore-scripts`. Build: `npm run build`. Metadata, robots and sitemap use Vercel’s production-domain system variable automatically, including on preview builds. `NEXT_PUBLIC_SITE_URL` can explicitly override it for another host.

## Verified checks

Lint, TypeScript, production build and two search tests passed. Production HTTP checks passed for /, filtered /trips, empty results, /map and /profile. Full browser interaction testing is pending.

## Release verification

1. Deploy the main-branch commit and wait for READY. A queued deployment is not evidence that it is live.
2. Open the returned production URL and test navigation/deep links, empty states and mobile layout.
3. Recheck saved data and error feedback on the deployed origin; browser storage is separate for each origin.

## Scope and limitations

All departures, fares, weather and alerts are samples. No account service or verified live transport integration. Saves remain in the browser. Opening an external location link shares its displayed coordinates with OpenStreetMap.

## Launch materials

Use `PROJECT_POSTS.md` for the separate LinkedIn draft and an actual screenshot/recording sequence. Post only wording that matches the version you checked. The current draft deliberately does not claim a new live deployment.

## Rollback

Vercel retains earlier deployments. Promote the previous known-good production deployment if a release check fails. Revert the source release commit rather than force-pushing history. Do not clear users' browser data as part of rollback.
