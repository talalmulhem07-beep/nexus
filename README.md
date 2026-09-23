# Nexus Contracting & Trading

A React website for a general contracting and trading company with:

- Four public pages: Home, About Us, Services, Contact Us
- English and Arabic content
- Light and dark modes
- Central public theme variables for colors, fonts, and font sizes
- Frontend-only contact form that opens the user's email app
- Netlify Function visitor counter for deployed visitor numbers

## Project Structure

```text
client/             React + Vite frontend
netlify/functions/  Netlify serverless functions
client/public/styles/theme.css
                    Public design variables for colors, fonts, and font sizes
```

## Run Locally

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Frontend: `http://127.0.0.1:5173`

## Change Brand Style Later

Edit this one file:

```text
client/public/styles/theme.css
```

It contains the public CSS variables for:

- Brand colors
- Light and dark palettes
- Font families
- Font sizes
- Spacing and shadows

## Contact Form

The contact form now uses `mailto:` and does not require a backend. To change the recipient email, edit both language blocks in:

```text
client/src/data/content.js
```

## Visitor Counter

The homepage visitor counter uses a Netlify Function with Netlify Blobs when deployed. During local development, it falls back to browser storage.

Netlify settings:

```text
Build command: npm run build
Publish directory: client/dist
Functions directory: netlify/functions
```
