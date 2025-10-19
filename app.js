const taskInput = document.querySelector(".input");
const addBtn = document.querySelector(".addBtn");
const taskSection = document.querySelector(".task-section");
const warningSection = document.querySelector(".warning-section");
const darkBtn = document.querySelector(".darkBtn");
const body = document.querySelector("body");
const nav = document.querySelector("nav");
const darkInput = document.querySelector(".input");
const darkCard = document.querySelectorAll(".task-card");
const darkSun = document.querySelector(".fa-sun");
const darkMoon = document.querySelector(".fa-moon");

let lists = JSON.parse(localStorage.getItem("toDolist")) || [];

lists.forEach(addTask);

addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (text === "") {
    warningSection.classList.add("show-warning");
    setTimeout(() => {
      warningSection.classList.remove("show-warning");
    }, 500);
  } else {
    warningSection.classList.remove("show-warning");
    lists.push(text);
    localStorage.setItem("toDolist", JSON.stringify(lists));
    addTask(text);
    taskInput.value = "";
  }
});

function addTask(text) {
  const card = document.createElement("div");
  card.classList.add("task-card");

  card.innerHTML = `
  <h4>${text}</h4>
  <button class="delBtn"><i class="fa-solid fa-trash"></i></button>
  `;

  const delBtn = card.querySelector(".delBtn");
  delBtn.addEventListener("click", () => {
    // remove from the array
    lists = lists.filter((task) => task !== text);
    // update the local storage
    localStorage.setItem("toDolist", JSON.stringify(lists));
    // remove from the list
    card.remove();
  });

  taskSection.appendChild(card);
}

// darkBtn.addEventListener("click", () => {

//   body.classList.toggle("darkBody");
//   nav.classList.toggle("darkNav");
//   darkInput.classList.toggle("darkInput");
//   darkCard.forEach((card) => {
//     card.classList.toggle("task-card-dark");
//   });
//   if (darkMoon.style.display !== "none") {
//     darkMoon.style.display = "none";
//     darkSun.style.display = "inline-block"; // Show sun
//   } else {
//     darkMoon.style.display = "inline-block"; // Show moon
//     darkSun.style.display = "none";
//   }

// });

function enableDarkMode() {
  body.classList.add("darkBody");
  nav.classList.add("darkNav");
  darkInput.classList.add("darkInput");
  document.querySelectorAll(".task-card").forEach((card) => {
    card.classList.add("task-card-dark");
  });
  darkMoon.style.display = "none";
  darkSun.style.display = "inline-block";
  localStorage.setItem("theme", "dark");
}

// ✅ Function to disable dark mode
function disableDarkMode() {
  body.classList.remove("darkBody");
  nav.classList.remove("darkNav");
  darkInput.classList.remove("darkInput");
  document.querySelectorAll(".task-card").forEach((card) => {
    card.classList.remove("task-card-dark");
  });
  darkMoon.style.display = "inline-block";
  darkSun.style.display = "none";
  localStorage.setItem("theme", "light");
}

// ✅ When page loads, check localStorage
if (localStorage.getItem("theme") === "dark") {
  enableDarkMode();
} else {
  disableDarkMode();
}

// ✅ Toggle button logic
darkBtn.addEventListener("click", () => {
  if (body.classList.contains("darkBody")) {
    disableDarkMode();
  } else {
    enableDarkMode();
  }
});
