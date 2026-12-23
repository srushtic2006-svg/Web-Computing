const sentence= document.querySelector("#sent1");
const updatecolor=document.querySelector("#btn");

updatecolor.addEventListener('click', () =>{
  sentence.style.color= "red";
  console.log("color changed!");
})