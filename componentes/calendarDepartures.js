import { LitElement, html, css} from "lit";

export class CalendarArrivals extends LitElement    {
    static properties = {
     openedModal: {type:Boolean},
     currentDate:{type:Object}
  }
  constructor() {
    super();
    this.lodging = null;
    this.openedModal = false;
    this.currentDate = new Date();
  }
  static styles = css`
    .font-modal {
      position: fixed; 
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.65); 
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1000;
      font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, "Helvetica Neue", sans-serif;
    }
    .font-modalhidden {
      display: none;
    }
    .content-modal {
      background: white;
      border-radius: 12px;
      padding: 24px;
      width: 90%;
      max-width: 450px; 
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      position: relative; 
    }
    .close-modal {
      position: absolute;
      top: 16px;
      left: 16px;
    }

    .close-modal button {
      background: none;
      border: none;
      cursor: pointer;
      padding: 0;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .close-modal button svg {
      width: 24px;
      height: 24px;
      color: #222;
    }
    
    .close-modal button:hover {
        background-color: #f0f0f0;
    }

    .content-title {
      text-align: center;
      padding-bottom: 24px;
      border-bottom: 1px solid #ebebeb;
      margin-bottom: 24px;
    }

    .content-title h3 {
      font-size: 22px;
      font-weight: 600;
      margin: 0;
    }

    .content-calendar input[type="date"] {
      width: 100%;
      padding: 12px;
      border: 1px solid #b0b0b0;
      border-radius: 8px;
      font-size: 16px;
      font-family: inherit; 
      box-sizing: border-box; 
      margin-bottom: 24px;
    }

    .content-save button {
      width: 100%;
      background-color: #E61E4D; 
      color: white;
      border: none;
      padding: 14px 0;
      border-radius: 8px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 0.2s;
    }

    .content-save button:hover {
      background-color: #D70466; 
    }
    
  `;
  closeModal(){
    this.openedModal = false;
    this.dispatchEvent(new CustomEvent('cerrarModal'));
  }
  contentDate(){
    const date = this.shadowRoot.querySelector('#calendar-arrival').value;
    if(date.length <=0 ){
        alert("llena los campos");
        return;
    } else{
        this.dispatchEvent(new CustomEvent('guardar-fecha',{
            detail :{date:date}
        }));
        this.closeModal();
    }
  }
  _formatDateForInput(date) {
    if (!date) return '';
    return date.toISOString().slice(0, 10);
  }
  render()  {
    return html`
    <div class = "font-modal${this.openedModal ? '' : 'hidden'}">
        <div class="content-modal">
                <div class="close-modal">
                    <button @click =${this.closeModal}><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-x-circle" viewBox="0 0 16 16">
  <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/>
  <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708"/>
</svg></button>
                </div>
                    <div class="content-title">
                        <h3>Llegada</h3> 
                 </div>
                    <div class="content-calendar">
                <input type="date" id="calendar-arrival" .value=${this._formatDateForInput(this.currentDate)}>
            </div>
            <div class="content-save">
                <button @click=${this.contentDate}>Guardar</button>
            </div>
        </div>
    </div>
    `;
  }
}
customElements.define('modal-departures', CalendarArrivals);