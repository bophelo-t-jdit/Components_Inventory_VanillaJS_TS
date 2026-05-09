export class Italic extends HTMLElement {
    constructor() {
        super();

        this.attachShadow({ mode: 'open' }).innerHTML = `
        <p><i><slot></slot></i></p>
        `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'italic-text': Italic
    }
}