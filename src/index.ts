import products from "./products.json";

class Product {
  constructor(name: string, price: number) {
    this.name = name;
    this.price = price;
  }
  id: number;
  name: string;
  price: number;

  static findProductsBelow(valor:number):Product[]{
    return products.filter( p => p.price < valor);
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
    this.products.push(...newProducts); //esto es un spread operator. funciona sin mapear a Product los objetos literales.
    //this.products.concat(newProducts); //solo funciona si esta mapeado newProducts a instancias de Product
  }
}

export { User, Product };
