import products from "./products.json";

class Product {
  constructor(name: string, price: number) {
    this.name = name;
    this.price = price;
  }
  id: number;
  name: string;
  price: number;

  static findProductsBelow(precioBase: number): Product[] {
    return products.filter(
      (product) => product.price < precioBase
    ) as Product[];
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
    newProducts.forEach((product) => this.products.push(product));
  }
}

const user = new User("Mervin");

// Crear instancias de Product a partir de los datos
const productInstances = products.map(
  (item) => new Product(item.name, item.price)
);

// Agregar los productos al usuario
user.addProducts(productInstances);

export { User, Product };
