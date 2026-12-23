const heading = document.getElementById("heading");
const changeBtn = document.getElementById("changeBtn");

changeBtn.addEventListener("click", () => {
  heading.textContent = "Hello World!";
  console.log("Heading changed to:", heading.textContent);
});