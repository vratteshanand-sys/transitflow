# TransitFlow — LinkedIn launch draft

Status: prepared only; not posted. This wording is safe before deployment because it links to source and does not claim the latest version is live.

## Copy-ready post

A search box that looks finished but does nothing is still unfinished.

I found that in TransitFlow, my Sydney transport interface prototype, and used this update to make the basic interactions work.

You can now search the sample routes by line or mode, use Train and Metro shortcuts, manage saved journeys and open map links. The device page also shows how many journeys are saved and lets you clear them with confirmation.

One detail matters: the departures, fares, weather and alerts are demonstration data. This is not a live journey planner.

As a cybersecurity student building with AI assistance, I am learning to look beyond the screen design: does the action work, what data leaves the device, and are the claims clear?

Lint, TypeScript, production build, search tests and HTTP route checks passed. Full browser interaction testing is still pending.

Source: https://github.com/vratteshanand-sys/transitflow

Which transport-app interaction frustrates you most?

#StudentDeveloper #Nextjs #WebDevelopment #Sydney #BuildInPublic

## Visual sequence

1. Show the visible demo-data notice on the dashboard.
2. Search metro and show the filtered sample route.
3. Save a journey and open Trips.
4. Open device settings and show saved-trip controls.
5. Open Map and explain that map links are geographic, not live tracking.

Use actual screenshots or a short screen recording. Hide account details and personal data. Do not substitute generated screenshots for evidence.

## Add after deployment verification

Add the exact Vercel production URL returned by the service only after READY status and page/API checks. Do not reuse an old Base44 URL as proof of the new release.
