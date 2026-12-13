# KhetSathi

A no-build farming assistant prototype. The static interface can be opened locally; live AI is served by a Cloudflare Worker at `POST /api/chat`.

## Public pilot

- Public URL: https://khetsathiai.kameshkatuke.workers.dev
- Cloudflare Worker name: `khetsathiai`
- The same-origin `/api/chat` endpoint is live on this deployment.
- This pilot is advisory. Agricultural decisions, especially pesticide use and disease confirmation, require local expert verification.

## Free pilot architecture

- Cloudflare Workers serves the website on a free `workers.dev` address.
- The Worker handles the same-origin chat endpoint and serves the static site assets.
- A Workers AI binding named `AI` runs Gemma 4 for text and crop-image conversations.
- The app does not save conversations or photos to a database. Conversation context is held in browser memory for the current page session.

Cloudflare currently includes 10,000 Workers AI Neurons per day on the Free plan. Workers Free also has a daily request limit. When limits are reached, requests can fail until the daily reset; higher AI usage requires a paid Workers plan. Quotas and terms may change.

## Agricultural guidance

- The AI chat is scoped as a crop advisor for Indian farmers, focused on practical crop and soil health, irrigation, pests, crop nutrition, sowing, harvest, storage, and farm planning; unrelated questions are redirected to farming topics.
- The repository includes a small curated agriculture knowledge dataset at `data/agriculture-guidance.js`.
- It retrieves topic-specific guidance for crops, irrigation, weather, market, and pesticide safety and adds that context to the Gemma request.
- This is retrieval grounding, not model fine-tuning. No training run or downloadable agricultural model was present in the repository.
- For a production farmer service, replace this baseline with expert-reviewed, locally sourced datasets and track data provenance and review dates.

## Farmer dashboard and crop coverage

- The field panel shows the farmer profile, selected crop, and live weather from Open-Meteo. Use the location button to refresh weather for the current location.
- When location is requested, the app uses the browser coordinates for weather and requests a nearby village/area name from OpenStreetMap's Nominatim service through `/api/reverse-geocode`. Coordinates are rounded to four decimal places for lookup, successful results are cached for 24 hours, and the interface displays OpenStreetMap attribution. The dashboard uses the resolved locality instead of a hard-coded demo farm name, and the lookup does not substitute an arbitrary named point of interest for a village. If lookup fails, the app reports that the area name is unavailable rather than showing coordinates as the place label. Location access is optional; legacy coordinate-only labels prompt the farmer to request a place name again.
- The crop guide includes cereals, pulses, oilseeds, cash crops, plantation crops, spices, vegetables, fruits, and fodder crops commonly grown across India.
- Crop cards support category filtering and search, and can start a location-aware farming conversation.

## Offline emergency guide

- The Emergency Guide provides cached crop, weather, pest, chemical-safety, heat, flood, and livestock checks.
- English, Hindi, and Marathi content is included in the first offline version.
- A service worker caches the main interface so the guide and crop dashboard can open again after a connection loss.

## Crop calendar

- Choose a state, crop, and compatible season to see general sowing, irrigation, field-check, and harvest stages.
- Save selected plans locally as reminder entries for future reference.
- Calendar guidance is baseline planning information, not a substitute for local agronomic advice.

## Market prices

- Browse reference mandi prices by state, district, and commodity.
- Refresh requests the data.gov.in AGMARKNET resource through `/api/market-prices`.
- After a successful refresh, recent live records are available to market-related AI questions for this page session. Replies identify the AGMARKNET/data.gov.in source and each record date separately from the fetch time; reference prices are never sent as live data.
- Set a `DATA_GOV_API_KEY` Worker variable to enable live official records.
- If the live source is unavailable or unconfigured, the interface clearly shows reference prices instead of presenting them as live.
- The selling-decision planner estimates net proceeds for one crop and quantity using displayed mandi modal prices or a farmer-entered buyer offer, with separate transport and mandi fees per destination and shared field-level costs. It shows a per-quintal break-even estimate and can save comparisons on the device.
- Net proceeds are planning estimates, not a selling recommendation or income guarantee. Reference data must not be treated as today's quote; verify current buyer offers, grade, fees and deductions before making a sale.

## Field profiles

- Add and manage multiple field profiles with crop, variety, soil, irrigation, area, sowing date, location, and notes.
- Select a field to include it as context in live AI conversations.
- Field profiles are stored in browser local storage for this device.

## Weather alerts

- Uses Open-Meteo forecast data for rain, heat, wind, thunderstorm, and frost warnings.
- Recent Open-Meteo current conditions and dated forecast values are also supplied to AI chats. Replies should identify the source and time and should not treat the device's default Nashik forecast as the farmer's field location unless confirmed.
- Alert preferences are saved locally.
- Refreshes for the current location or the default Nashik coordinate.
- Forecast warnings are advisory and do not replace official meteorological alerts.

## Voice interaction

- Microphone input uses the browser SpeechRecognition API with a locale selected from the app language.
- Recognized questions are sent automatically after speech ends; users can stop recognition by pressing the microphone button.
- Assistant replies can be read aloud using browser speech synthesis, with replay/stop controls.
- Speech recognition and playback availability and voice quality depend on the browser and installed language voices.

## Expert consultation

- The consultation form prepares a summary locally and does not submit or save it.
- Farmers can copy the summary and choose whether to paste it into Kisan Sarathi; details are shared with that service only if the farmer submits them there.
- The page links to the ICAR Farmers' Corner and Kisan Sarathi as official starting points. It does not claim to verify individual experts or provide a live KVK directory.

