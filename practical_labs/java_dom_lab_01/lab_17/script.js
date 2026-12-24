const languageSelect = document.getElementById("languageSelect");
const selectedDisplay = document.getElementById("selectedDisplay");

languageSelect.addEventListener("change", () => {
  const chosenLang = languageSelect.value;
  selectedDisplay.textContent = chosenLang ? `Selected language: ${chosenLang}` : "";
  console.log("Selected language:", chosenLang);
});