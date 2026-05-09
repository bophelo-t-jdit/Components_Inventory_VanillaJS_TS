export class Emphasized extends HTMLElement {
    constructor() {
        super();

        this.attachShadow({ mode: 'open' }).innerHTML = `
        <p><em><slot></slot></em></p>
        `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'emphasize-text': Emphasized
    }
}