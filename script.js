const menu = document.getElementById("menu");
const sideMenu = document.getElementById("sideMenu");

menu.addEventListener("click", () => {
  sideMenu.classList.toggle("sideMenu");
});
closeEl.addEventListener("click",() => {
  sideMenu.classList.add("sideMenu");
}

)