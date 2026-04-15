import InventoryPage from '../pages/InventoryPage';

describe('Inventory / Products Page', () => {
  beforeEach(() => {
    cy.loginBypass();
    cy.visit('/inventory.html');
  });

  it('displays 6 products', () => {
    InventoryPage.getItems().should('have.length', 6);
  });

  it('sorts products by Price (low to high)', () => {
    InventoryPage.sortBy('lohi');

    InventoryPage.getItemPrices().then((prices) => {
      const sorted = [...prices].sort((a, b) => a - b);
      expect(prices).to.deep.equal(sorted);
    });
  });

  it('sorts products by Price (high to low)', () => {
    InventoryPage.sortBy('hilo');

    InventoryPage.getItemPrices().then((prices) => {
      const sorted = [...prices].sort((a, b) => b - a);
      expect(prices).to.deep.equal(sorted);
    });
  });

  it('sorts products by Name (A to Z)', () => {
    InventoryPage.sortBy('az');

    InventoryPage.getItemNames().then((names) => {
      const sorted = [...names].sort();
      expect(names).to.deep.equal(sorted);
    });
  });

  it('cart badge updates when item is added', () => {
    InventoryPage.addToCartByIndex(0);
    cy.get('.shopping_cart_badge').should('have.text', '1');
  });

  it('cart badge shows correct count after adding multiple items', () => {
    InventoryPage.addToCartByIndex(0).addToCartByIndex(1).addToCartByIndex(2);
    cy.get('.shopping_cart_badge').should('have.text', '3');
  });

  it('Add to Cart button changes to Remove after click', () => {
    cy.get('.btn_inventory').first().click();
    cy.get('.btn_inventory').first().should('have.text', 'Remove');
  });

  it('product names are all visible and non-empty', () => {
    cy.get('.inventory_item_name').each(($name) => {
      expect($name.text().trim()).to.not.be.empty;
    });
  });
});
