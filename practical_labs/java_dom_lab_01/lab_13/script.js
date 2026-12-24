let count=0;
const disp=document.getElementById("countDisplay")
const incre=document.getElementById("incrementBtn")
const decre=document.getElementById("decrementBtn")
const reset1=document.getElementById("resetBtn")

incre.addEventListener('click',()=>{
  count++
  disp.textContent=count;
})
decre.addEventListener('click',()=>{
  count--
  disp.textContent=count;
})

reset1.addEventListener('click',()=>{
  count=0
  disp.textContent=count;
})