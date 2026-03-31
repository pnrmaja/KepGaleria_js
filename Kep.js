export default class Kep {
    #obj = {};
    #index = 0;

    constructor(obj, index, szuloElem) {
        this.#obj = obj;
        this.#index = index;
        this.szuloElem = szuloElem;

        this.megjelenit();
        this.esemenykezelo();
    }

    megjelenit() {
        let kod = `
            <div class="kartya">
                <img src="${this.#obj.kep}" alt="${this.#obj.cim}">
                <p>${this.#obj.cim}</p>
                <button>Kiválaszt</button>
            </div>
        `;

        this.szuloElem.insertAdjacentHTML("beforeend", kod);
    }

    esemenykezelo() {
        const gomb = this.szuloElem.querySelector(".kartya:last-child button");

        gomb.addEventListener("click", () => {
            this.sajatEsemeny();
        });
    }

    sajatEsemeny() {
        const e = new CustomEvent("kivalaszt", {
            detail: this.#obj
        });
        window.dispatchEvent(e);
    }
}