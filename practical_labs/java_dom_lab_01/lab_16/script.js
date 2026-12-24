const registrationForm = document.querySelector("#registrationForm");
const validationMsg = document.getElementById("validationMsg");

registrationForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (fullName === "" || email === "" || password === "") {
    validationMsg.textContent = "Please fill in all fields.";
    console.log("Validation failed: empty fields");
  } else {
    validationMsg.textContent = "Registration successful!";
    console.log("Validation passed:", { fullName, email });
  }
});