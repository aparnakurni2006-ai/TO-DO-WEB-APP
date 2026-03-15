let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter="all";

function save(){
localStorage.setItem("tasks",JSON.stringify(tasks));
}

function addTask(){

let text=document.getElementById("taskInput").value;
let category=document.getElementById("category").value;
let date=document.getElementById("date").value;

if(text===""){
alert("Enter task");
return;
}

tasks.push({
text,
category,
date,
completed:false
});

save();
render();

document.getElementById("taskInput").value="";
}

function render(){

let list=document.getElementById("taskList");
list.innerHTML="";

tasks.forEach((task,index)=>{

if(filter==="completed" && !task.completed) return;
if(filter==="pending" && task.completed) return;

let li=document.createElement("li");

if(task.completed){
li.classList.add("completedTask");
}

li.innerHTML=`
<div>
<strong>${task.text}</strong><br>
${task.category} | ${task.date}
</div>

<div>
<button onclick="completeTask(${index})">✔</button>
<button onclick="deleteTask(${index})">❌</button>
</div>
`;

list.appendChild(li);

});

updateStats();
}

function completeTask(i){
tasks[i].completed=!tasks[i].completed;
save();
render();
}

function deleteTask(i){
tasks.splice(i,1);
save();
render();
}

function updateStats(){

let total=tasks.length;
let completed=tasks.filter(t=>t.completed).length;
let pending=total-completed;

document.getElementById("total").innerText=total;
document.getElementById("completed").innerText=completed;
document.getElementById("pending").innerText=pending;

let percent = total ? (completed/total)*100 : 0;

document.getElementById("progressBar").style.width=percent+"%";
}

function filterTasks(type){
filter=type;
render();
}

function searchTask(){

let text=document.getElementById("search").value.toLowerCase();

let items=document.querySelectorAll("#taskList li");

items.forEach(li=>{
li.style.display = li.innerText.toLowerCase().includes(text) ? "flex":"none";
});
}

function toggleTheme(){
document.body.classList.toggle("dark");
}

render();