# Tempo website

The Next.js landing page for Tempo, a free Android countdown timer. The website includes the feedback demo, privacy policy, and terms of use.

## Run locally

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Set the Android download link

Set `NEXT_PUBLIC_TEMPO_DOWNLOAD_URL` to the official store or download URL in your deployment environment before building. For local development, set it in `.env.local` and restart the server. When unset, the download section displays the release status.

The feedback form validates and clears entries in the browser. The feedback page includes the developer’s email address for contacting them directly.

## Verify a production build

```sh
npm run lint
npm run build
```
