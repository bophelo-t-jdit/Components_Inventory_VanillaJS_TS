// notes/reference
export class MyElement extends HTMLElement {
  // 1. You must use exactly 'observedAttributes' for the browser to listen
  static get observedAttributes() {
    return ['color'];
  }

  constructor() {
    super();
    // Attach Shadow DOM once in the constructor
    this.attachShadow({ mode: 'open' }).innerHTML = `
      <style>
        p { 
          font-weight: bold; 
          font-family: sans-serif; 
          color: var(--text-color, black); /* Use a CSS variable for easy updates */
        }
      </style>
      <p id="text">Hello World!</p>
    `;
  }

  // 2. The standard method name is 'attributeChangedCallback'
  attributeChangedCallback(name: string, _oldValue: string, newValue: string) {
    if (name === 'color') {
      this.updateColor(newValue);
    }
  }

  // 3. Helper to update the internal Shadow DOM style
  private updateColor(value: string) {
    const p = this.shadowRoot?.querySelector('p');
    if (p) {
      p.style.color = value;
    }
  }

  connectedCallback() {
    // Sync initial attribute if present
    const color = this.getAttribute('color');
    if (color) this.updateColor(color);
  }
}

if (!customElements.get('my-hello')) {
  customElements.define('my-hello', MyElement);
}

declare global {
  interface HTMLElementTagNameMap {
    'my-hello': MyElement;
  }
}