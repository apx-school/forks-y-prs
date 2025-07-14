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
    const precioUsuario = precioBase;
    const filtrados = products.filter((a) => a.price < precioUsuario);
    return filtrados;
  }
}

class User {
  constructor(name: string) {
    this.name = name;
  }
  name: string;
  products: Product[] = [];

  addProduct(newProduct: Product) {
    if (this.products.length > 0) {
      // Asignar un ID único al nuevo producto
      newProduct.id =
        Math.max(...this.products.map((product) => product.id)) + 1;
    } else {
      newProduct.id = 1; // Primer producto
    }
    this.products.push(newProduct); // Agregar el producto al array
  }

  addProducts(newProducts: Product[]) {
    const long = newProducts.length;
    if (long > 0) {
      newProducts.forEach((element) => {
        this.products.push(element);
      });
    } else {
      console.log("No hay ningun producto para agregar.");
    }
  }
}

export { User, Product };
