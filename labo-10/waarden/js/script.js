// js/script.js - oefening 2: waarden en rekenen
// Schrijf onder elke opdracht je code. Alles verschijnt in de console.
// Regels: const tenzij je een reden hebt voor let, template literals, puntkomma's.

// 2.1 Maak variabelen voor je voornaam, je naam en je woonplaats.
//     Toon: Hallo, ik ben Bert Sterkx en ik woon in Antwerpen.
//     (met je eigen gegevens, in één template literal)
let naam = "semir vehbic";
let plaats = "stabroek"
console.log(`hallo ik ben ${naam} en ik woon in ${plaats}`);

// 2.2 Maak urenInEenDag, dagenInEenJaar en urenInEenJaar (die laatste bereken je).
//     Toon: In een jaar zijn er 8760 uren.
const uren = 24 * 365;
console.log(`in een jaar zijn er ${uren} uren`)

// 2.3 Bereken op dezelfde manier het aantal minuten in een decennium (reken met 365 dagen).
//     Kies zelf goede namen. Toon: In een decennium zijn er ... minuten.
const minuten = 365 * 10 * 24;
console.log(`in een decenium zijn er ${minuten} minuten`)
// 2.4 Hoeveel seconden ben jij oud? Vertrek van je leeftijd in jaren.
//     Toon: Ik ben ongeveer ... seconden oud.
const seconden = 18 * 365 * 24 * 60 * 60;

console.log(`ik ben ongeveer ${seconden} seconden out`)

// 2.5 Iemand is 912000000 seconden oud. Hoeveel volledige jaren is dat?
//     Toon: Wie 912000000 seconden oud is, is ... jaar.
const randomSeconden = 912000000;
const secondenJaar = 365 * 24 * 60 * 60;
console.log(`wie ${randomSeconden} seconden out is, is ${randomSeconden/secondenJaar} jaar`);

// 2.6 Een rechthoek: basisInCm is 2, hoogteInCm is 3.
//     Toon: De oppervlakte is 6 cm².
//     Toon: De omtrek is 10 cm.
const basisInCm = 2;
const hoogteInCm = 3;
const omtrek = 2*basisInCm + 2*hoogteInCm;
console.log(`de omtrek in cm is ${omtrek} cm`)


// 2.7 Een koffie kost 3.2 euro. Je bestelt er 3.
//     Toon eerst het totaal zoals JavaScript het berekent.
//     Toon dan: Totaal: 9.60 euro
const prijsKoffie = 3.2;
const aantal = 3;
const prijs = prijsKoffie*aantal;
console.log(`totaal: ${prijs.toFixed(2)} euro`);


// 2.8 Een string heeft eigenschappen en methods.
const zin = "Edgar Degas was a French artist famous for his paintings, sculptures, prints, and drawings.";
//     Toon het aantal tekens van zin.
console.log(zin);
console.log(`deze zin heeft ${zin.length} tekens`);
//     Toon alleen het stuk "French artist" (slice).
console.log(zin.slice(18, 32));
//     Toon de zin met "famous" vervangen door "known".
console.log(zin.replace("famous", "known"));
//     Toon de zin in hoofdletters.
console.log(zin.toUpperCase());
//     Toon of het woord "dance" in de zin staat.
console.log(zin.includes("dance"));

