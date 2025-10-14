import products from "./products.json";

class Product {
  private static idCounter: number = 1;

  constructor(name: string, price: number);
  constructor(id: number, name: string, price: number);
  constructor(idOrName: number | string, nameOrPrice: string | number, price?: number) {
    if (typeof idOrName === "number" && typeof nameOrPrice === "string" && price !== undefined) {
      this.id = idOrName;
      this.name = nameOrPrice;
      this.price = price;
    } else if (typeof idOrName === "string" && typeof nameOrPrice === "number") {
      this.id = Product.idCounter++;
      this.name = idOrName;
      this.price = nameOrPrice;
    } else {
      throw new Error("Parámetros inválidos");
    }
  }

  id: number;
  name: string;
  price: number;

static findProductsBelow(precioBase: number): Product[] {
  Product.idCounter = 1; // Reiniciar contador para productos filtrados

  const filtrados = products
    .filter(p => p.price < precioBase)
    .map(p => new Product(p.name, p.price));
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
    this.products.push(newProduct);
  }
  addProducts(newProducts: Product[]) {
  if(!Array.isArray(this.products)){
    this.products=[]
  }
  this.products.push(...newProducts)
  }
}

export { User, Product };

