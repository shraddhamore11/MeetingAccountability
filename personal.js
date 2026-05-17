let user = JSON.parse(localStorage.getItem("user"));

if (!user) {
  window.location.href = "login.html";
}

function loadPersonalTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  let list = document.getElementById("myTasks");
  list.innerHTML = "";

  let today = new Date();

  let myTasks = tasks.filter(t => t.owner === user.username);

  myTasks.forEach(t => {
    let li = document.createElement("li");

    let deadlineDate = new Date(t.deadline);

    li.innerHTML = `
      <strong>${t.task}</strong><br>
      Due: ${t.deadline}<br>
      Status: ${t.status}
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

loadPersonalTasks();