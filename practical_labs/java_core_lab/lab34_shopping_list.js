// Lab 34: Shopping List
const shoppingList = ["Milk", "Bread", "Eggs", "Butter", "Sugar"];

shoppingList.push("Coffee");       // Add to end
shoppingList.unshift("Apples");    // Add to beginning
shoppingList.pop();                // Remove last item
shoppingList.shift();              // Remove first item

console.log("Does 'Eggs' exist?", shoppingList.includes("Eggs"));
console.log("Final Shopping List:", shoppingList);
console.log("Total Items:", shoppingList.length);
