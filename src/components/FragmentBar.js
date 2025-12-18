const styles = new CSSStyleSheet();
styles.replaceSync(/* css */`
  .container {
    perspective: 1400px;
  }

  .cube {
    --w: 50px;
    --h: 50px;
    --multiplier: 4;

    width: var(--w);
    height: var(--h);
    background: #444;
    translate: 7rem 7rem;
    position: relative;
    transform: rotateY(20deg) rotateX(30deg) rotateY(65deg);
    transform-style: preserve-3d;
    transition: transform 0.5s;

    & > div {
      position: absolute;
      width: 100%;
      height: 100%;
      background: red;
      transform-origin: 0 0;

      &.top { transform: rotateY(-90deg) scaleX(var(--multiplier)) ; background: green }
      &.left { transform: rotateX(-90deg) scaleY(var(--multiplier)) rotateY(-90deg); transform-origin: 100% 100%; background: blue; }
      &.right { transform: rotateX(-90deg) scaleY(var(--multiplier)); background: gold; transform-origin: 100% 100%; }
      &.bottom { transform: rotateX(90deg) scaleY(var(--multiplier)); background: deeppink; }
      &.deep { transform: translateZ(calc(var(--w) * var(--multiplier))); background: black; }
    }
  }
`);

class FragmentBar extends HTMLElement {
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
        <div class="cube">
          <div class="top"></div>
          <div class="left"></div>
          <div class="right"></div>
          <div class="bottom"></div>
          <div class="deep"></div>
        </div>
      </div>
    `);
  }
}

customElements.define("fragment-bar", FragmentBar);
