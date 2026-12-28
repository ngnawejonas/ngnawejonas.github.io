# Personal Webpage

## Local development

This repo expects Ruby `3.2.0` via `.ruby-version`.

Fastest option from this repo:

```bash
./bin/bootstrap
./bin/server
```

Then open `http://127.0.0.1:4000`.

To do a one-off verification build instead of serving:

```bash
./bin/build
```

If you prefer running Bundler directly, make sure your shell is using the repo Ruby first. The scripts above already force `rbenv` to use the version from `.ruby-version`.

## Docker

Build and run the site in Docker:

```bash
docker build -t personal-webpage .
docker run --rm -p 4000:4000 personal-webpage
```

## French version

The French pages live in `_pages/fr/` and are served under `/fr/` (e.g. `/fr/publications/`). Every page has a language switch (EN / FR) in the header, which goes to the same page in the other language.

- Interface text (buttons, labels, map controls) for both languages is in `_data/i18n.yml`.
- Data entries are translated next to the English text with a `_fr` field, e.g. `body_fr` in `_data/news.yml`, `role_fr` in `_data/experience.yml`, `excerpt_fr` / `tagline_fr` in a publication's front matter, `summary_fr` in a talk's. Without a `_fr` field the English text is shown, so a new entry can be added in English first.
- Month names in free-text dates ("Nov 2026 – present") are translated automatically.
- Map places are translated in the `fr:` block at the end of `_data/journey.yml`.
- Individual publication and talk pages are English only; on those pages the switch goes to the French list.
