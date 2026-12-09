// FocusBoard — task state, rendering, events, and localStorage persistence.

const TASKS_KEY = "focusboard_tasks";
const THEME_KEY = "focusboard_theme";

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const prioritySelect = document.getElementById("priority-select");
const taskList = document.getElementById("task-list");
const taskCounter = document.getElementById("task-counter");
const themeToggle = document.getElementById("theme-toggle");
const filterBar = document.getElementById("filter-bar");
const clearCompletedButton = document.getElementById("clear-completed");
const emptyState = document.getElementById("empty-state");

let tasks = loadTasks();
let currentFilter = "all";

// Read saved tasks safely. Invalid or outdated storage falls back to an empty list.
function loadTasks() {
  try {
    const savedTasks = JSON.parse(localStorage.getItem(TASKS_KEY));
    if (!Array.isArray(savedTasks)) return [];
    return savedTasks
      .filter(task => task && typeof task.text === "string")
      .map(task => ({
        id: task.id ?? Date.now() + Math.random(),
        text: task.text,
        priority: ["high", "medium", "low"].includes(task.priority) ? task.priority : "medium",
        completed: Boolean(task.completed)
      }));
  } catch (error) {
    console.warn("Could not load FocusBoard tasks:", error);
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
}

function saveTheme(theme) {
  localStorage.setItem(THEME_KEY, theme);
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark-theme", isDark);
  themeToggle.textContent = isDark ? "☀ Light Mode" : "🌙 Dark Mode";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
}

function getVisibleTasks() {
  if (currentFilter === "active") return tasks.filter(task => !task.completed);
  if (currentFilter === "completed") return tasks.filter(task => task.completed);
  return tasks;
}

function createTaskElement(task) {
  const item = document.createElement("li");
  item.className = `task-item priority-${task.priority}${task.completed ? " completed" : ""}`;
  item.dataset.id = String(task.id);

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "task-check";
  checkbox.checked = task.completed;
  checkbox.setAttribute("aria-label", `Mark "${task.text}" as ${task.completed ? "active" : "completed"}`);
  checkbox.addEventListener("change", () => toggleTask(task.id));

  const text = document.createElement("span");
  text.className = "task-text";
  text.textContent = task.text; // textContent prevents user-entered HTML from executing.
  text.title = "Double-click to edit";
  text.addEventListener("dblclick", () => beginEditing(text, task));

  const badge = document.createElement("span");
  badge.className = `priority-badge ${task.priority}`;
  badge.textContent = task.priority;

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "delete-button";
  deleteButton.textContent = "×";
  deleteButton.setAttribute("aria-label", `Delete "${task.text}"`);
  deleteButton.addEventListener("click", () => deleteTask(task.id));

  item.append(checkbox, text, badge, deleteButton);
  return item;
}

function renderTasks() {
  const visibleTasks = getVisibleTasks();
  taskList.replaceChildren(...visibleTasks.map(createTaskElement));

  const remaining = tasks.filter(task => !task.completed).length;
  const completed = tasks.length - remaining;
  taskCounter.textContent = `${remaining} ${remaining === 1 ? "task" : "tasks"} remaining`;
  document.getElementById("all-count").textContent = tasks.length;
  document.getElementById("active-count").textContent = remaining;
  document.getElementById("completed-count").textContent = completed;
  document.getElementById("visible-count").textContent =
    `${visibleTasks.length} ${visibleTasks.length === 1 ? "item" : "items"}`;

  emptyState.classList.toggle("show", visibleTasks.length === 0);
  if (tasks.length === 0) {
    emptyState.querySelector("h3").textContent = "Nothing here yet";
    emptyState.querySelector("p").textContent = "Add a task above and make today productive.";
  } else if (visibleTasks.length === 0) {
    emptyState.querySelector("h3").textContent = "No matching tasks";
    emptyState.querySelector("p").textContent = "Try another filter to see your tasks.";
  }

  clearCompletedButton.disabled = completed === 0;
}

function addTask(event) {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (!text) {
    taskInput.focus();
    return;
  }

  tasks.push({
    id: Date.now(),
    text,
    priority: prioritySelect.value,
    completed: false
  });

  saveTasks();
  taskForm.reset();
  prioritySelect.value = "medium";
  currentFilter = "all";
  updateActiveFilter();
  renderTasks();
  taskInput.focus();
}

function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks();
}

function updateActiveFilter() {
  filterBar.querySelectorAll(".filter-btn").forEach(button => {
    const isActive = button.dataset.filter === currentFilter;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function handleFilterClick(event) {
  const button = event.target.closest(".filter-btn");
  if (!button) return;
  currentFilter = button.dataset.filter;
  updateActiveFilter();
  renderTasks();
}

// Double-click a task label to edit. Enter/blur saves; Escape cancels.
function beginEditing(textElement, task) {
  if (taskElementIsEditing(textElement)) return;

  const editInput = document.createElement("input");
  editInput.type = "text";
  editInput.className = "edit-input";
  editInput.maxLength = 180;
  editInput.value = task.text;
  editInput.setAttribute("aria-label", "Edit task");
  textElement.replaceWith(editInput);
  editInput.focus();
  editInput.select();

  let cancelled = false;
  let committed = false;

  function finishEdit(shouldSave) {
    if (committed) return;
    committed = true;
    const newText = editInput.value.trim();

    if (shouldSave && newText) {
      tasks = tasks.map(item => item.id === task.id ? { ...item, text: newText } : item);
      saveTasks();
    } else if (shouldSave && !newText) {
      // Empty edits are ignored; keep the original task text.
    } else {
      cancelled = true;
    }
    renderTasks();
  }

  editInput.addEventListener("keydown", event => {
    if (event.key === "Enter") finishEdit(true);
    if (event.key === "Escape") finishEdit(false);
  });
  editInput.addEventListener("blur", () => finishEdit(!cancelled));
}

function taskElementIsEditing(element) {
  return element.classList.contains("editing");
}

function clearCompleted() {
  tasks = tasks.filter(task => !task.completed);
  saveTasks();
  renderTasks();
}

taskForm.addEventListener("submit", addTask);
filterBar.addEventListener("click", handleFilterClick);
clearCompletedButton.addEventListener("click", clearCompleted);

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark-theme") ? "light" : "dark";
  applyTheme(nextTheme);
  saveTheme(nextTheme);
});

// Restore theme and render saved tasks when the page opens.
const savedTheme = localStorage.getItem(THEME_KEY) || "light";
applyTheme(savedTheme);
updateActiveFilter();
renderTasks();
