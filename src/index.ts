
import products from "./products.json";

class Product {
  constructor(name: string, price: number) {
    this.name = name;
    this.price = price;
  }
  id: number;
  name: string;
  price: number;

  // Método estático para filtrar productos por precio menor al dado
  static findProductsBelow(precioBase: number) {
    // products.json se importa afuera, pero para que funcione acá, usamos el array products
    return products.filter(product => product.price < precioBase);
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
    for (let i = 0; i < newProducts.length; i++) {
      this.products.push(newProducts[i]);
    }
  }
}

export { User, Product };
