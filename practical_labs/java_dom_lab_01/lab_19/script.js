const limitedTextarea = document.getElementById("limitedTextarea");
const remainingPara = document.getElementById("remainingPara");
const maxLength = 100;

limitedTextarea.addEventListener("input", () => {
  const remaining = maxLength - limitedTextarea.value.length;
  remainingPara.textContent = `Remaining characters: ${remaining}`;
  console.log("Remaining characters:", remaining);
});