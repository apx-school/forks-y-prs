import products from "./products.json";

class Product {
  constructor(name: string, price: number) {
    this.name = name;
    this.price = price;
  }
  id: number;
  name: string;
  price: number;

  static findProductsBelow(precioBase:number): Product[] {
    const result = products.filter((product) => product.price < precioBase )
    return result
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
    // esto no funciona:
    newProducts.forEach((product) => {
      this.products.push(product);
    })
    // pista: push no suma muchos items (agrega de a uno)
  }
}

export { User, Product };
