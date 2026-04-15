# Cypress Web Test Suite

E2E UI and API tests for [SauceDemo](https://www.saucedemo.com) using Cypress.

**Stack:** Cypress 13 · JavaScript · Mochawesome Reports

---

## What's Tested

| Spec | Tests |
|---|---|
| `login.cy.js` | Valid login, locked-out user, wrong password, empty fields |
| `inventory.cy.js` | Product count, sorting (price/name), cart badge, button state |
| `cart.cy.js` | Items in cart, remove item, cart persistence, continue shopping |
| `checkout.cy.js` | Full checkout, form validation (missing name/zip), cancel |
| `api.cy.js` | GET / POST / PUT / PATCH / DELETE against JSONPlaceholder API |

---

## Project Structure

```
cypress-web-tests/
├── cypress/
│   ├── e2e/            # Test specs
│   │   ├── login.cy.js
│   │   ├── inventory.cy.js
│   │   ├── cart.cy.js
│   │   ├── checkout.cy.js
│   │   └── api.cy.js
│   ├── fixtures/       # Test data (users.json, checkout.json)
│   ├── pages/          # Page Objects (LoginPage.js, InventoryPage.js)
│   └── support/
│       ├── commands.js # Custom commands
│       └── e2e.js      # Global setup
├── cypress.config.js
└── package.json
```

---

## Setup

**Requirements**
- Node.js 16+
- npm

```bash
git clone <your-repo-url>
cd cypress-web-tests
npm install
```

---

## Running Tests

Open Cypress Test Runner (interactive, watch mode):
```bash
npm run cy:open
```

Run all tests headless:
```bash
npm run cy:run
```

Run a specific spec:
```bash
npm run cy:run:login
npm run cy:run:cart
npm run cy:run:checkout
npm run cy:run:api
```

Run headed (see the browser):
```bash
npm run cy:run:headed
```

Run in Chrome specifically:
```bash
npm run cy:run:chrome
```

---

## Test Reports

After a headless run, reports are at:
```
cypress/reports/index.html
```

Includes charts, test durations, and embedded screenshots for failures.

---

## Custom Commands

Defined in `cypress/support/commands.js`:

| Command | Description |
|---|---|
| `cy.login(user, pass)` | Logs in via the UI |
| `cy.loginBypass()` | Logs in using `cy.session()` — skips the login UI for faster test setup |
| `cy.addToCartByName(name)` | Finds a product by name and adds it to cart |

`cy.loginBypass()` is used in most tests. Cypress caches the session so the login only happens once per run, not before every single test — this cuts test time significantly on larger suites.

---

## API Tests

`api.cy.js` uses `cy.request()` to test [JSONPlaceholder](https://jsonplaceholder.typicode.com) — a free public REST API. No API key needed.

Covers:
- `GET /posts` — response length and schema
- `GET /posts/:id` — single resource and 404 handling
- `POST /posts` — create and verify response body
- `PUT /posts/:id` — full update
- `PATCH /posts/:id` — partial update
- `DELETE /posts/:id` — deletion returns 200
- `GET /users` — email format check

Cypress handles API tests in the same framework as UI tests, so there's no need to switch tools.

---

## Configuration

Test credentials and base URL are in `cypress.config.js` under `env`:

```js
env: {
  validUser: 'standard_user',
  validPass: 'secret_sauce',
  lockedUser: 'locked_out_user',
}
```

In real projects, sensitive values go in a `.env` file or CI environment variables — never committed.

---

## SauceDemo Test Accounts

| Username | Behavior |
|---|---|
| `standard_user` | Normal user — all features work |
| `locked_out_user` | Login blocked — error shown |
| `performance_glitch_user` | Slow load times |

Password for all accounts: `secret_sauce`
