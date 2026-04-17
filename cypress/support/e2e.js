// ─────────────────────────────────────────────────────────────────────────────
// Global Support Entry Point — loaded before every test file
// ─────────────────────────────────────────────────────────────────────────────

// ── Reporter ──────────────────────────────────────────────────────────────────
import 'cypress-mochawesome-reporter/register';

// ── Custom Commands: UI ───────────────────────────────────────────────────────
import './commands/ui/auth.commands';
import './commands/ui/navigation.commands';
import './commands/ui/element.commands';

// ── Custom Commands: API ──────────────────────────────────────────────────────
import './commands/api/request.commands';
import './commands/api/auth.commands';

// ─────────────────────────────────────────────────────────────────────────────
// Global Hooks
// ─────────────────────────────────────────────────────────────────────────────

before(() => {
  cy.log('🚀 Test Suite Starting');
});

after(() => {
  cy.log('✅ Test Suite Completed');
});

// Stub saucedemo.com's crash-reporting beacons (events.backtrace.io) before
// every test. Those POST requests return 401 slowly, which blocks the browser
// load event and causes cy.visit() to time out. Intercepting them here returns
// 200 immediately so the load event fires on time.
beforeEach(() => {
  cy.intercept({ method: 'POST', url: /backtrace\.io/ }, { statusCode: 200, body: '' }).as(
    'backtraceStub'
  );
});

// Cookie preservation is handled automatically by cy.session() in Cypress 12+.
// Use cy.session() inside login commands to cache and restore session state.

// ─────────────────────────────────────────────────────────────────────────────
// Global Error Handling
// ─────────────────────────────────────────────────────────────────────────────

Cypress.on('uncaught:exception', (err) => {
  if (err.message.includes('ResizeObserver loop limit exceeded')) return false;
  return true;
});
