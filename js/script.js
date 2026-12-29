
const dialog = document.getElementById("taskDialog");
const form = document.getElementById("taskForm");
const title = document.getElementById("title");
const desc = document.getElementById("desc");
const due = document.getElementById("due");
const priority = document.getElementById("priority");
const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");
const cancelBtn = document.getElementById("cancelBtn");
const formTitle = document.getElementById("formTitle");
const search = document.getElementById("search");
const filter = document.getElementById("filter");

let tasks = [];
let editId = null;

function loadTasks() {
    let savedTasks = localStorage.getItem("tasks");

    if (savedTasks !== null) {
        tasks = JSON.parse(savedTasks);
    }

    displayTasks();
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

addBtn.addEventListener("click", function () {
    form.reset();
    editId = null;
    formTitle.textContent = "Add Task";
    dialog.showModal();
});

cancelBtn.addEventListener("click", function () {
    dialog.close();
});

function addTask() {
    let taskTitle = title.value.trim();
    let taskDesc = desc.value.trim();
    let taskDue = due.value;
    let taskPriority = priority.value;

    if (taskTitle === "" || taskDue === "") {
        alert("Please enter task title and due date");
        return;
    }

    let newTask = {
        id: Date.now(),
        title: taskTitle,
        description: taskDesc,
        dueDate: taskDue,
        priority: taskPriority
    };

    tasks.push(newTask);

    saveTasks();
    displayTasks();
    form.reset();
    dialog.close();
}

function displayTasks() {
    taskList.innerHTML = "";

    let searchValue = search.value.toLowerCase();
    let filterValue = filter.value;

    for (let i = 0; i < tasks.length; i++) {
        let task = tasks[i];

        let titleMatch = task.title.toLowerCase().includes(searchValue);
        let descMatch = task.description.toLowerCase().includes(searchValue);

        let priorityMatch = filterValue === "All" || task.priority === filterValue;

        if ((titleMatch || descMatch) && priorityMatch) {
            let li = document.createElement("li");
            li.classList.add("task");
            li.classList.add(task.priority.toLowerCase());

            let info = document.createElement("div");
            info.classList.add("info");

            let h2 = document.createElement("h2");
            h2.textContent = task.title;

            let p = document.createElement("p");
            p.textContent = task.description;

            let small = document.createElement("small");

            let b = document.createElement("b");
            b.textContent = task.priority;

            small.appendChild(b);
            small.appendChild(document.createTextNode(" Due " + task.dueDate));

            info.appendChild(h2);
            info.appendChild(p);
            info.appendChild(small);

            let actions = document.createElement("div");
            actions.classList.add("actions");

            let editBtn = document.createElement("button");
            editBtn.textContent = "Edit";
            editBtn.className = "edit";
            editBtn.dataset.id = task.id;

            let deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.className = "danger";
            deleteBtn.dataset.id = task.id;

            actions.appendChild(editBtn);
            actions.appendChild(deleteBtn);

            li.appendChild(info);
            li.appendChild(actions);

            taskList.appendChild(li);
        }
    }
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (editId === null) {
        addTask();
    } else {
        updateTask();
    }
});

function editTask(id) {
    let index = tasks.findIndex(function (task) {
        return task.id === id;
    });

    if (index !== -1) {
        editId = id;

        title.value = tasks[index].title;
        desc.value = tasks[index].description;
        due.value = tasks[index].dueDate;
        priority.value = tasks[index].priority;

        formTitle.textContent = "Update Task";
        dialog.showModal();
    }
}

function updateTask() {
    let index = tasks.findIndex(function (task) {
        return task.id === editId;
    });

    if (index !== -1) {
        if (title.value.trim() === "" || due.value === "") {
            alert("Please enter task title and due date");
            return;
        }

        tasks[index].title = title.value.trim();
        tasks[index].description = desc.value.trim();
        tasks[index].dueDate = due.value;
        tasks[index].priority = priority.value;

        saveTasks();
        displayTasks();

        form.reset();
        editId = null;
        dialog.close();
    }
}

function deleteTask(id) {
    let index = tasks.findIndex(function (task) {
        return task.id === id;
    });

    if (index !== -1) {
        tasks.splice(index, 1);

        saveTasks();
        displayTasks();
    }
}

taskList.addEventListener("click", function (e) {
    if (e.target.classList.contains("edit")) {
        let id = Number(e.target.dataset.id);
        editTask(id);
    }

    if (e.target.classList.contains("danger")) {
        let id = Number(e.target.dataset.id);
        deleteTask(id);
    }
});

search.addEventListener("input", function () {
    displayTasks();
});

filter.addEventListener("change", function () {
    displayTasks();
});

loadTasks();
