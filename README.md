# Tempo website

The Next.js landing page for Tempo, a free Android countdown timer. The website includes a feedback form, privacy policy, and terms of use.

## Run locally

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Set the Android download link

Set `NEXT_PUBLIC_TEMPO_DOWNLOAD_URL` to the official store or download URL in your deployment environment before building. For local development, set it in `.env.local` and restart the server. When unset, the download section displays the release status.

## Feedback submissions

The website sends feedback directly to the Cloudflare Worker. The Worker allows the production origin `https://tempo.dsourav.com`, verifies Turnstile tokens, and delivers feedback by email.

For a local or staging integration test, set `NEXT_PUBLIC_TEMPO_FEEDBACK_API_URL` to a test endpoint that allows the preview origin and `NEXT_PUBLIC_TURNSTILE_SITE_KEY` to a site key for that environment. Set these before starting the development server or building. Keep the matching verification secret in the Worker.

## Verify a production build

```sh
npm run lint
npm run build
```
