let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            <span>${task}</span>
            <div>
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>
            </div>
        `;

        const deleteBtn = li.querySelector(".delete-btn");

        deleteBtn.addEventListener("click", function () {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        });

        const editBtn = li.querySelector(".edit-btn");

        editBtn.addEventListener("click", function () {

            const newTask = prompt("Edit Task", task);

            if (newTask !== null && newTask.trim() !== "") {
                tasks[index] = newTask;
                saveTasks();
                renderTasks();
            }
        });

        taskList.appendChild(li);
    });
}

function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push(taskText);

    saveTasks();
    renderTasks();

    taskInput.value = "";
}

renderTasks();

