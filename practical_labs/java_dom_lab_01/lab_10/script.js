const byear=document.getElementById("year")
const button=document.getElementById("btn")
const ageinput=document.getElementById("display")

button.addEventListener('click', () =>{
  const birth=Number(byear.value);
  const newAge=new Date().getFullYear();
  const age=newAge - birth;
  ageinput.textContent=`your approx age is ${age}`;
})