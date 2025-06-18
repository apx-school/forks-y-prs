import products from "./products.json";

type ProductStr = {
  id: number;
  name: string;
  price: number;
};

class Product {
  constructor(name: string, price: number) {
    this.name = name;
    this.price = price;
  }
  id: number;
  name: string;
  price: number;

  static findProductsBelow(basePrice: number) {
    const result = products.filter((p: ProductStr) => {
      if (p.price < basePrice) {
        return p;
      } else {
        return {
          error: "No se encontraron productos con precio menor a ",
          basePrice,
        };
      }
    });
    return result;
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
    if (newProducts.length > 1) {
      for (const p of newProducts) {
        this.products.push(p);
      }
    } else {
      console.error(
        "No se han enviado los productos con el formato correcto",
        newProducts
      );
    }

    // pista: push no suma muchos items (agrega de a uno)
  }
}
function main() {
  const newProd = Product.findProductsBelow(200);
}
main();
export { User, Product };
