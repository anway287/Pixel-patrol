// Global support file — loaded before every spec.
import './commands';

// Catch uncaught exceptions so tests don't fail on app-level JS errors
// (common with older SPAs like SauceDemo)
Cypress.on('uncaught:exception', (err) => {
  if (err.message.includes('ResizeObserver') || err.message.includes('Script error')) {
    return false; // don't fail the test
  }
});

// Log test name to browser console for easier debugging
beforeEach(function () {
  cy.log(`Running: **${this.currentTest.fullTitle()}**`);
});
