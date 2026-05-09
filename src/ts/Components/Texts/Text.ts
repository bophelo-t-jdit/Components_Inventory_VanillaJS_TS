export class Text extends HTMLElement {
    constructor() {
        super();

        this.attachShadow({ mode: 'open' }).innerHTML = `
        <style></style>
        <p><slot></slot></p>
        `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'string-text': Text
    }
}