import "@/components/FragmentBar.js";

const styles = new CSSStyleSheet();
styles.replaceSync(/* css */`
  :host {
    perspective: 1400px;
  }

  .container {
    --size: 600px;

    display: flex;
    width: var(--size);
    height: 50px;
    transform: rotateX(-30deg) rotateY(-40deg) rotateZ(-10deg);
    transform-style: preserve-3d;
  }

  .fragment {
    background: #527afe;
    border: 3px solid #fff;
    border-inline-width: 0;
    width: var(--fragment-size, 100%);
    height: 100%;
    transform: none;
  }

    &.container {
      background: none;
      border: 0;
      position: relative;
    }

    &.start { border-inline-start-width: 3px; }
    &.end { border-inline-end-width: 3px; }
  }
`);

class AmsieBar extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.adoptedStyleSheets.push(styles);
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this.shadowRoot.setHTMLUnsafe(/* html */`
      <div class="container">
        <div class="fragment start"></div>
        <div class="fragment container">
          <fragment-bar></fragment-bar>
        </div>
        <div class="fragment"></div>
        <div class="fragment container"></div>
        <div class="fragment"></div>
        <div class="fragment container"></div>
        <div class="fragment end"></div>
      </div>
    `);
  }
}

customElements.define("amsie-bar", AmsieBar);