## Remaining pilot tools

- The input-cost planner and yield/profit tracker estimate field budgets and seasonal results locally.
- Government scheme pages link to official portals without claiming eligibility or submitting applications.
- Community reports remain in browser storage and are not publicly published.
- Sign-up and login use Supabase Authentication; app records remain on the device and are not synced to the account.
- Account and sync provides JSON export/import and local data clearing.
- The admin dashboard summarizes only local saved-record counts.

## Monetization pilot

- The Plans & Pilot page presents a proposed ₹299/season farmer pack and a partner-funded FPO/NGO/cooperative pilot as offers to validate, not active subscriptions.
- The season-pack value proposition includes the selling-decision planner for comparing estimated net proceeds after costs; the price is still a willingness-to-pay hypothesis, not a working paid subscription.
- Interest buttons open the device share sheet or copy a message; no lead is sent to KhetSathi and no payment is collected.
- The pilot registration form records role, district, crop, pilot size and consent locally. CSV export is available for the partner running the pilot; no lead is uploaded.
- Before charging farmers, run a small single-crop pilot, measure verified farmer outcomes, and confirm willingness to pay. For real sales, configure a business contact route, payment provider, server-side payment verification, subscription/refund handling, and privacy/terms disclosures. Never promise crop outcomes or expert response times that are not delivered.

## Testing and accessibility

- Run `node --check app.js` before deployment.
- Run `git diff --check` to catch whitespace errors.
- Keyboard users can press the visible Skip to main content link and use existing focus indicators.
- Views are responsive, navigation includes accessible labels, live statuses announce saves and errors, and reduced-motion preferences are respected.
- Browser smoke-test each primary view, local save/reload behavior, the skip link, mobile navigation, and image upload at narrow and desktop widths.

## Crop diagnosis history

- Add crop, growth stage, observed symptoms, and approximate affected area before reviewing a photo. These details accompany the image only after the farmer chooses to review it.
- The last five reviewed cases, including reduced-size image previews and case details, are stored in this browser's local storage and can be reopened or cleared.
- On a deployed app, reviewed photos and details are sent to the configured AI service for processing. The local-file demo does not perform an AI diagnosis.
- Image analysis is advisory and cannot confirm a disease; verify important concerns with a local agricultural officer.

## Pesticide and fertilizer enquiries

- KhetSathi assists with crop, district, growth-stage, soil-test, symptom, and product-history information.
- Exact brands, doses, mixing rates, application quantities, timing, waiting periods, and region-specific combinations are not invented.
- Exact decisions should come from approved labels, CIB&RC records, Maharashtra agricultural authorities, soil-testing laboratories, or a qualified local officer.

## Deploy

1. Connect the GitHub repository to a Cloudflare Worker using **Workers Builds**.
2. Set the production branch to `main` and the deploy command to `npx wrangler deploy`.
3. Keep the build command empty. `wrangler.jsonc` configures the Worker, static assets, and the Workers AI binding named `AI`.
4. Add the `SUPABASE_URL` and `SUPABASE_ANON_KEY` Worker variables if enabling accounts.
5. Deploy and open the `workers.dev` URL. Test a text question, a crop photo, and email sign-up/login.

`worker.js` routes `POST /api/chat` to `functions/api/chat.js` and `GET /api/reverse-geocode` to `functions/api/reverse-geocode.js`; other requests are served from the static assets directory. The reverse-geocoding endpoint uses Nominatim by default and can be pointed to another HTTPS-compatible provider with the `REVERSE_GEOCODE_URL` Worker variable. Keep usage low-volume and follow the provider's acceptable-use policy. `.assetsignore` prevents server files and local environment files from being uploaded as public assets. If the AI endpoint reports that the service is not configured, confirm the `AI` binding in the deployed Worker's settings and redeploy.

## Supabase accounts

The sidebar supports email/password sign-up, login, and sign-out through Supabase Authentication. Create a Supabase project and enable email authentication. Add `SUPABASE_URL` and `SUPABASE_ANON_KEY` as Worker variables in Cloudflare; use the project's public anon/publishable key only, never a service-role key. The `/api/auth-config` Worker endpoint exposes these two public client settings to the browser. Account credentials and sessions are managed by Supabase; the app does not store passwords. Email confirmation follows the Supabase project's authentication settings.

For local `wrangler dev`, put the same values in the ignored `.dev.vars` file:

```text
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-public-anon-key
```

Without these settings, the app still loads, but sign-up and login report that account setup is incomplete. Signing in does not sync local farm records; JSON export/import remains the backup mechanism.

## Local preview

Open `index.html` directly in a browser. This uses canned demo replies because the Worker is not running locally, and account authentication requires the Worker config endpoint. To test live inference and authentication locally, install Node.js and Wrangler, create `.dev.vars` as described above, and run `npx wrangler dev`; local AI inference still uses the Cloudflare account's free daily allocation.

## Before inviting farmers

- Validate crop guidance with local agricultural experts, such as the relevant Krishi Vigyan Kendra or agricultural university.
- Keep photo-based results framed as possible visual clues, not confirmed diagnoses.
- Never rely on this assistant alone for pesticide selection, dosage, or application decisions.
- Tell pilot users that text and photos are sent to the AI service for processing. Do not collect personal or sensitive farm information in this first version.
- Monitor AI usage and keep the launch within the free quota.
