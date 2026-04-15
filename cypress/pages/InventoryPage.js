/**
 * Page Object: Inventory / Products Page
 */
class InventoryPage {
  selectors = {
    title: '.title',
    items: '.inventory_item',
    itemName: '.inventory_item_name',
    itemPrice: '.inventory_item_price',
    addBtn: '.btn_inventory',
    cartBadge: '.shopping_cart_badge',
    cartLink: '.shopping_cart_link',
    sortDropdown: '.product_sort_container',
    burgerMenu: '#react-burger-menu-btn',
    logoutLink: '#logout_sidebar_link',
  };

  assertPageTitle() {
    cy.get(this.selectors.title).should('have.text', 'Products');
    return this;
  }

  getItems() {
    return cy.get(this.selectors.items);
  }

  getItemNames() {
    return cy.get(this.selectors.itemName).then(($els) =>
      [...$els].map((el) => el.innerText)
    );
  }

  getItemPrices() {
    return cy.get(this.selectors.itemPrice).then(($els) =>
      [...$els].map((el) => parseFloat(el.innerText.replace('$', '')))
    );
  }

  addToCartByIndex(index) {
    cy.get(this.selectors.addBtn).eq(index).click();
    return this;
  }

  addToCartByName(name) {
    cy.addToCartByName(name);
    return this;
  }

  getCartBadgeCount() {
    return cy.get(this.selectors.cartBadge).invoke('text').then(Number);
  }

  goToCart() {
    cy.get(this.selectors.cartLink).click();
    cy.url().should('include', 'cart');
    return this;
  }

  sortBy(value) {
    cy.get(this.selectors.sortDropdown).select(value);
    return this;
  }

  logout() {
    cy.get(this.selectors.burgerMenu).click();
    cy.get(this.selectors.logoutLink).click();
    cy.url().should('not.include', 'inventory');
    return this;
  }
}

export default new InventoryPage();
