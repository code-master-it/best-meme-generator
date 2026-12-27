# Best Meme Generator

A modern, browser-based meme generator that makes it easy to turn any image into a custom meme. Upload a picture, add your message, adjust the typography, position the text directly on the canvas, and share or download the finished result.

## Features

### Create

- Upload an image from your device and preview it on a canvas
- Add text to the top and bottom of the meme
- Choose the text size
- Drag text freely across the image to position it exactly where you want
- Generate and save the final meme as a PNG

### Share

- Share the finished image through the device's native share sheet
- Send memes directly to supported social apps such as WhatsApp, Facebook, and Twitter/X
- Download the PNG and upload it manually when native file sharing is unavailable

> Native sharing requires a secure context (HTTPS or localhost) and a browser that supports the Web Share API with file sharing. For best compatibility, use the download option as a fallback.

## What the app can do

The generator supports the complete meme creation experience, from start to finish. Users can upload an image, add text to the top and bottom, choose the text size, and freely drag the text across the canvas to find the perfect composition.

Once the meme is ready, it can be saved as a PNG or shared through the device's native share sheet to supported social apps, including WhatsApp, Facebook, and Twitter/X. A direct download is always available as an accessible fallback for manual sharing.

## Requirements

- **Node.js:** 24.15.0
- **Yarn:** 4.19.0

The included `.nvmrc` and `.tool-versions` files configure the project's Node.js version for nvm and asdf. The version declared in `package.json` is used as the Yarn package-manager setting.

## Setup

1. Install Node.js 24.15.0.
2. Enable Corepack if it is not already available:

   ```bash
   corepack enable
   ```

3. Install the project dependencies:

   ```bash
   yarn install
   ```

## Run locally

Start the development server:

```bash
yarn start
```

The app will open in your default browser, normally at `http://localhost:3000`.

## Test

Run the test suite in watch-off mode:

```bash
CI=true yarn test --watchAll=false
```

## Build

Create a production build:

```bash
yarn build
```

The generated files are placed in the `build/` directory and can be deployed as a static site.

## Deployment

The project includes Netlify configuration. It builds with Yarn and publishes the `build/` directory. Privacy and terms routes are also configured for single-page application routing.

## Search visibility

- The initial HTML provides Portuguese search and social metadata; the app updates it for the selected language and legal pages after JavaScript runs. Social crawlers that do not execute JavaScript will see the initial metadata on every route.
- Languages currently share URLs and depend on browser storage, so they are not independently indexable. To target searches in all three languages, use distinct, crawlable URLs and provide matching server-rendered or prerendered content, canonical URLs and reciprocal `hreflang` links.
- Once the production domain is confirmed, configure canonical URLs, an absolute-URL sitemap referenced by `robots.txt`, and a consistent redirect to the preferred domain. Add a real social preview image and its absolute URL as well.
- Consider prerendering the homepage and legal pages so crawlers receive their content and page-specific metadata in the initial HTML. Verify indexed pages and submit the sitemap in Google Search Console; measure real-world performance with PageSpeed Insights and Search Console.

These improvements help discovery and presentation but do not guarantee indexing or search rankings.

## Copyright

Copyright © 2026 Renata Marques and Alessandro Barros. All rights reserved.

This software is proprietary and confidential. Unauthorized copying, distribution, modification or commercial use is prohibited.
