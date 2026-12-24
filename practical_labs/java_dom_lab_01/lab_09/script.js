const namein=document.getElementById("text")
const button=document.getElementById("btn")
const display=document.getElementById("display")

button.addEventListener('click', () =>{
  const disp=namein.value;
  display.textContent=`Hello, ${disp}!!`
})