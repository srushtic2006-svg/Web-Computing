// Lab 33: Favourite Things
const favourites = ["JavaScript", "Python", "C++", "Java", "Go"];

console.log("Entire Array:", favourites);
console.log("First Element:", favourites[0]);
console.log("Last Element:", favourites[favourites.length - 1]);
console.log("Total Elements:", favourites.length);

// Change one element
favourites[2] = "TypeScript";
// Add a new element
favourites.push("Rust");

console.log("Updated Array:", favourites);
