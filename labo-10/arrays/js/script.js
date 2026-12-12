// js/script.js - oefening 5: arrays

// 5.1 Maak een array deStijl met "Theo van Doesburg", "Piet Mondriaan",
//     "Bart van der Leck", "Gerrit Rietveld" en "Georges Vantongerloo".
//     Toon elk element met for...of.
let deStijl = ["Bart van der Leck", "Gerrit Rietveld", "Georges Vantogerloo"];
for (namen of deStijl) {
    console.log(namen);
}


// 5.2 Maak een array kunstenaars met "Pablo Picasso", "Amedeo Modigliani" en
//     "Edouard Manet".
let kunstenaars = ["pablo picasso", "amedeo modigliani", "edouard manet"];
console.log(kunstenaars);

//  Doe daarna, elk in een eigen statement:
//     - voeg vooraan "Claude Monet" toe
let naam1 = kunstenaars.splice(0,0, "claude monet");
console.log(kunstenaars);

//     - haal "Pablo Picasso" weg
let naam2 = kunstenaars.splice(kunstenaars.indexOf("pablo picasso"),1);
console.log(kunstenaars);
//     - haal "Amedeo Modigliani" weg
let naam3 = kunstenaars.splice(kunstenaars.indexOf("amedeo modigliani"),1);
console.log(kunstenaars);
//     - voeg achteraan "Edgar Degas" toe
let naam4 = kunstenaars.push("edgar degas")
console.log(kunstenaars);
//     Toon het resultaat als één string, met een komma en een spatie tussen de namen.
console.log(kunstenaars.join(", "))

// 5.3 Maak een lege array kwadraten. Voeg met een lus de kwadraten van 1 tot en
//     met 20 toe (1, 4, 9, ...). Bereken daarna met een tweede lus de som.
//     Toon: 20 kwadraten, samen ...
let kwadraten = [];
for (let i = 1; i <= 20; i++) {
    kwadraten.push(Math.pow(i, 2));
}

som = 0;
for (let i = 0; i < kwadraten.length; i++) {
    som += kwadraten[i];
}
console.log(`20 kwadraten samen: ${kwadraten}`)
console.log(`de som is ${som}`)


// 5.4 Een array kan arrays bevatten.
const juichen = [[3, "hoera"], [2, "joehoe"], [4, "hehe"]];
//     Toon elk woord zo vaak als het getal ervoor zegt: 3 keer hoera, 2 keer joehoe,
//     4 keer hehe. Je hebt een lus in een lus nodig. Tip: juichen[1][1] is "joehoe".
for (let i = 0; i < juichen[0][0]; i++) {
    console.log(juichen[0][1])
}

for (let i = 0; i < juichen[1][0]; i++) {
    console.log(juichen[1][1])
}

for (let i = 0; i < juichen[2][0]; i++) {
    console.log(juichen[2][1])
}
// 5.5 Tel en reken over een hele rij.
const scores = [14, 8, 17, 9, 12, 10];
//     Tel hoeveel scores 10 of meer zijn, en bereken het gemiddelde.
//     Toon: 4 van de 6 geslaagd, gemiddelde 11.7

let geslaagd = [];
let getal;
let totaal = 0;
for (let i = 0; i < scores.length; i++) {
    getal = scores[i];
    if (getal >= 10) {
        geslaagd.push(getal);
    }
    totaal += getal;
}
console.log(`er zijn ${geslaagd.length} mensen geslaagd`);
console.log(`het gemiddelde is ${(totaal/scores.length).toFixed(1)}`)