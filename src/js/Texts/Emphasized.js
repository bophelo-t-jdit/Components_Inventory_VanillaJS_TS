class Emphasized extends HTMLElement {
    constructor() {
        super();

        this.attachShadow({ mode: 'open' }).innerHTML = `
        <p><em><slot></slot></em></p>
        `;
    }
}

/**
 * Only use this on the script file assigned to the html file 
 * you want to use this component.
*/
customElements.define('emphasize-text', Emphasized);