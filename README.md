# Stylist

**A wardrobe app that dresses you to look taller.** Pick a style you like, and Stylist builds
an outfit from your own clothes using simple proportion rules: high-rise trousers, cropped
jackets, tonal shoes and clean vertical lines, so your legs look longer.

<p>
  <img src="docs/screenshots/outfits.jpg" width="200" alt="Today's outfit">
  <img src="docs/screenshots/closet.jpg" width="200" alt="Wardrobe">
  <img src="docs/screenshots/pair-it.jpg" width="200" alt="Pairing assistant">
  <img src="docs/screenshots/buy-next.jpg" width="200" alt="What to buy next">
</p>

## Features

- **Outfit generator:** an outfit for the style you pick (outerwear, top, bottom, shoes,
  accent), with a figure that shows the torso-to-legs split and why each piece helps.
- **17 styles:** Y2K, streetwear, techwear, gorpcore, poetcore, "dad style", old money and more,
  each with its own colours and pieces.
- **Wardrobe:** 33 starter pieces, filters by type, add your own items.
- **Pairing assistant:** choose one item and see what to wear with it, and why.
- **What to buy next:** finds gaps in your wardrobe, for example "no high-rise trousers yet",
  and suggests the pieces that unlock the most new outfits.
- **Height simulator:** shows how trouser rise, jacket length and shoe colour change the
  visual height.

## Two versions

| Folder | What it is |
| --- | --- |
| [`App.js`](App.js) | The mobile app: React Native with Expo SDK 57, one screen file, runs on Android and iOS |
| [`web/`](web/) | The same app as a plain HTML, CSS and JavaScript page, no build step: open `web/index.html` in a browser |

## Run it

```bash
npm install
npx expo start        # scan the QR code with Expo Go on your phone
```

For the web version, open `web/index.html` in any browser.

## How it was made

This is my personal project. I came up with the idea and the style rules, chose the 17 styles
and tested the app on my Android phone. The code was written with an AI coding assistant,
working from my plans and feedback.
