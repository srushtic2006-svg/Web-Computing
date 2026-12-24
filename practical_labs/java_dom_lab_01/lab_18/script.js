const homeTabBtn = document.getElementById("homeTabBtn");
const aboutTabBtn = document.getElementById("aboutTabBtn");
const contactTabBtn = document.getElementById("contactTabBtn");

const homeSection = document.getElementById("homeSection");
const aboutSection = document.getElementById("aboutSection");
const contactSection = document.getElementById("contactSection");

const allSections = [homeSection, aboutSection, contactSection];

function showSection(selectedSection) {
  allSections.forEach((section) => section.classList.add("hidden"));
  selectedSection.classList.remove("hidden");
  console.log("Displayed section:", selectedSection.id);
}

homeTabBtn.addEventListener("click", () => showSection(homeSection));
aboutTabBtn.addEventListener("click", () => showSection(aboutSection));
contactTabBtn.addEventListener("click", () => showSection(contactSection));