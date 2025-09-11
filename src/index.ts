import products from "./products.json";

let productIdCounter = 1;

class Product {
  constructor(name: string, price: number) {
    this.name = name;
    this.price = price;
    this.id = productIdCounter++;
  }

static findProductsBelow(precioBase: number): Product[] {
  productIdCounter = 1;
  return products
    .map((p) => new Product(p.name, p.price))
    .filter((p) => p.price < precioBase);
}

  id: number;
  name: string;
  price: number;
}

class User {
  constructor(name: string) {
    this.name = name;
  }
  name: string;
  products: Product[] = [];
  addProduct(newProduct: Product) {
    this.products.push(newProduct);
  }
  addProducts(newProducts: Product[]) {
  this.products.push(...newProducts);
  }
}

export { User, Product };
