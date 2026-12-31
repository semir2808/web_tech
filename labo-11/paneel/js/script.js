// js/script.js - oefening 1: het paneel en de teller
// Lees de opgave. index.html en css/stijl.css wijzig je niet.

const knopRef = document.querySelector(".paneelknop");
const paneelRef = document.querySelector("#paneel");


const koffieKnopRef = document.querySelector("button.bestel");
const koffieTellerRef = document. querySelector("p.teller");


knopRef.addEventListener("click", function(){
    paneelRef.classList.toggle("open")
});


let teller = 0;
koffieKnopRef.addEventListener("click", function(){
    teller++;
    koffieTellerRef.textContent =`${teller} koffie${ teller==1?"":"s" } besteld`
    if (teller>=5){
        koffieTellerRef.classList.add("druk");
    }
});