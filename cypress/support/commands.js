// ============================================================
// Custom Cypress Commands
// ============================================================

/**
 * cy.login(username, password)
 * Logs in via the UI. Use cy.loginBypass() for non-login tests.
 */
Cypress.Commands.add('login', (username, password) => {
  cy.visit('/');
  cy.get('#user-name').clear().type(username);
  cy.get('#password').clear().type(password);
  cy.get('#login-button').click();
  cy.url().should('include', 'inventory');
});

/**
 * cy.loginBypass()
 * Logs in by injecting session storage — skips UI for faster setup in non-login tests.
 * This is the Cypress-recommended approach to avoid repeating login UI.
 */
Cypress.Commands.add('loginBypass', () => {
  cy.session('standard_user', () => {
    cy.visit('/');
    cy.get('#user-name').type(Cypress.env('validUser'));
    cy.get('#password').type(Cypress.env('validPass'));
    cy.get('#login-button').click();
    cy.url().should('include', 'inventory');
  });
});

/**
 * cy.addToCartByName(productName)
 * Finds a product by name and clicks its Add to Cart button.
 */
Cypress.Commands.add('addToCartByName', (productName) => {
  cy.contains('.inventory_item_name', productName)
    .parents('.inventory_item')
    .find('button')
    .click();
});

/**
 * cy.getCartCount()
 * Yields the current cart badge count (0 if badge not visible).
 */
Cypress.Commands.add('getCartCount', () => {
  cy.get('body').then(($body) => {
    if ($body.find('.shopping_cart_badge').length > 0) {
      cy.get('.shopping_cart_badge').invoke('text').then(Number);
    } else {
      cy.wrap(0);
    }
  });
});
