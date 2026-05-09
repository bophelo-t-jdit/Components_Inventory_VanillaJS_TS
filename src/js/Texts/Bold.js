class Bold extends HTMLElement {
    constructor() {
        super();

        this.attachShadow({ mode: 'open' }).innerHTML = `
        <p><b><slot></slot></b></p>
        `;
    }
}

/**
 * Only use this on the script file assigned to the html file 
 * you want to use this component.
*/
customElements.define('bold-text', Bold);