const passwordInput = document.getElementById("passwordInput");
const togglePassBtn = document.getElementById("togglePassBtn");

togglePassBtn.addEventListener("click", () => {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    togglePassBtn.textContent = "Hide";
    console.log("Password shown");
  } else {
    passwordInput.type = "password";
    togglePassBtn.textContent = "Show";
    console.log("Password hidden");
  }
});