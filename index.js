import { KEPLISTA } from "./adat.js";
import Kepek from "./Kepek.js";

const szuloELEM = document.querySelector(".tarolo");
const nagyKepELEM = document.querySelector(".kedvenc");

new Kepek(KEPLISTA, szuloELEM);

megjelenitNagyKep(KEPLISTA[0]);

window.addEventListener("kivalaszt", function (event) {
    megjelenitNagyKep(event.detail);
});

function megjelenitNagyKep(obj) {
    nagyKepELEM.innerHTML = `
        <h2>Kedvenc Kaja🍗🍔🍕</h2>
        <div class="nagykepKartya">
            <img src="${obj.kep}" alt="${obj.cim}">
            <p>${obj.cim}❤️</p>
        </div>
    `;
}