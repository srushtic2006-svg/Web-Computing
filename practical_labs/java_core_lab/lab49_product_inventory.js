// Lab 49: Product Inventory
const product = {
  name: "Mechanical Keyboard",
  price: 2500,
  stock: 15
};

console.log("Product Details:", product);

if (product.stock > 0) {
  console.log(`${product.name} is in stock (${product.stock} available).`);
} else {
  console.log(`${product.name} is out of stock.`);
}

product.stock = 10;
console.log("Updated Product Details:", product);
