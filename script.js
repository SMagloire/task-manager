function addTask() {
  let input = document.getElementById("taskInput");
  let taskText = input.value;

  if (taskText === "") return;

  let li = document.createElement("li");
  li.textContent = taskText;

  document.getElementById("taskList").appendChild(li);

  input.value = "";
}
li.onclick = function () {
  li.style.textDecoration = "line-through";
};

let deleteBtn = document.createElement("button");
deleteBtn.textContent = "Delete";

deleteBtn.onclick = function () {
  li.remove();
};

li.appendChild(deleteBtn);
function saveTasks() {
  localStorage.setItem("tasks", document.getElementById("taskList").innerHTML);
}
function loadTasks() {
  document.getElementById("taskList").innerHTML = localStorage.getItem("tasks") || "";
}

window.onload = loadTasks;
