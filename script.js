const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("jackieTasks")) || [];

function render() {
  list.innerHTML = "";
  tasks.forEach((task, i) => {
    const li = document.createElement("li");
    li.textContent = task;
    li.onclick = () => {
      tasks.splice(i, 1);
      save();
    };
    list.appendChild(li);
  });
}

function addTask() {
  if (!input.value.trim()) return;
  tasks.push(input.value);
  input.value = "";
  save();
}

function save() {
  localStorage.setItem("jackieTasks", JSON.stringify(tasks));
  render();
}

render();
