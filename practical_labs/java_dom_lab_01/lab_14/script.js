const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultPara = document.getElementById("resultPara");

document.getElementById("addBtn").addEventListener("click", () => {
  const result = Number(num1Input.value) + Number(num2Input.value);
  resultPara.textContent = `Result: ${result}`;
  console.log("Addition:", result);
});

document.getElementById("subBtn").addEventListener("click", () => {
  const result = Number(num1Input.value) - Number(num2Input.value);
  resultPara.textContent = `Result: ${result}`;
  console.log("Subtraction:", result);
});

document.getElementById("mulBtn").addEventListener("click", () => {
  const result = Number(num1Input.value) * Number(num2Input.value);
  resultPara.textContent = `Result: ${result}`;
  console.log("Multiplication:", result);
});

document.getElementById("divBtn").addEventListener("click", () => {
  const num1 = Number(num1Input.value);
  const num2 = Number(num2Input.value);

  if (num2 === 0) {
    resultPara.textContent = "Error: Cannot divide by zero.";
    console.log("Division by zero attempted");
  } else {
    const result = num1 / num2;
    resultPara.textContent = `Result: ${result}`;
    console.log("Division:", result);
  }
});