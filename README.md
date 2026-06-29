# qa-work

[![Playwright Tests](https://github.com/Arshad021/qa-work/actions/workflows/playwright.yml/badge.svg)](https://github.com/Arshad021/qa-work/actions/workflows/playwright.yml)

QA automation portfolio built with [Playwright](https://playwright.dev/). It demonstrates UI and API test coverage written with the Page Object Model, custom fixtures, cross-browser execution, and CI on every push.

> Tests run against public sandbox targets — [SauceDemo](https://www.saucedemo.com) for UI and [JSONPlaceholder](https://jsonplaceholder.typicode.com) for API — so the suite is fully reproducible and safe to share. No client data is included.

## Tech stack

- **Playwright Test** (`@playwright/test`) — runner, assertions, request API
- **JavaScript** (Node 20)
- **Page Object Model** for maintainable UI tests
- **GitHub Actions** for continuous integration

## Project structure

```
qa-work/
├── pages/                 # Page Objects (Login, Inventory, Cart, Checkout)
├── fixtures/              # Custom fixtures (page objects + logged-in session)
├── test-data/             # Test data (users)
├── tests/
│   ├── ui/                # UI specs: login, inventory, checkout
│   └── api/               # API specs: CRUD against JSONPlaceholder
├── playwright.config.js   # Cross-browser config, reporters, baseURL
└── .github/workflows/     # CI pipeline
```

## Getting started

```bash
npm install
npx playwright install   # download browsers
cp .env.example .env      # optional, has sensible defaults
```

## Running tests

```bash
npm test              # all tests, all browsers
npm run test:ui       # UI suite only
npm run test:api      # API suite only
npm run test:headed   # watch them run in a browser
npm run report        # open the HTML report
```

## What this demonstrates

- **Page Object Model** — UI logic kept out of specs for readability and reuse
- **Custom fixtures** — injected page objects and a pre-authenticated session
- **UI coverage** — auth (positive/negative), catalogue, sorting, end-to-end checkout
- **API coverage** — GET/POST/PUT/DELETE with status and response-body assertions
- **Cross-browser** — Chromium, Firefox, WebKit
- **CI** — runs on every push/PR, uploads the HTML report as an artifact
- **Good hygiene** — no committed secrets; credentials read from env

## CI

The [workflow](.github/workflows/playwright.yml) installs dependencies and browsers, runs the full suite, and uploads the Playwright HTML report. The badge above goes green after the first push.
