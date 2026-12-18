# Rachit Chaddha — Portfolio

Editorial Next.js portfolio for Rachit Chaddha (Data Engineer). Built with Next.js App Router, React, TypeScript, and CSS — zero extra animation libraries.

## Features
- Predominantly white (`#FFFFFF`) editorial design with charcoal typography (`#202020`), selective violet (`#7654D6`), and playful yellow (`#F3C943`) accents.
- Animated curved yellow underline with three bulb-like decorative strokes under the name (draws on load, gently bounces on hover).
- Original interactive yellow mascot holding a teddy bear (idle float, occasional waving hand, blinking, teddy hug, cursor tracking, click greetings, reduced-motion safe).
- Subtle cursor-reactive white-and-silver (`#E9E9EF`) chessboard background that fades cleanly back to plain white when idle and disables on touch devices.
- Minimal navigation (`About`, `Skills`, `Experience`, `Contact`, `Let's Connect`) with project impact woven into Experience.
- Redacted downloadable resume (`public/resume.pdf`) with zero phone numbers anywhere on the site or metadata.

## Local Development
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production Check
```bash
npm run build
```

## Deploy to Vercel via GitHub
1. Replace the files in your repository with the contents of this folder (keeping `.git` intact).
2. Commit and push to `main`:
   ```bash
   git add .
   git commit -m "Redesign portfolio with playful hero, animated mascot, and chessboard cursor effect"
   git push origin main
   ```
3. Vercel detects the push and automatically rebuilds and redeploys using default Next.js settings.
