// js/script.js - oefening 2: het raster
// Lees de opgave. index.html en css/stijl.css wijzig je niet.

const kleuren = ["rood", "geel", "blauw", "wit"];

const knopRef = document.querySelector(".opnieuw");
const mainRef = document.querySelector("main");

function generate() {
    mainRef.replaceChildren();
    for (let i=0; i <= 399; i++){
        const p = document.createElement("p");
        p.classList.add(kleuren[Math.floor(Math.random()*kleuren.length)]);
        mainRef.append(p);
    }
}

knopRef.addEventListener("click", generate)