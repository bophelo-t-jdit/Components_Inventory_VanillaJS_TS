class Important extends HTMLElement {
    constructor() {
        super();

        this.attachShadow({ mode: 'open' }).innerHTML = `
        <p><strong><slot></slot></strong></p>
        `;
    }
}

/**
 * Only use this on the script file assigned to the html file 
 * you want to use this component.
*/
customElements.define('im-text', Important);