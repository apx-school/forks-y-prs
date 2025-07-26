import products from "./products.json"; // Importamos los productos desde el JSON

class Product { // Definimos la clase productos
  constructor(name: string, price: number) { // E inicializamos las propiedades
    this.name = name;
    this.price = price;
  }
  id: number;
  name: string;
  price: number;
}

class User { // Definimos la clase User
  constructor(name: string) { // Inicializamos las propiedades
    this.name = name;
  }
  name: string;
  products: Product[] = [];
  addProduct(newProduct: Product) { // Hacemos un metodo que recibe un producto y lo pushea en Product
    this.products.push(newProduct);
  }
  addProducts(newProducts: Product[]) { // Y creamos otro que agrega varios productos
    // Esto no funcionaba porque push agrega de a un elemento
    this.products.push(...newProducts); // Entonces podemos usar el spread operator para pushear todos los productos del array
  }

  static findProductsBelow(precioBase:number) { // Creamos el metodo estatico
    return products.filter(produ => produ.price < precioBase);  // Y retornamos un filtro que retorna los elementos que su precio es menor al precio base
  }
}

export { User, Product }; // Exportamos User y Product
