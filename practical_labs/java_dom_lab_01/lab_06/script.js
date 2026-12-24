const togglePara = document.getElementById("togglePara");
const toggleBtn = document.getElementById("toggleBtn");

toggleBtn.addEventListener("click", () => {
  if (togglePara.style.display === "none") {
    togglePara.style.display = "block";
    console.log("Paragraph is now visible");
  } else {
    togglePara.style.display = "none";
    console.log("Paragraph is now hidden");
  }
});