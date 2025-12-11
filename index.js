let deButton = document.querySelector("header > button");
let deNav = document.querySelector("header nav");

deButton.onclick = toggleMenu;

function toggleMenu() {
  deNav.classList.toggle("active");
  
}