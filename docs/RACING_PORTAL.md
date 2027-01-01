# Racing team portal

The original cinematic home and scroll-linked stack remain intact. The home links into the racing and partnership sections after the stack. This branch replaces example car and driver content with CMS-backed records.

## Editing the site

Start `npm run dev` and open `/admin/index.html` on the local Next.js URL printed in the terminal (usually http://localhost:3000). Tina uses a local GraphQL service on port 4001. Local changes save to the JSON files in `content/`. Refresh the relevant page to see changes; commit your content and deploy a new build to publish them.

| Tina collection | Public route | Editable content |
| --- | --- | --- |
| Racing programme | / and /racing | Team name, introduction, example-data disclosure |
| Calendar & race results | /racing#calendar and /racing#results | Event names, series, rounds, dates, times, venue, status, images, official links, car results |
| Race cars | /team#cars | Entry numbers, model names, photos, technical specs |
| Driver line-up | /team#drivers | Driver name, assigned car number, nationality, biography, portrait, highlights |
| Partnerships & sponsors | /partnerships | Offers and possible benefits, approved partner logos, partner websites, email |

Create one document per race, driver or car. Set race status to completed to show its results in the archive. Enter both race date and time; the UI displays the resulting timestamp in UTC. End must be after start. Finishing positions are positive integers; points can be zero. DNF, DNS and DSQ deliberately display no finishing position. Cancelled races are not considered for countdowns.

Race result drivers and car numbers are entered as text, so historical classifications do not change when current driver profiles change. When adding a current driver, set the matching car number manually. The example roster and calendar are fictional: replace them with authorized team data, approved photos and logos, and actual race results before turning off the example-content disclosure.

## Cloud publishing

The local editor does not require TinaCloud credentials. For hosted CMS editing each buyer needs their own TinaCloud project connected to the repository and correct branch, with authorized media manager accounts. Configure these environment variables in the hosting provider or a gitignored .env.local:

- NEXT_PUBLIC_TINA_CLIENT_ID
- TINA_TOKEN
- NEXT_PUBLIC_TINA_BRANCH (target Git branch; can be derived from Git or the deployment environment)

`npm run build` generates a local-only admin without credentials, or a TinaCloud admin when both values are supplied. Without cloud credentials the public site can be deployed, but the admin cannot save to the deployed host. Use a cloud-connected production build for remote editing. The public pages read the Git-backed content at build time, so Git commits must trigger a deployment. The original hardcoded Tina credential has been removed from the configuration; rotate that old token before deployment because it was present in the previous Git history and generated admin files. Never commit credentials.

The partnership email opens the sponsor's mail client when configured. Without one, the demo enquiry link previews the existing form; that form does not deliver messages. A live delivery endpoint is a separate integration.

The media source register is in `docs/CURATED_MEDIA.md`. Example race photos are reference imagery only and do not imply affiliation or endorsement.

## Verification

With the local dev server running, run `node scripts/check-racing.mjs` to check the public and admin routes. Set `SITE_URL=http://localhost:3001` if your server uses port 3001. To test a real CMS save, add `--write-test`; it changes only the fictional spring race, checks its updated public page, then restores the original content. Use the write test only with the demonstration records and a local editor.
