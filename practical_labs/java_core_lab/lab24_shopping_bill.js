// Lab 24: Shopping Bill
const productName = "Wireless Headphones";
const productPrice = 600;
const quantity = 2;

const originalAmount = productPrice * quantity;
let discount = 0;

if (originalAmount >= 1000) {
  discount = originalAmount * (10 / 100);
}

const finalAmount = originalAmount - discount;

console.log("Product Name:", productName);
console.log("Quantity:", quantity);
console.log("Original Amount: ₹" + originalAmount);
console.log("Discount: ₹" + discount);
console.log("Final Amount: ₹" + finalAmount);
