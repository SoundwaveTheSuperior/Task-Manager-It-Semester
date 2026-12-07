const form = document.querySelector("#task-form");
const taskList = document.querySelector("#task-list");
const message = document.querySelector("#message");
const count = document.querySelector("#task-count");
const submitButton = document.querySelector("#submit-button");
const cancelButton = document.querySelector("#cancel-button");
let editingId = null;

function showMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle("error", isError);
}

async function api(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) }
  });
  if (!response.ok) {
    let detail = `Request failed (${response.status})`;
    try {
      const body = await response.json();
      detail = body.error || detail;
    } catch { /* Keep the fallback message for non-JSON responses. */ }
    throw new Error(detail);
  }
  return response.status === 204 ? null : response.json();
}

function labelForStatus(status) {
  return ({ TODO: "To do", IN_PROGRESS: "In progress", DONE: "Done" })[status] || status;
}

function nextStatus(status) {
  return ({ TODO: "IN_PROGRESS", IN_PROGRESS: "DONE", DONE: "TODO" })[status] || "TODO";
}

function addText(parent, tag, className, value) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = value;
  parent.append(element);
  return element;
}

function renderTasks(tasks) {
  taskList.replaceChildren();
  count.textContent = String(tasks.length);
  if (tasks.length === 0) {
    addText(taskList, "p", "empty-state", "No tasks match. Add a task or change the filters.");
    return;
  }

  for (const task of tasks) {
    const card = document.createElement("article");
    card.className = `task-card${task.status === "DONE" ? " is-done" : ""}`;
    card.dataset.id = task.id;

    const content = document.createElement("div");
    content.className = "task-content";
    const titleRow = document.createElement("div");
    titleRow.className = "task-title-row";
    addText(titleRow, "h3", "task-title", task.title);
    addText(titleRow, "span", `priority priority-${task.priority.toLowerCase()}`, task.priority.toLowerCase());
    content.append(titleRow);
    if (task.description) addText(content, "p", "task-description", task.description);

    const meta = document.createElement("div");
    meta.className = "task-meta";
    if (task.category) addText(meta, "span", "category", task.category);
    if (task.dueDate) addText(meta, "span", "due-date", `Due ${task.dueDate}`);
    addText(meta, "span", "status-label", labelForStatus(task.status));
    content.append(meta);

    const actions = document.createElement("div");
    actions.className = "task-actions";
    const statusButton = document.createElement("button");
    statusButton.className = "button button-small button-status";
    statusButton.type = "button";
    statusButton.dataset.action = "status";
    statusButton.textContent = task.status === "DONE" ? "Reopen" : "Next status";
    statusButton.setAttribute("aria-label", `Change status for ${task.title}`);
    const editButton = document.createElement("button");
    editButton.className = "button button-small button-quiet";
    editButton.type = "button";
    editButton.dataset.action = "edit";
    editButton.textContent = "Edit";
    const deleteButton = document.createElement("button");
    deleteButton.className = "button button-small button-delete";
    deleteButton.type = "button";
    deleteButton.dataset.action = "delete";
    deleteButton.textContent = "Delete";
    actions.append(statusButton, editButton, deleteButton);
    card.append(content, actions);
    taskList.append(card);
  }
}

async function loadTasks() {
  const params = new URLSearchParams();
  const q = document.querySelector("#search").value.trim();
  const status = document.querySelector("#status-filter").value;
  const priority = document.querySelector("#priority-filter").value;
  if (q) params.set("q", q);
  if (status) params.set("status", status);
  if (priority) params.set("priority", priority);
  const suffix = params.toString() ? `?${params}` : "";
  try {
    renderTasks(await api(`/api/tasks${suffix}`));
  } catch (error) {
    showMessage(`Could not load tasks: ${error.message}`, true);
  }
}

function resetForm() {
  form.reset();
  document.querySelector("#priority").value = "MEDIUM";
  editingId = null;
  submitButton.textContent = "Add task";
  cancelButton.hidden = true;
  document.querySelector("#form-heading").textContent = "Add a task";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const payload = {
    title: document.querySelector("#title").value.trim(),
    description: document.querySelector("#description").value.trim() || null,
    category: document.querySelector("#category").value.trim() || null,
    priority: document.querySelector("#priority").value,
    dueDate: document.querySelector("#dueDate").value || null
  };
  try {
    const wasEditing = editingId !== null;
    const path = wasEditing ? `/api/tasks/${editingId}` : "/api/tasks";
    await api(path, { method: wasEditing ? "PUT" : "POST", body: JSON.stringify(payload) });
    resetForm();
    showMessage(wasEditing ? "Task updated." : "Task added.");
    await loadTasks();
  } catch (error) {
    showMessage(`Could not save task: ${error.message}`, true);
  }
});

cancelButton.addEventListener("click", () => {
  resetForm();
  showMessage("Edit cancelled.");
});

taskList.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const card = button.closest(".task-card");
  const id = card.dataset.id;
  try {
    if (button.dataset.action === "edit") {
      const task = await api(`/api/tasks/${id}`);
      document.querySelector("#title").value = task.title;
      document.querySelector("#description").value = task.description || "";
      document.querySelector("#category").value = task.category || "";
      document.querySelector("#priority").value = task.priority;
      document.querySelector("#dueDate").value = task.dueDate || "";
      editingId = task.id;
      submitButton.textContent = "Save changes";
      cancelButton.hidden = false;
      document.querySelector("#form-heading").textContent = "Edit task";
      document.querySelector("#title").focus();
      showMessage("Editing task.");
    } else if (button.dataset.action === "status") {
      const task = await api(`/api/tasks/${id}`);
      await api(`/api/tasks/${id}/status?status=${nextStatus(task.status)}`, { method: "PATCH" });
      showMessage("Task status updated.");
      await loadTasks();
    } else if (button.dataset.action === "delete") {
      if (!window.confirm("Delete this task?")) return;
      await api(`/api/tasks/${id}`, { method: "DELETE" });
      showMessage("Task deleted.");
      await loadTasks();
    }
  } catch (error) {
    showMessage(`Operation failed: ${error.message}`, true);
  }
});

for (const selector of ["#search", "#status-filter", "#priority-filter"]) {
  document.querySelector(selector).addEventListener(selector === "#search" ? "input" : "change", loadTasks);
}

loadTasks();


