

<p align="center">
  <img src=".github/banner.jpeg"  alt="Organization Logo" />
</p>

## Description

Static site inspired by Japanese personal blogs from the early 2000s. The visual goal is deliberately Y2K. Made with ❤️ for the cosplayer I date.

**Live demo:** https://blueberry-icecherry-cosplay.netlify.app/

## Screenshots

|  |  |
| :--: | :---: |
| ![previw](/.github/screenshots/screenshot01.png) | ![previw](./.github/screenshots/screenshot02.png) |
| ![previw](/.github/screenshots/screenshot03.png) | ![previw](/.github/screenshots/screenshot04.png) |

## Tech stack

- [Astro](https://astro.build) with Content Collections
- Plain CSS (no styling frameworks), using the [Inter](https://rsms.me/inter/) typeface
- [pnpm](https://pnpm.io/)

## Commands

All commands are run from the root of the project, from a terminal:

| Command        | Action                                       |
| :------------- | :------------------------------------------- |
| `pnpm install` | Installs dependencies                        |
| `pnpm dev`     | Starts local dev server at `localhost:4321`  |
| `pnpm build`   | Builds the production site to `./dist/`      |

## Project structure

```
src/
├── components/        # Reusable visual components
├── content/           # Editable data
│   ├── events.json    # Events
│   └── sets.json      # Photo sets
├── layouts/           # Base layout and metadata
├── pages/             # Astro routes
├── scripts/           # Carousel/lightbox interactivity
└── styles/            # Global CSS and component styles
public/
└── images/            # Images referenced from the JSON files
```

## Adding content


### A Event

Add an object to `src/content/events.json`:

```json
{
    "id": "1",
    "month": "SEP",
    "day": "01",
    "eventName": "Expo Anime Monclova",
    "city": "Monclova",
    "cosplay": "Lili · Tekken 8",
    "details": "Photocard booth + fotos + mini meet."
}
```
### A Set

Add an object to `src/content/sets.json`:

```json
{
    "id": "1",
    "setTitle": "Bocchi",
    "setDescription": "Set casual inspirado en Bocchi the Rock!",
    "setPatreon": "https://patreon.com/",
    "setShop": "https://www.google.com/",
    "setGumroad": "",
    "img": "/images/sets/bochi.JPG",
    "captionTitle": "Bocchi the Rock!",
    "captionDesc": "Casual set"
}
```
The images used by the JSON files live in `public/images/`, so their paths must start with `/images/`.

## Technical decisions

The site avoids UI frameworks and carousel libraries to keep its footprint small. The lightbox uses the native `<dialog>` element, supports keyboard navigation, and adapts its layout for mobile screens using dynamic viewport units (`dvh`) and iOS safe areas.



## License

[MIT licensed](https://opensource.org/license/MIT).
