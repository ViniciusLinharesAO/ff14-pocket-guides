# FF14 Pocket Guides

An unofficial, visual, quick-reference companion for Final Fantasy XIV duties. Designed to be useful before a fight and while playing, on a phone or in a narrow window beside the game.

## Product vision

Find a duty quickly, identify the current boss or mechanic, and understand what to do at a glance. Prioritize actions that prevent deaths, massive damage and wipes. Expand details when learning a fight; never sacrifice readability for completeness.

- Summary-first guides, with optional detailed chronological walkthroughs.
- Animated, interactive arena diagrams and concise explanations; static diagrams for simple mechanics.
- Duty Roulette navigation alongside a general catalog, search, filters and personal unlock tracking.
- One boss at a time by default, with a full-duty overview available.
- Role-aware guidance, encounter difficulty and strategy selection.
- Mobile-first, responsive, compact-friendly, dark by default.
- Public, static site on GitHub Pages; no login, backend or database. Preferences stay in the browser.

## Project status

Live at **https://rannieryjesuino.github.io/ff14-pocket-guides/** (deployed from `main` by GitHub Actions). The MVP is a static React/TypeScript app with search, Duty Roulette and catalog browsing, unlock tracking, animated arena diagrams and draft guides for the five representative duties. **All guide content is an AI-assisted draft pending maintainer review.** See [implementation notes](docs/implementation.md).

## Running locally

```sh
npm install
npm run dev      # start the dev server
npm run check    # typecheck, lint, unit/content tests and production build
npm run preview  # serve the production build
```

## Documentation

- [Product specification](docs/product-spec.md)
- [UX guidelines](docs/ux-guidelines.md)
- [Architecture](docs/architecture.md)
- [Content production and validation](docs/content-guidelines.md)
- [Roadmap and MVP acceptance](docs/roadmap.md)
- [MVP implementation notes](docs/implementation.md)
- [Agent instructions](AGENTS.md)

## Contributions

Issues and pull requests are welcome. All contributions, including AI-assisted guides, require maintainer approval before publication. No autonomous guide generation or publishing.

## Language and license

The initial site will be in English; Brazilian Portuguese is the first planned additional language. The code is licensed under [MIT](LICENSE). Final Fantasy XIV and its associated trademarks and third-party materials belong to their respective rights holders. The MIT license does not grant rights over those materials. The official role icons in `public/third-party/square-enix/` are Square Enix materials used under its Materials Usage Policy and are not MIT-licensed; see the [notice](public/third-party/square-enix/NOTICE.md). This is an independent fan project, not affiliated with or endorsed by Square Enix.
