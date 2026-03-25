let tasks = [];

function addTask(){
let input = document.getElementById("taskInput");
let task = input.value;

if(task === ""){
alert("Enter a task!");
return;
}

tasks.push(task);
localStorage.setItem("tasks", JSON.stringify(tasks));

displayTasks();
input.value="";
}

function displayTasks(){
let list = document.getElementById("taskList");
list.innerHTML="";

tasks = JSON.parse(localStorage.getItem("tasks")) || [];

tasks.forEach((t, index)=>{
let li = document.createElement("li");
li.innerText = t;

li.onclick = function(){
deleteTask(index);
};

list.appendChild(li);
});
}

function deleteTask(index){
tasks.splice(index,1);
localStorage.setItem("tasks", JSON.stringify(tasks));
displayTasks();
}

window.onload = displayTasks;