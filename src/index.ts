class Product {
  constructor(name: string, price: number) {
    this.name = name;
    this.price = price;
  }
  id: number;
  name: string;
  price: number;

  // Método estático que recibe un array y filtra los productos más baratos que el precio dado
  static findProductsBelow(
    price: number,
    productsList: { id: number; name: string; price: number }[]
  ): Product[] {
    return productsList
      .filter((product) => product.price < price)
      .map((product) => {
        const newProduct = new Product(product.name, product.price);
        newProduct.id = product.id; // Asignamos el id
        return newProduct;
      });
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
  }
}
export { User, Product };
