/* ── State ───────────────────────────────────────────────── */
let currentFilter = "All";

/* ── DOM refs ────────────────────────────────────────────── */
const taskList       = document.getElementById("task-list");
const taskForm       = document.getElementById("task-form");
const formError      = document.getElementById("form-error");
const statTotal      = document.getElementById("stat-total");
const statPending    = document.getElementById("stat-pending");
const statCompleted  = document.getElementById("stat-completed");
const progressBar    = document.getElementById("progress-bar");
const progressPct    = document.getElementById("progress-percent");
const filterBtns     = document.querySelectorAll(".filter-btn");

/* ── Helpers ─────────────────────────────────────────────── */
function showError(msg) {
  formError.textContent = msg;
  formError.hidden = false;
}

function clearError() {
  formError.textContent = "";
  formError.hidden = true;
}

function updateStats(stats) {
  statTotal.textContent     = stats.total;
  statPending.textContent   = stats.pending;
  statCompleted.textContent = stats.completed;
  progressBar.style.width   = stats.progress + "%";
  progressPct.textContent   = stats.progress + "%";
}

/* ── Render tasks ────────────────────────────────────────── */
function renderTasks(tasks) {
  if (tasks.length === 0) {
    taskList.innerHTML = '<p class="empty-msg">No tasks here yet.</p>';
    return;
  }

  taskList.innerHTML = tasks.map(task => `
    <div class="task-card priority-${task.priority} ${task.status === "Completed" ? "completed-task" : ""}"
         id="task-${task.id}">
      <input
        type="checkbox"
        class="task-checkbox"
        data-id="${task.id}"
        data-status="${task.status}"
        ${task.status === "Completed" ? "checked" : ""}
        title="${task.status === "Completed" ? "Mark as Pending" : "Mark as Completed"}"
      />
      <div class="task-info">
        <div class="task-title">${escapeHtml(task.title)}</div>
        <div class="task-meta">
          <span>📖 ${escapeHtml(task.subject)}</span>
          <span class="badge badge-${task.priority}">${task.priority}</span>
          <span>${task.status === "Completed" ? "✅ Completed" : "⏳ Pending"}</span>
        </div>
      </div>
      <button class="btn btn-delete" data-id="${task.id}" title="Delete task">🗑</button>
    </div>
  `).join("");
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ── Load tasks ──────────────────────────────────────────── */
async function loadTasks() {
  try {
    const url = currentFilter === "All"
      ? "/api/tasks"
      : `/api/tasks?status=${currentFilter}`;

    const res  = await fetch(url);
    const data = await res.json();

    renderTasks(data.tasks);
    updateStats(data.statistics);
  } catch {
    taskList.innerHTML = '<p class="empty-msg">Could not load tasks. Is the server running?</p>';
  }
}

/* ── Add task ────────────────────────────────────────────── */
taskForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  clearError();

  const title    = document.getElementById("title").value.trim();
  const subject  = document.getElementById("subject").value.trim();
  const priority = document.getElementById("priority").value;

  if (!title)   { showError("Please enter a task title.");  return; }
  if (!subject) { showError("Please enter a subject.");     return; }

  try {
    const res  = await fetch("/api/tasks", {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify({ title, subject, priority })
    });
    const data = await res.json();

    if (!res.ok) { showError(data.error || "Failed to add task."); return; }

    taskForm.reset();
    document.getElementById("priority").value = "Medium";
    updateStats(data.statistics);
    loadTasks();
  } catch {
    showError("Network error. Please try again.");
  }
});

/* ── Toggle status / Delete (event delegation) ───────────── */
taskList.addEventListener("click", async (e) => {
  // Delete
  const deleteBtn = e.target.closest(".btn-delete");
  if (deleteBtn) {
    const id = Number(deleteBtn.dataset.id);
    await deleteTask(id);
    return;
  }

  // Toggle status via checkbox
  const checkbox = e.target.closest(".task-checkbox");
  if (checkbox) {
    const id        = Number(checkbox.dataset.id);
    const curStatus = checkbox.dataset.status;
    const newStatus = curStatus === "Completed" ? "Pending" : "Completed";
    await updateStatus(id, newStatus);
  }
});

async function updateStatus(id, newStatus) {
  try {
    const res  = await fetch(`/api/tasks/${id}`, {
      method:  "PATCH",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify({ status: newStatus })
    });
    const data = await res.json();

    if (!res.ok) { alert(data.error || "Failed to update task."); return; }

    updateStats(data.statistics);
    loadTasks();
  } catch {
    alert("Network error. Please try again.");
  }
}

async function deleteTask(id) {
  if (!confirm("Delete this task?")) return;

  try {
    const res  = await fetch(`/api/tasks/${id}`, { method: "DELETE" });
    const data = await res.json();

    if (!res.ok) { alert(data.error || "Failed to delete task."); return; }

    updateStats(data.statistics);
    loadTasks();
  } catch {
    alert("Network error. Please try again.");
  }
}

/* ── Filter buttons ──────────────────────────────────────── */
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    loadTasks();
  });
});

/* ── Initial load ────────────────────────────────────────── */
loadTasks();
