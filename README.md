# KhetSathi

A no-build farming assistant prototype. The static interface can be opened locally; live AI is served by a Cloudflare Worker at `POST /api/chat`.

## Free pilot architecture

- Cloudflare Workers serves the website on a free `workers.dev` address.
- The Worker handles the same-origin chat endpoint and serves the static site assets.
- A Workers AI binding named `AI` runs Gemma 4 for text and crop-image conversations.
- The app does not save conversations or photos to a database. Conversation context is held in browser memory for the current page session.

Cloudflare currently includes 10,000 Workers AI Neurons per day on the Free plan. Workers Free also has a daily request limit. When limits are reached, requests can fail until the daily reset; higher AI usage requires a paid Workers plan. Quotas and terms may change.

## Deploy

1. Connect the GitHub repository to a Cloudflare Worker using **Workers Builds**.
2. Set the production branch to `main` and the deploy command to `npx wrangler deploy`.
3. Keep the build command empty. `wrangler.jsonc` configures the Worker, static assets, and the Workers AI binding named `AI`.
4. Deploy and open the `workers.dev` URL. Test a text question and a crop photo.

`worker.js` routes `POST /api/chat` to `functions/api/chat.js`; other requests are served from the static assets directory. `.assetsignore` prevents server files and local environment files from being uploaded as public assets. If the AI endpoint reports that the service is not configured, confirm the `AI` binding in the deployed Worker's settings and redeploy.

## Local preview

Open `index.html` directly in a browser. This uses canned demo replies because the Worker is not running locally. To test live inference locally, install Node.js and Wrangler and run `npx wrangler dev`; local AI inference still uses the Cloudflare account's free daily allocation.

## Before inviting farmers

- Validate crop guidance with local agricultural experts, such as the relevant Krishi Vigyan Kendra or agricultural university.
- Keep photo-based results framed as possible visual clues, not confirmed diagnoses.
- Never rely on this assistant alone for pesticide selection, dosage, or application decisions.
- Tell pilot users that text and photos are sent to the AI service for processing. Do not collect personal or sensitive farm information in this first version.
- Monitor AI usage and keep the launch within the free quota.
