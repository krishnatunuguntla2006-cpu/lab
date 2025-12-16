// Local storage key
const STORAGE_KEY = "tasks";

// Elements
const taskInput = document.getElementById("taskTitle");
const addBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const filterBtns = document.querySelectorAll(".filter-btn");

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

// Render tasks
function renderTasks(filter = "all") {
  taskList.innerHTML = "";

  const filteredTasks = tasks.filter(task => {
    if (filter === "all") return true;
    return filter === "completed" ? task.completed : !task.completed;
  });

  filteredTasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";
    li.innerHTML = `
      <span>${task.title}</span>
      <div>
        <button onclick="toggleComplete(${index})">✔</button>
        <button onclick="deleteTask(${index})">🗑️</button>
      </div>
    `;
    taskList.appendChild(li);
  });

  // Update localStorage
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Add new task
addBtn.addEventListener("click", () => {
  const title = taskInput.value.trim();
  if (!title) return alert("Please enter a task title");

  tasks.push({ title, completed: false });
  taskInput.value = "";
  renderTasks();
});

// Toggle complete
function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

// Delete task
function deleteTask(index) {
  if (!confirm("Delete this task?")) return;
  tasks.splice(index, 1);
  renderTasks();
}

// Filter buttons
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderTasks(btn.dataset.filter);
  });
});

// Initial render
renderTasks();
