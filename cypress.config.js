const { defineConfig } = require('cypress');
require('dotenv').config();

module.exports = defineConfig({
  // ─── Reporter ────────────────────────────────────────────────
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    charts: true,
    reportPageTitle: 'QA Automation Report',
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
    reportDir: 'cypress/reports',
    overwrite: false,
    html: true,
    json: true,
  },

  // ─── Global settings ─────────────────────────────────────────
  viewportWidth: 1440,
  viewportHeight: 900,
  defaultCommandTimeout: 10000,
  requestTimeout: 15000,
  responseTimeout: 15000,
  // backtrace.io beacons are now stubbed in e2e.js beforeEach so the load
  // event fires on time. 30 s is a comfortable budget for saucedemo.com.
  pageLoadTimeout: 30000,
  video: true,
  screenshotOnRunFailure: true,
  screenshotsFolder: 'cypress/screenshots',
  videosFolder: 'cypress/videos',
  trashAssetsBeforeRuns: true,
  retries: {
    runMode: 1, // retry failed tests twice in CI
    openMode: 0, // no retries during local development
  },

  // ─── E2E configuration ────────────────────────────────────────
  e2e: {
    // Static fallback — always present even if setupNodeEvents throws.
    // setupNodeEvents overrides this when a specific environment is active.
    baseUrl: 'https://www.saucedemo.com',

    specPattern: 'cypress/e2e/**/*.spec.cy.{js,ts}',
    supportFile: 'cypress/support/e2e.js',
    fixturesFolder: 'cypress/fixtures',

    // Environment variables — override via cypress.env.json or CLI --env
    env: {
      environment: process.env.TEST_ENV || 'development',

      // Static fallback — setupNodeEvents overrides this per environment.
      // Having it here ensures cy.apiRequest() never throws "apiBaseUrl not set"
      // if setupNodeEvents hasn't run yet or the env key lookup fails.
      apiBaseUrl: 'https://reqres.in/api',

      // ── UI base URLs ─────────────────────────────────────
      ui_base_url: {
        development: 'https://www.saucedemo.com',
        staging: 'https://staging.saucedemo.com',
        production: 'https://www.saucedemo.com',
      },

      // ── API base URLs ────────────────────────────────────
      api_base_url: {
        development: 'https://reqres.in/api',
        staging: 'https://reqres.in/api',
        production: 'https://reqres.in/api',
      },

      // ── Test credentials (override via .env or cypress.env.json) ─
      ui_username: process.env.UI_USERNAME || 'standard_user',
      ui_password: process.env.UI_PASSWORD || 'secret_sauce',
      api_email: process.env.API_EMAIL || 'eve.holt@reqres.in',
      api_password: process.env.API_PASSWORD || 'cityslicka',
      api_register_email:
        process.env.API_REGISTER_EMAIL || 'eve.holt@reqres.in',
      api_key: process.env.API_KEY || '',
    },

    setupNodeEvents(on, config) {
      // ── Mochawesome reporter plugin ──────────────────────
      // Wrapped in try/catch so a missing package never blocks baseUrl setup.
      try {
        require('cypress-mochawesome-reporter/plugin')(on);
      } catch (e) {
        console.warn(
          '[cypress.config] cypress-mochawesome-reporter not found — skipping reporter plugin. Run npm install.'
        );
      }

      // ── Resolve active base URLs from environment key ───
      const env = config.env.environment;

      config.baseUrl =
        config.env.ui_base_url[env] || config.env.ui_base_url.development;
      config.env.apiBaseUrl =
        config.env.api_base_url[env] || config.env.api_base_url.development;

      // ── Task: log messages from tests to Node console ───
      on('task', {
        log(message) {
          console.log('\n[TASK LOG]:', message);
          return null;
        },
        table(tableData) {
          console.table(tableData);
          return null;
        },
      });

      return config;
    },
  },
});
