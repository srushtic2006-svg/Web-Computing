const itemtoadd=document.getElementById("items")
const button=document.getElementById("btn")
const additem=document.getElementById("list")

button.addEventListener('click',() =>{
  const itemAdd=itemtoadd.value;
  const listItem =document.createElement("li")
  listItem.textContent=itemAdd;
  additem.appendChild(listItem);
})