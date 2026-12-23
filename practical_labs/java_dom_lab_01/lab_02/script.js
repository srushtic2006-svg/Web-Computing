const paragraph = document.querySelector("#para1");
const updateBtn =document.querySelector("#btn1");
updateBtn.addEventListener("click", () =>{
  paragraph.textContent="This para has been updated";
  console.log("paragraph updated");
})