import "./styles.css";

import loadHome from "./home.js";
import loadMenu from "./menu.js";
import loadContact from "./contact.js";

function clear() {
    document.querySelector("#content").replaceChildren();
}

loadHome();

const homeBtn = document.querySelector("#home-btn");
const menuBtn = document.querySelector("#menu-btn");
const contactBtn = document.querySelector("#contact-btn");

document.querySelector("#home-btn").addEventListener("click", () => {
    clear();
    loadHome();
});

document.querySelector("#menu-btn").addEventListener("click", () => {
    clear();
    loadMenu();
});

document.querySelector("#contact-btn").addEventListener("click", () => {
    clear();
    loadContact();
});