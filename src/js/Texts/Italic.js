class Italic extends HTMLElement {
    constructor() {
        super();

        this.attachShadow({ mode: 'open' }).innerHTML = `
        <p><i><slot></slot></i></p>
        `;
    }
}

/**
 * Only use this on the script file assigned to the html file 
 * you want to use this component.
*/
customElements.define('italic-text', Italic);