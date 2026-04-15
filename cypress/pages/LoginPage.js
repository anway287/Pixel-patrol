/**
 * Page Object: Login Page
 * Cypress-style — chainable methods returning `this` for fluency.
 */
class LoginPage {
  selectors = {
    username: '#user-name',
    password: '#password',
    loginBtn: '#login-button',
    error: '[data-test="error"]',
  };

  visit() {
    cy.visit('/');
    return this;
  }

  enterUsername(value) {
    cy.get(this.selectors.username).clear().type(value);
    return this;
  }

  enterPassword(value) {
    cy.get(this.selectors.password).clear().type(value);
    return this;
  }

  submit() {
    cy.get(this.selectors.loginBtn).click();
    return this;
  }

  getErrorMessage() {
    return cy.get(this.selectors.error);
  }

  assertErrorContains(text) {
    this.getErrorMessage().should('contain.text', text);
    return this;
  }

  assertOnInventoryPage() {
    cy.url().should('include', 'inventory');
    cy.get('.title').should('have.text', 'Products');
    return this;
  }
}

export default new LoginPage();
