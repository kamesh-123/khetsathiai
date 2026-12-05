# KhetSathi

A no-build farming assistant prototype. The static interface can be opened locally; live AI is served by a Cloudflare Pages Function at `POST /api/chat`.

## Free pilot architecture

- Cloudflare Pages hosts the website on a free `pages.dev` address.
- Cloudflare Pages Functions exposes the same-origin chat endpoint.
- A Workers AI binding named `AI` runs Gemma 4 for text and crop-image conversations.
- The app does not save conversations or photos to a database. Conversation context is held in browser memory for the current page session.

Cloudflare currently includes 10,000 Workers AI Neurons per day on the Free plan. Pages Functions also have a daily request limit. When limits are reached, AI replies can stop until the daily reset; usage above the AI allocation requires a paid Workers plan. Quotas and terms may change.

## Deploy

1. Create a GitHub repository and add this project's files. A private repository is suitable.
2. In Cloudflare, open **Workers & Pages**, create a Pages project, and connect the repository.
3. Set the production branch to `main`. Leave the build command empty and set the build output directory to `.`.
4. After the first deployment, open the Pages project settings and add a **Workers AI** binding named `AI` for the production environment.
5. Redeploy the project. Open the `pages.dev` URL and test a text question and a crop photo.

The `functions/api/chat.js` file maps to `/api/chat`. If that route returns an AI configuration error, confirm the `AI` binding name and redeploy.

## Local preview

Open `index.html` directly in a browser. This uses canned demo replies because the Cloudflare function is not running locally. To test live inference locally, install Node.js and Wrangler and configure the Workers AI binding; local AI inference still uses the Cloudflare account's free daily allocation.

## Before inviting farmers

- Validate crop guidance with local agricultural experts, such as the relevant Krishi Vigyan Kendra or agricultural university.
- Keep photo-based results framed as possible visual clues, not confirmed diagnoses.
- Never rely on this assistant alone for pesticide selection, dosage, or application decisions.
- Tell pilot users that text and photos are sent to the AI service for processing. Do not collect personal or sensitive farm information in this first version.
- Monitor AI usage and keep the launch within the free quota.
