class Product {
  static products: Product[] = [];
  private static nextId: number = 1;

  id: number;
  name: string;
  price: number;

  constructor(name: string, price: number) {
    this.id = Product.nextId++;
    this.name = name;
    this.price = price;

    Product.products.push(this);
  }

  getName(): string {
    return this.name;
  }

  static findProductsBelow(price: number): Product[] {
    return Product.products.filter(product => product.price < price);
  }
}
new Product ("mate", 100);
new Product ("yerba", 200);
new Product ("termo", 300);

class User {
  name: string;
  products: Product[] = [];

  constructor(name: string) {
    this.name = name;
  }

  addProduct(newProduct: Product) {
    this.products.push(newProduct);
  }

  addProducts(newProducts: Product[]) {
    this.products.push(...newProducts);
  }
}

export { User, Product };
