
const burgerBarBtn = document.querySelector(".burger-bar-menu-button");
const navBar = document.getElementById("nav-bar");

//adding event listener to hide/show nav bar
burgerBarBtn.addEventListener("click", () => {
  toggleNavBar();
});

//toggles navbar off and on using burger bar icon
toggleNavBar = () => {
  navBar.style.display == "block" && screen.width < 500
    ? (navBar.style.display = "none")
    : (navBar.style.display = "block");
};