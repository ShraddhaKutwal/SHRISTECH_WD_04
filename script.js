const ADMIN = {
  user: "admin",
  pass: "admin123"
};

let blogs = JSON.parse(localStorage.getItem("blogs")) || [];
let loggedIn = false;
let currentBlog = null;

/* PAGE CONTROL */
function showPage(id) {
  document.querySelectorAll(".page").forEach(p => p.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");

  if (id === "home") renderBlogs();
  if (id === "admin") renderAdmin();
}

/* LOGIN */
function login() {
  const u = username.value;
  const p = password.value;

  if (u === ADMIN.user && p === ADMIN.pass) {
    loggedIn = true;
    showPage("admin");
  } else {
    alert("Wrong credentials");
  }
}

function logout() {
  loggedIn = false;
  showPage("home");
}

/* BLOG CRUD */
function addBlog() {
  if (!loggedIn) return;

  blogs.push({
    id: Date.now(),
    title: title.value,
    content: content.value,
    likes: 0
  });

  localStorage.setItem("blogs", JSON.stringify(blogs));
  title.value = "";
  content.value = "";
  renderAdmin();
}

function deleteBlog(id) {
  blogs = blogs.filter(b => b.id !== id);
  localStorage.setItem("blogs", JSON.stringify(blogs));
  renderAdmin();
}

/* RENDER */
function renderBlogs() {
  const list = document.getElementById("blog-list");
  list.innerHTML = "";

  blogs.forEach(b => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <h3>${b.title}</h3>
      <button onclick="openBlog(${b.id})">Read</button>
    `;
    list.appendChild(div);
  });
}

function renderAdmin() {
  const list = document.getElementById("admin-list");
  list.innerHTML = "";

  blogs.forEach(b => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${b.title}
      <button onclick="deleteBlog(${b.id})">❌</button>
    `;
    list.appendChild(li);
  });
}

/* VIEW BLOG */
function openBlog(id) {
  currentBlog = blogs.find(b => b.id === id);
  document.getElementById("view-title").innerText = currentBlog.title;
  document.getElementById("view-content").innerText = currentBlog.content;
  document.getElementById("likes").innerText = currentBlog.likes;
  showPage("view");
}

function likeBlog() {
  currentBlog.likes++;
  document.getElementById("likes").innerText = currentBlog.likes;
  localStorage.setItem("blogs", JSON.stringify(blogs));
}

/* INIT */
showPage("home");
