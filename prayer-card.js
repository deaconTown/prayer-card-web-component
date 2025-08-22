class ToggleCard extends HTMLElement {
  constructor() {
    super();
    // Create a shadow root
    this.attachShadow({ mode: 'open' });

    // Define CSS in a separate variable
    const style = `
            .card {
                background-color: white;
                border: 1px solid #ccc;
                border-radius: 8px;
                box-shadow: 0 4px 8px rgba(0,0,0,0.1);
                padding: 20px;
                width: 300px;
                text-align: center;
            }
            .content-container {
                overflow: hidden;
                transition: max-height 0.3s ease-out;
            }
            .content-container.hidden {
                max-height: 0;
                opacity: 0;
                pointer-events: none;
            }
            .content-container.visible {
                max-height: 500px; /* A large enough value to ensure content is visible */
                opacity: 1;
                transition: max-height 0.5s ease-in, opacity 0.5s ease-in;
            }
            button {
                margin-top: 15px;
                padding: 10px 20px;
                border: none;
                border-radius: 5px;
                background-color: #007bff;
                color: white;
                cursor: pointer;
                font-size: 16px;
            }
            button:hover {
                background-color: #0056b3;
            }
        `;

    // Create the HTML elements dynamically
    const cardContainer = document.createElement('div');
    cardContainer.classList.add('card');

    const header = document.createElement('div');
    header.classList.add('header');
    header.innerHTML = `<slot name="card-title"></slot>`;

    const contentContainer = document.createElement('div');
    contentContainer.id = 'content';
    contentContainer.classList.add('content-container', 'visible');
    contentContainer.innerHTML = `<slot name="card-content"></slot>`;

    const toggleButton = document.createElement('button');
    toggleButton.id = 'toggleButton';
    toggleButton.textContent = 'Hide Text';

    // Append elements to the shadow root
    this.shadowRoot.appendChild(Object.assign(document.createElement('style'), { textContent: style }));
    this.shadowRoot.appendChild(cardContainer);
    cardContainer.appendChild(header);
    cardContainer.appendChild(contentContainer);
    cardContainer.appendChild(toggleButton);

    // Get elements for event listeners (from the dynamically created elements)
    this._toggleButton = this.shadowRoot.querySelector('#toggleButton');
    this._content = this.shadowRoot.querySelector('#content');

    // Initial state
    this._isHidden = false;

    // Attach event listener to the button
    this._toggleButton.addEventListener('click', this._handleToggle.bind(this));
  }

  // The rest of the class remains the same
  _handleToggle() {
    this._isHidden = !this._isHidden;
    this._updateUI();

    // Dispatch a custom event to notify the parent document
    const eventName = this._isHidden ? 'textHidden' : 'textShown';
    const event = new CustomEvent(eventName, {
      bubbles: true,
      composed: true,
      detail: {
        visible: !this._isHidden
      }
    });
    this.dispatchEvent(event);
  }

  _updateUI() {
    if (this._isHidden) {
      this._content.classList.add('hidden');
      this._content.classList.remove('visible');
      this._toggleButton.textContent = 'Show Text';
    } else {
      this._content.classList.remove('hidden');
      this._content.classList.add('visible');
      this._toggleButton.textContent = 'Hide Text';
    }
  }
}

// Define the custom element
customElements.define('prayer-card', ToggleCard);
