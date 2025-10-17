const API_URL = "http://localhost:8082/api/tasks";
const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Load tasks from backend
async function loadTasks() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Failed to load tasks");
    const tasks = await res.json();

    if (tasks.length === 0) {
      taskList.innerHTML = "<li>No tasks yet. Add one!</li>";
      return;
    }

    taskList.innerHTML = tasks.map(t => `
      <li class="${t.completed ? 'completed' : ''}">
        ${t.title}
        <div class="task-actions">
          ${!t.completed ? `<button class="complete" onclick="toggleComplete(${t.id}, true)">✔️ Complete</button>` : `<button class="complete" onclick="toggleComplete(${t.id}, false)">🔄 Undo</button>`}
          <button class="delete" onclick="deleteTask(${t.id})">❌ Delete</button>
        </div>
      </li>
    `).join("");
  } catch (err) {
    console.error(err);
    taskList.innerHTML = "<li>Error loading tasks</li>";
  }
}

// Add a new task
async function addTask() {
  const title = taskInput.value.trim();
  if (!title) return alert("Please enter a task!");

  addBtn.disabled = true;
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, completed: false })
    });
    if (!res.ok) throw new Error("Failed to add task");
    taskInput.value = '';
    await loadTasks();
  } catch (err) {
    alert(err.message);
    console.error(err);
  } finally {
    addBtn.disabled = false;
  }
}

// Delete a task
async function deleteTask(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Failed to delete task");
    await loadTasks();
  } catch (err) {
    alert(err.message);
    console.error(err);
  }
}

// Toggle task complete status
async function toggleComplete(id, completed) {
  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed })
    });
    if (!res.ok) throw new Error("Failed to update task");
    await loadTasks();
  } catch (err) {
    alert(err.message);
    console.error(err);
  }
}

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

// Initial load
loadTasks();
