let user = JSON.parse(localStorage.getItem("user"));

if (!user) {
  window.location.href = "login.html";
}

document.getElementById("userDisplay").innerText =
  "Logged in as: " + user.username;

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask() {
  let task = document.getElementById("task").value;
  let deadline = document.getElementById("deadline").value;

  tasks.push({
    task: task,
    owner: user.username,
    deadline: deadline,
    status: "Pending"
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
}

function displayTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  let today = new Date();

  tasks.forEach((t, index) => {
    let li = document.createElement("li");

    let deadlineDate = new Date(t.deadline);

    li.innerHTML = `
      ${t.task} (${t.owner}) - ${t.deadline}
      <br>
      <button onclick="markDone(${index})">✔ Done</button>
    `;

    if (deadlineDate < today && t.status !== "Done") {
      li.classList.add("overdue");
    }

    if (t.status === "Done") {
      li.classList.add("done");
    }

    list.appendChild(li);
  });
}

function markDone(index) {
  tasks[index].status = "Done";
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
}

function logout() {
  localStorage.removeItem("user");
  window.location.href = "login.html";
}

displayTasks();