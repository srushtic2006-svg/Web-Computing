const nameInput = document.getElementById("nameInput");
const ageInput = document.getElementById("ageInput");
const addRowBtn = document.getElementById("addRowBtn");
const tableBody = document.getElementById("tableBody");

addRowBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const age = ageInput.value.trim();

  if (name === "" || age === "") return;

  const row = document.createElement("tr");

  const nameCell = document.createElement("td");
  nameCell.textContent = name;

  const ageCell = document.createElement("td");
  ageCell.textContent = age;

  row.appendChild(nameCell);
  row.appendChild(ageCell);
  tableBody.appendChild(row);

  console.log("Added row:", { name, age });

  nameInput.value = "";
  ageInput.value = "";
});