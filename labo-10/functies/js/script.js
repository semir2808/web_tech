// js/script.js - oefening 6: functies
// Elke functie geeft haar resultaat terug met return. Het tonen gebeurt buiten de functie.

// 6.1 Schrijf berekenOppervlakte(basis, hoogte).
//     Toon het resultaat voor 2 en 3, en voor 4.5 en 2.
function berekenOppervlakte (basis, hoogte) {
    const opp = basis * hoogte;
    return opp;
}
console.log(berekenOppervlakte(2,3));
console.log(berekenOppervlakte(4.5,2));
// 6.2 Schrijf isDeelbaar(getal, deler): geeft true of false terug.
//     Gebruik de functie in een if: toon "800 is deelbaar door 5".
function isDeelbaar(getal, deler) {
    if (getal % deler === 0) {
        const resultaat = true;
        console.log(`${getal} is deelbaar door ${deler}.`);
        return resultaat;

    }
    else {
        const resultaat = false;
        console.log("het is niet deelbaar.");
        return resultaat;
    }
}
console.log(isDeelbaar(800,5));

// 6.3 Schrijf maakGroet(voornaam, uur): "Goedemorgen, Tim" voor 12 uur,
//     "Goedemiddag, Tim" van 12 tot 18 uur, "Goedenavond, Tim" daarna.
//     Roep de functie drie keer aan, met 9, 14 en 20.
function maakGroet(naam, uur) {
    if (uur < 12) {
        return `goedemoregen, ${naam}`;
    }
    else if (uur > 12 && uur < 18) {
        return `goedemiddag, ${naam}`;
    }
    else {
        return `goedeavond, ${naam}`;
    }
}
console.log(maakGroet("semir", 8));

// 6.4 Schrijf berekenSom(getallen): krijgt een array, geeft de som terug.
//     Toon de som van [3.2, 2.8, 4.5] met twee cijfers na de komma.
let som = 0;
let getallen = [];
function berekenSom(getallen) {
    for (let i = 0; i < getallen.length; i++) {
        som += getallen[i];
    }
    return som;

}
console.log(berekenSom([14,3,2,1]));

// 6.5 Schrijf isDeelbaar nog een keer, als arrow function, onder de naam isDeelbaarKort.
//     Toon isDeelbaarKort(800, 3).
const isDeelbaarKort = (getal, deler) => getal % deler === 0;
console.log(isDeelbaarKort(800,3));

// 6.6 Schrijf fizzBuzz(getal): geeft "Fizz", "Buzz", "FizzBuzz" of het getal terug.
//     Toon met een lus het resultaat voor 1 tot en met 15.
function fizzBuzz(getal) {
    if (getal % 3 === 0 && getal % 5 === 0) {
        return "FizzBuzz";
    }
    else if (getal % 3 === 0) {
        return "Fizz";
    }
    else if (getal % 5 === 0) {
        return "Buzz";
    }
    else {
        return getal;
    }
}

for (let i = 1; i <= 15; i++) {
    console.log(fizzBuzz(i))
}