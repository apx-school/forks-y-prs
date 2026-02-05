// index.ts
import productsData from "./products.json";

export class Product {
  id: number;
  name: string;
  price: number;

  constructor(name: string, price: number) {
    this.id = 0; // inicializamos en 0, luego lo reemplazamos si viene del JSON
    this.name = name;
    this.price = price;
  }

  // Método estático para que el test pase
  static findProductsBelow(precioBase: number): Product[] {
    return productsData
      .filter((p) => p.price < precioBase)
      .map((p) => {
        const prod = new Product(p.name, p.price);
        prod.id = p.id; // usamos el id original del JSON
        return prod;
      });
  }
}

export class User {
  name: string;
  products: Product[] = [];

  constructor(name: string) {
    this.name = name;
  }

  addProduct(product: Product) {
    this.products.push(product);
  }

  addProducts(products: Product[]) {
    // Permite agregar varios productos a la vez
    this.products.push(...products);
  }
}

