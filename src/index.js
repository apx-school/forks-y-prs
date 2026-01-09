"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = exports.User = void 0;
var Product = /** @class */ (function () {
    function Product(name, price) {
        this.name = name;
        this.price = price;
    }
    return Product;
}());
exports.Product = Product;
var User = /** @class */ (function () {
    function User(name) {
        this.products = [];
        this.name = name;
    }
    User.prototype.addProduct = function (newProduct) {
        this.products.push(newProduct);
    };
    User.prototype.addProducts = function (newProducts) {
        var _a;
        // esto no funciona:
        //this.products.push(newProducts);
        // pista: push no suma muchos items (agrega de a uno)
        // solucion: this.products.push(...newProducts);
        (_a = this.products).push.apply(_a, newProducts);
    };
    return User;
}());
exports.User = User;
