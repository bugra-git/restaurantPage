import { addElements } from "./modules/domAdd.js";
import { showMenu } from "./modules/menu.js";
import { showAbout } from "./modules/about.js";

const bodyElements = document.querySelectorAll("body>*");

addElements();

const menuButton = document.querySelector("#menuButton");
menuButton.addEventListener("click", showMenu);

const aboutButton = document.querySelector("#aboutButton");
aboutButton.addEventListener("click", showAbout);

const homeButton = document.querySelector("#homeButton");
homeButton.addEventListener("click", addElements);
