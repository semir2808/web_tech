// js/script.js - oefening 3: het flatgebouw
// Lees de opgave. index.html en css/stijl.css wijzig je niet.

const deur = document.querySelector(".deur");
const raam = document.querySelectorAll(".raam");
const plaatjeRef = document.querySelector(".plaatje");

function gebouw() {
    let teller = 0;
    for (let i=0; i< raam.length; i++) {
        let random = raam[i].textContent = Math.round(Math.random()*5);
        if (raam[i].textContent === "5") {
            raam[i].classList.add("vol");
        }
        else {
             raam[i].classList.remove("vol");
        }
        teller += random;
    }
    plaatjeRef.textContent = `aantal bewoners: ${teller}`
}


deur.addEventListener("click", gebouw)