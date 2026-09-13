import products from "./products.json";

class Product {
  constructor(name: string, price: number) {
    this.id = Math.floor(Math.random() * 1000);
    this.name = name;
    this.price = price;
  }
  id: number;
  name: string;
  price: number;

  static findProductsBelow(precioBase: number): Product[] {
    return products.filter((product) => product.price < precioBase);
  }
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
    // pista: push no suma muchos items (agrega de a uno)
  }
}

export { User, Product };
