const password =document.getElementById("pass");
const hidden=document.getElementById("btn1");
const shown=document.getElementById("btn2");

shown.addEventListener('click', () =>{
  password.style.display="none";
  console.log("passoword is displayed");
})

hidden.addEventListener('click',() =>{
  password.style.display="block";
  console.log("password is hidden");
})