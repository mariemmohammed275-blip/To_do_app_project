    const taskInput = document.getElementById("task-input");
    const addTaskBtn = document.getElementById("add-task");
    const taskList = document.getElementById("task-list");
    const filterTasks = document.getElementById("filter-tasks");

    // Add Task
    addTaskBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    createTask(taskText);
    taskInput.value = "";
    });

    // Function to Create Task
    function createTask(taskText) {
    const li = document.createElement("li");
    li.classList.add("task");

    const span = document.createElement("span");
    span.classList.add("task-text");
    span.innerText = taskText;

    // Actions Container
    const actions = document.createElement("div");
    actions.classList.add("actions");

    // Buttons
    const completeBtn = document.createElement("button");
    completeBtn.innerText = "completed";
    completeBtn.classList.add("complete-btn");
    completeBtn.addEventListener("click", () => {
        li.classList.toggle("completed");
    });

    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.classList.add("edit-btn");
    editBtn.addEventListener("click", () => {
        const newText = prompt("Edit task:", span.innerText);
        if (newText) span.innerText = newText;
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.addEventListener("click", () => {
        li.remove();
    });

    // Append Buttons to Actions
    actions.appendChild(completeBtn);
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actions);

    taskList.appendChild(li);
    }

    // Filter Tasks
    filterTasks.addEventListener("change", (e) => {
    const filter = e.target.value;
    const tasks = taskList.childNodes;

    tasks.forEach(task => {
        if (task.nodeType === 1) { // Ensure it's an element
        switch (filter) {
            case "all":
            task.style.display = "flex";
            break;
            case "completed":
            task.style.display = task.classList.contains("completed") ? "flex" : "none";
            break;
            case "uncompleted":
            task.style.display = !task.classList.contains("completed") ? "flex" : "none";
            break;
        }
        }
    });
    });
