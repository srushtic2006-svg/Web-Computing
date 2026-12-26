const showDateBtn = document.getElementById("showDateBtn");
const dateDisplay = document.getElementById("dateDisplay");

showDateBtn.addEventListener("click", () => {
  const currentDate = new Date();
  const formattedDate = currentDate.toLocaleDateString("en-IN");
  dateDisplay.textContent = `Current Date: ${formattedDate}`;
  console.log("Displayed date:", formattedDate);
});