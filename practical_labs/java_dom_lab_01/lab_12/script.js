
const itemtoadd=document.getElementById("items")
const button=document.getElementById("addbtn1")
const additem=document.getElementById("list")

button.addEventListener('click',() =>{
  const itemAdd=itemtoadd.value;
  const listItem =document.createElement("li")
  listItem.textContent=itemAdd + " ";

  const removeBtn=document.createElement("button")
  removeBtn.textContent = "remove";

  removeBtn.addEventListener('click',()=>{
    listItem.remove();
  })
  listItem.appendChild(removeBtn);
  additem.appendChild(listItem);
})