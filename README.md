# Tempo.

The Next.js website for the free Android countdown timer Tempo. It includes a feedback form, privacy policy, and terms of use. The legal pages use the name Tempodot.

## Run locally

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Set the Android download link

Set `NEXT_PUBLIC_TEMPO_DOWNLOAD_URL` to override the download URL in your deployment environment before building. For local development, set it in `.env.local` and restart the server. When unset, it defaults to the GitHub v1.0 APK release.

## Feedback submissions

Copy `.env.example` to `.env.local` for local development and fill in the feedback variables. Set them in the hosting environment for deployments.

- `TEMPO_FEEDBACK_API_URL` is the complete Worker URL, including `/api/feedback`. Set it in the Next.js server runtime.
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is the public site key for the website hostname. Set it before starting the dev server or building for production. Keep the verification secret in the Worker.

The browser sends feedback to the same-origin Next.js `/api/feedback` route. Next.js relays it to the Worker, which verifies Turnstile tokens and delivers feedback by email. The Worker may apply its hourly allowance to a shared Next.js connection IP. For local or staging tests, use a test endpoint and a site key for that environment.

## Verify a production build

```sh
npm run lint
npm run build
```
