import products from "./products.json";

class Product {
  constructor(name: string, price: number) {
    this.name = name;
    this.price = price;
  }
  id: number;
  name: string;
  price: number;

  static findProductsBelow(precioBase: number) {
    const arrayVacio = [];
    for (let i = 0; i < products.length; i++) {
      const element = products[i];
      if (precioBase >= element.price) {
        arrayVacio.push(element);
      }
    }
    return arrayVacio;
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
    for (let i = 0; i < newProducts.length; i++) {
      const element = newProducts[i];
      this.products.push(element);
    }
    //this.products.push();
    // pista: push no suma muchos items (agrega de a uno)
  }
}

export { User, Product };
