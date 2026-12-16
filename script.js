document.getElementById("year").textContent = new Date().getFullYear();
const toggle = document.querySelector(".menu-toggle");
const header = document.querySelector(".site-header");
toggle.addEventListener("click", () => header.classList.toggle("menu-open"));
document.querySelectorAll("nav a").forEach(link => link.addEventListener("click", () => header.classList.remove("menu-open")));
