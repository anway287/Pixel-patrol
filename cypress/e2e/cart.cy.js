describe('Shopping Cart', () => {
  beforeEach(() => {
    cy.loginBypass();
    cy.visit('/inventory.html');
  });

  it('added item appears in cart with correct name', () => {
    const productName = 'Sauce Labs Backpack';
    cy.addToCartByName(productName);
    cy.get('.shopping_cart_link').click();

    cy.get('.inventory_item_name').should('contain.text', productName);
  });

  it('removing item from cart empties the cart', () => {
    cy.get('.btn_inventory').first().click();
    cy.get('.shopping_cart_link').click();
    cy.get('.cart_item').should('have.length', 1);

    cy.get('[id^="remove"]').click();
    cy.get('.cart_item').should('not.exist');
  });

  it('cart preserves items after navigating away and back', () => {
    cy.get('.btn_inventory').first().click();
    cy.get('.btn_inventory').eq(1).click();
    cy.visit('/inventory.html'); // navigate away
    cy.get('.shopping_cart_link').click();
    cy.get('.cart_item').should('have.length', 2);
  });

  it('clicking Continue Shopping returns to inventory', () => {
    cy.get('.btn_inventory').first().click();
    cy.get('.shopping_cart_link').click();
    cy.get('#continue-shopping').click();
    cy.url().should('include', 'inventory');
  });
});
