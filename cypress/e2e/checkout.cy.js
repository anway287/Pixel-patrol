import checkoutData from '../fixtures/checkout.json';

describe('Checkout Flow', () => {
  beforeEach(() => {
    cy.loginBypass();
    cy.visit('/inventory.html');
    // Add one item before each test
    cy.get('.btn_inventory').first().click();
    cy.get('.shopping_cart_link').click();
    cy.get('#checkout').click();
  });

  it('completes a full checkout successfully', () => {
    const { firstName, lastName, zip } = checkoutData.validShipping;

    cy.get('#first-name').type(firstName);
    cy.get('#last-name').type(lastName);
    cy.get('#postal-code').type(zip);
    cy.get('#continue').click();

    // Overview page — verify summary visible
    cy.get('.summary_info').should('be.visible');
    cy.get('.summary_total_label').should('contain.text', 'Total');

    cy.get('#finish').click();
    cy.get('.complete-header').should('have.text', 'Thank you for your order!');
  });

  it('shows error when first name is missing', () => {
    cy.get('#last-name').type('Doe');
    cy.get('#postal-code').type('10001');
    cy.get('#continue').click();

    cy.get('[data-test="error"]').should('contain.text', 'First Name is required');
  });

  it('shows error when last name is missing', () => {
    cy.get('#first-name').type('John');
    cy.get('#postal-code').type('10001');
    cy.get('#continue').click();

    cy.get('[data-test="error"]').should('contain.text', 'Last Name is required');
  });

  it('shows error when postal code is missing', () => {
    cy.get('#first-name').type('John');
    cy.get('#last-name').type('Doe');
    cy.get('#continue').click();

    cy.get('[data-test="error"]').should('contain.text', 'Postal Code is required');
  });

  it('cancel checkout returns to cart', () => {
    cy.get('#cancel').click();
    cy.url().should('include', 'cart');
  });
});
