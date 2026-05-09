export class Important extends HTMLElement {
    constructor() {
        super();

        this.attachShadow({ mode: 'open' }).innerHTML = `
        <p><strong><slot></slot></strong></p>
        `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'im-text': Important
    }
}