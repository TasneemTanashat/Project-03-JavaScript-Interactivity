
let totalTasks = 0;

const taskInput = document.getElementById("task-input");
const addButton = document.getElementById("add-button");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");

function updateTaskCount() {
    taskCount.textContent = totalTasks;
}

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        return;
    }

    const listItem = document.createElement("li");
    const taskLabel = document.createElement("span");
    const deleteButton = document.createElement("button");

    taskLabel.textContent = taskText;
    taskLabel.classList.add("task-text");

    deleteButton.textContent = "Delete";
    deleteButton.classList.add("delete-button");

    taskLabel.addEventListener("click", function () {
        if (taskLabel.classList.contains("completed")) {
            taskLabel.classList.remove("completed");
        } else {
            taskLabel.classList.add("completed");
        }
    });

    deleteButton.addEventListener("click", function () {
        listItem.remove();
        totalTasks--;
        updateTaskCount();
    });

    listItem.appendChild(taskLabel);
    listItem.appendChild(deleteButton);
    taskList.appendChild(listItem);

    totalTasks++;
    updateTaskCount();

    taskInput.value = "";
    taskInput.focus();
}

addButton.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});
