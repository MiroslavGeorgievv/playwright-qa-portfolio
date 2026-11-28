export class InventoryPage {
  constructor(page) {
    this.page = page;

    this.cartBadge = '.shopping_cart_badge';
    this.cartIcon = '.shopping_cart_link';
  }

  async addProductToCart(productId) {
    await this.page.locator(`#add-to-cart-${productId}`).click();
  }

  async removeProductFromCart(productId) {
    await this.page.locator(`#remove-${productId}`).click();
  }

  async openCart() {
    await this.page.locator(this.cartIcon).click();
  }

  getCartProduct(productName) {
    return this.page.getByText(productName);
  }
}