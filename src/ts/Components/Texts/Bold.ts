export class Bold extends HTMLElement {
    constructor() {
        super();

        this.attachShadow({ mode: 'open' }).innerHTML = `
        <p><b><slot></slot></b></p>
        `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'bold-text': Bold
    }
}