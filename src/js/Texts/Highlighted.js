class Highlighted extends HTMLElement {
    static get allAttribute() {
        return ['bgColor', 'color'];
    }

    constructor() {
        super();

        this.attachShadow({ mode: 'open' }).innerHTML = `
        <p><mark><slot></slot></mark></p>
        `;
    }

    // 2. The standard method name is 'attributeChangedCallback'
    attributeChangedCallback(name, _oldValue, newValue) {
        if (name === 'background-color') this.updateBackgroundColor(newValue)
        

        if (name === 'color') this.updateColor(newValue);
        
    }

    // 3. Helper to update the internal Shadow DOM style
    updateColor(value) {
        const mark = this.shadowRoot?.querySelector('mark');
        if (mark) mark.style.color = value;
        
    }

    updateBackgroundColor(value) {
        const mark = this.shadowRoot?.querySelector('mark');
        if (mark) mark.style.backgroundColor = value;
        
    }

    connectedCallback() {
        // Sync initial attribute if present
        const color = this.getAttribute('color');
        const bgColor = this.getAttribute('bgColor');
        if (color) this.updateColor(color);
        if (bgColor) this.updateBackgroundColor(bgColor);
    }
}

if (!customElements.get('highlighted-text')) {
    customElements.define('highlighted-text', Highlighted);
}

/**
 * Only use this on the script file assigned to the html file 
 * you want to use this component.
*/
customElements.define('highlighted-text', Highlighted);