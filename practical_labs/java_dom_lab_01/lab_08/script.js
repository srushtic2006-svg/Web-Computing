const input=document.getElementById("text")
const button=document.getElementById("btn1")
const displaycount=document.getElementById("para")

button.addEventListener('click',()=>{
  const count= input.value.length;
  displaycount.textContent =count

})