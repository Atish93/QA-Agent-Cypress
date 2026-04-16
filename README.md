# QA-Agent-Cypress — Hybrid Automation Framework

A production-ready **Hybrid Cypress Framework** for both **UI** and **API** automation, designed for scalability, clean separation of concerns, and easy maintainability.

---

## Tech Stack

| Tool                                                                           | Purpose                                  |
| ------------------------------------------------------------------------------ | ---------------------------------------- |
| [Cypress 13](https://cypress.io)                                               | Core test runner (UI + API)              |
| [Faker.js](https://fakerjs.dev)                                                | Dynamic test data generation             |
| [AJV](https://ajv.js.org)                                                      | JSON Schema validation for API responses |
| [Mochawesome](https://github.com/adamgruber/mochawesome)                       | HTML test reports                        |
| [ESLint + Cypress plugin](https://github.com/cypress-io/eslint-plugin-cypress) | Code quality                             |
| [dotenv](https://github.com/motdotla/dotenv)                                   | Environment variable management          |

---

## Folder Structure

```
QA-Agent-Cypress/
├── cypress/
│   ├── e2e/                          # Test specifications
│   │   ├── ui/                       # UI (browser) tests
│   │   │   ├── auth/
│   │   │   │   └── login.spec.cy.js
│   │   │   ├── inventory/
│   │   │   │   └── inventory.spec.cy.js
│   │   │   └── cart/
│   │   │       └── cart.spec.cy.js
│   │   └── api/                      # API (HTTP) tests
│   │       ├── auth/
│   │       │   └── auth.spec.cy.js
│   │       └── users/
│   │           └── users.spec.cy.js
│   │
│   ├── fixtures/                     # Static test data (JSON)
│   │   ├── ui/
│   │   │   ├── login.json
│   │   │   └── inventory.json
│   │   └── api/
│   │       ├── auth.json
│   │       └── users.json
│   │
│   ├── support/
│   │   ├── e2e.js                    # Global support entry point
│   │   │
│   │   ├── commands/                 # Custom Cypress commands
│   │   │   ├── ui/
│   │   │   │   ├── auth.commands.js      # cy.uiLogin(), cy.uiLogout()
│   │   │   │   ├── navigation.commands.js # cy.navigateTo(), cy.assertOnPage()
│   │   │   │   └── element.commands.js   # cy.typeInto(), cy.assertVisible()
│   │   │   └── api/
│   │   │       ├── request.commands.js   # cy.apiGet/Post/Put/Patch/Delete()
│   │   │       └── auth.commands.js      # cy.apiLogin(), cy.apiLogout()
│   │   │
│   │   ├── page-objects/             # Page Object Model (UI)
│   │   │   ├── base/
│   │   │   │   └── BasePage.js           # Shared base class
│   │   │   ├── auth/
│   │   │   │   └── LoginPage.js
│   │   │   ├── inventory/
│   │   │   │   └── InventoryPage.js
│   │   │   └── cart/
│   │   │       └── CartPage.js
│   │   │
│   │   ├── api/                      # API Service Layer
│   │   │   ├── endpoints.js              # Centralised route constants
│   │   │   └── services/
│   │   │       ├── AuthService.js        # /login, /register helpers
│   │   │       └── UserService.js        # /users CRUD helpers
│   │   │
│   │   └── utils/                    # Shared utilities
│   │       ├── dataGenerator.js          # Faker-based test data
│   │       ├── helpers.js                # Generic assertion helpers
│   │       └── schemaValidator.js        # AJV JSON Schema validation
│   │
│   ├── screenshots/                  # Auto-generated on failure
│   └── videos/                       # Auto-generated per run
│
├── cypress.config.js                 # Cypress configuration (multi-env)
├── package.json
├── .env.example                      # Environment variable template
├── .eslintrc.json
└── .gitignore
```

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env
# Edit .env with your credentials
```

### 3. Run tests

```bash
# Open Cypress UI
npm run cy:open

# Run all tests headlessly
npm run cy:run

# Run only UI tests
npm run cy:run:ui

# Run only API tests
npm run cy:run:api

# Run against a specific environment
npm run cy:run:staging
npm run cy:run:prod

# Run in a specific browser
npm run cy:run:chrome
npm run cy:run:firefox
```

---

## Architecture Overview

### Hybrid Design

```
┌─────────────────────────────────────────────────────────────┐
│                     Test Specs (e2e/)                        │
│   ┌─────────────────────┐   ┌─────────────────────────────┐ │
│   │     UI Tests        │   │       API Tests             │ │
│   │  (POM + Commands)   │   │  (Services + Commands)      │ │
│   └──────────┬──────────┘   └────────────┬────────────────┘ │
└──────────────┼─────────────────────────── ┼────────────────┘
               │                            │
   ┌───────────▼──────────────────────────▼──────────────┐
   │                  Support Layer                        │
   │  Page Objects  │  API Services  │  Custom Commands   │
   │  Fixtures      │  Utils         │  Schema Validator  │
   └──────────────────────────────────────────────────────┘
```

### Layer Responsibilities

| Layer            | Location                   | Responsibility                                       |
| ---------------- | -------------------------- | ---------------------------------------------------- |
| **Test Specs**   | `cypress/e2e/`             | Test logic, assertions, business scenarios           |
| **Page Objects** | `support/page-objects/`    | UI element selectors + interaction methods           |
| **API Services** | `support/api/services/`    | Reusable API call wrappers per domain                |
| **Commands**     | `support/commands/`        | Cypress custom commands (auth, navigation, requests) |
| **Fixtures**     | `cypress/fixtures/`        | Static test data per layer (ui/ vs api/)             |
| **Utils**        | `support/utils/`           | Data generation, schema validation, helpers          |
| **Endpoints**    | `support/api/endpoints.js` | Single source of truth for API routes                |

---

## Key Patterns

### Page Object Model (UI)

```js
import LoginPage from '../../support/page-objects/auth/LoginPage';

LoginPage.visit().login('user', 'pass').assertRedirectedToDashboard();
```

### API Service Layer

```js
import { UserService } from '../../support/api/services/UserService';

UserService.createUser('Morpheus', 'leader').then((res) => {
  expect(res.status).to.eq(201);
});
```

### JSON Schema Validation

```js
import { validateSchema } from '../../support/utils/schemaValidator';
import userSchema from '../../fixtures/api/users.json';

cy.apiGet('/users/2').then(({ body }) => {
  validateSchema(body.data, userSchema.schema);
});
```

### Dynamic Test Data

```js
import { DataGenerator } from '../../support/utils/dataGenerator';

const user = DataGenerator.randomUser();
UserService.createUser(user.name, user.job);
```

---

## Environments

Configured in `cypress.config.js`. Switch via `--env environment=<name>` or `TEST_ENV` in `.env`.

| Environment   | UI Base URL                   | API Base URL          |
| ------------- | ----------------------------- | --------------------- |
| `development` | https://www.saucedemo.com     | https://reqres.in/api |
| `staging`     | https://staging.saucedemo.com | https://reqres.in/api |
| `production`  | https://www.saucedemo.com     | https://reqres.in/api |

---

## Test Tags

Tests are tagged in their title for selective execution:

- `[SMOKE]` — critical path, run on every deployment
- `[REGRESSION]` — full regression suite

```bash
# Run only smoke tests (using grep plugin — add as needed)
cypress run --env grepTags=SMOKE
```

---

## Reports

HTML reports are generated automatically in `cypress/reports/` after each run using `cypress-mochawesome-reporter`.

```bash
npm run cy:clean   # clean previous reports/screenshots/videos
npm run cy:run     # run and auto-generate report
```
