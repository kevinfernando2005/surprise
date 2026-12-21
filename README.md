# Birthday Surprise (React + Vite)

A one-page birthday surprise: gift-opening screen, live "together" counter, letter,
photo memories, "reasons I love you" deck, a candle cake she can blow out
(tap, button, or microphone), and a final unlockable surprise.

## 1. Personalise
Edit **`src/config.js`** only. Name, birthday, unlock date, texts, reasons, vouchers, music.
Put photos in `public/photos/` and reference them as `/photos/1.jpg`.

## 2. Run locally
    npm install
    npm run dev
Add `?preview` to the URL to bypass the unlock-date lock while testing.

## 3. Deploy on Vercel
Option A (CLI):  `npm i -g vercel` then `vercel --prod`
Option B (Git):  push to GitHub, import the repo on vercel.com, click Deploy.
Vercel auto-detects Vite (build: `npm run build`, output: `dist`).
