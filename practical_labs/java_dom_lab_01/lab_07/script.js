const input =document.getElementById("input")
const button=document.getElementById("btn1")
const displaytext=document.getElementById("para")

button.addEventListener('click',() => {
  displaytext.textContent=input.value;
  console.log("Displayed the text");
})