/* ==========================================
   LifeOS Task Management Module
========================================== */

/* ==========================================
   Cached DOM Elements
========================================== */

const taskElements = {

    form: null,

    title: null,

    description: null,

    priority: null,

    category: null,

    dueDate: null

};

/* ==========================================
   Initialize Tasks Module
========================================== */

function initializeTasks() {

  cacheTaskElements();

registerTaskEvents();

renderTasks();

}

/* ==========================================
   Cache DOM Elements
========================================== */

function cacheTaskElements() {

    taskElements.form = document.getElementById("taskForm");

    taskElements.title = document.getElementById("taskTitle");

    taskElements.description = document.getElementById("taskDescription");

    taskElements.priority = document.getElementById("taskPriority");

    taskElements.category = document.getElementById("taskCategory");

    taskElements.dueDate = document.getElementById("taskDueDate");

}

/* ==========================================
   Register Events
========================================== */

function registerTaskEvents() {

    if (!taskElements.form) return;

    taskElements.form.addEventListener("submit", handleTaskSubmit);

}

/* ==========================================
   Handle Form Submit
========================================== */

function handleTaskSubmit(event) {

    event.preventDefault();

    const task = buildTask();

    if (!task) return;

    appState.tasks.push(task);

    console.log("Task Created:", task);

    console.table(appState.tasks);

    clearTaskForm();

renderTasks();

refreshDashboard();
}

/* ==========================================
   Build Task Object
========================================== */

function buildTask() {

    const title = taskElements.title.value.trim();

    const description = taskElements.description.value.trim();

    const priority = taskElements.priority.value;

    const category = taskElements.category.value;

    const dueDate = taskElements.dueDate.value;

    if (!validateTask(title)) {

        return null;

    }

    return {

        id: crypto.randomUUID(),

        title,

        description,

        priority,

        category,

        dueDate,

        completed: false,

        createdAt: new Date(),

        updatedAt: new Date()

    };

}

/* ==========================================
   Validation
========================================== */

function validateTask(title) {

    if (title === "") {

        alert("Task title is required.");

        return false;

    }

    return true;

}

/* ==========================================
   Clear Form
========================================== */

function clearTaskForm() {

    taskElements.form.reset();

}

/* ==========================================
   Placeholder Render Function
========================================== */

/* ==========================================
   Render Tasks
========================================== */

function renderTasks(tasks = appState.tasks) {

    const taskList = document.getElementById("taskList");

    if (!taskList) return;

    taskList.innerHTML = "";

    if (tasks.length === 0) {

        renderEmptyState(taskList);

        return;

    }

    tasks.forEach(task => {

        taskList.appendChild(createTaskCard(task));

    });

}
/* ==========================================
   Empty State
========================================== */

function renderEmptyState(container) {

    container.innerHTML = `
        <div class="card empty-state">
            <h2>No Tasks Yet</h2>
            <p>Create your first task to start managing your productivity.</p>
        </div>
    `;

}
/* ==========================================
   Create Task Card
========================================== */

function createTaskCard(task) {

    const card = document.createElement("div");

    card.className = "card task-card";

    card.dataset.id = task.id;

    card.innerHTML = `

        <div class="task-header">

            <div>

                <h2 class="task-title">${task.title}</h2>

                <p class="task-description">
                    ${task.description || "No description provided."}
                </p>

            </div>

        </div>

        <div class="task-meta">

            <span class="badge priority-${task.priority.toLowerCase()}">
                ${task.priority}
            </span>

            <span class="badge category">
                ${task.category}
            </span>

            <span class="badge due-date">
                ${task.dueDate || "No Due Date"}
            </span>

        </div>

        <div class="task-actions">

            <button class="secondary-btn complete-btn">
                Complete
            </button>

            <button class="secondary-btn edit-btn">
                Edit
            </button>

            <button class="secondary-btn delete-btn">
                Delete
            </button>

        </div>

    `;

    return card;

}