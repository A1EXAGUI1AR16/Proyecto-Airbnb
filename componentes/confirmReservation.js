import { LitElement, html, css} from "lit";
export class ConfirmReservation extends LitElement{
static properties = {
 lodging: {type:Array}
}

static styles=css`
:host {
      display: block;
      font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, "Helvetica Neue", sans-serif;
      background-color: #f7f7f7; 
    }

    .content-reservation {
      max-width: 1280px;
      margin: 0 auto;
      padding: 40px 24px;
    }
    .content-title h1 {
      font-size: 32px;
      font-weight: 700;
      color: #222;
      margin: 0 0 32px 0;
    }
    .db-reservation {
      display: flex;
      flex-wrap: wrap; 
      gap: 24px; 
    }

    .tarjeta {
      display: flex;
      flex-direction: column; 
      
      flex: 1 1 300px; 
      
      background-color: #fff;
      border-radius: 12px;
      overflow: hidden; 
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      cursor: pointer;
    }

    .tarjeta:hover {
      transform: translateY(-5px); 
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.12);
    }

    .tarjeta img {
      width: 100%;
      height: 200px;
      object-fit: cover; 
    }

    .tarjeta h6 {
      font-size: 16px;
      font-weight: 600;
      color: #222;
      margin: 16px 16px 4px 16px; 
      white-space: nowrap; 
      overflow: hidden;
      text-overflow: ellipsis; 
    }

    .tarjeta span {
      font-size: 14px;
      color: #717171;
      margin: 0 16px 16px 16px;
    }
`;
constructor(){
    super()
    this.lodging = [];
}
connectedCallback() {
        super.connectedCallback();
        const id = window.location.hash.split('/')[2];
        this.dbLodging(id);
    }

    async dbLodging() {
        try {
            const res = await fetch('http://localhost:3000/reservaciones');
            if (!res.ok) throw new Error('Respuesta de red no fue exitosa');
            this.lodging = await res.json();
        } catch(error) {
            console.error("No se pudo cargar la información de alojamiento: ", error);
        }
    }
render(){
    return html`
    <div class="content-reservation">
        <div class="content-title">
        <h1>Tu(s) reservacion(es)</h1>
        </div>
        <div class="db-reservation">
            ${this.lodging.map((lod) => html`
            <div class="tarjeta">
                <img src="${lod.img}" alt="Alojamiento en ${lod.ubicacion || ''}">
                <span>${lod.ubicacion}</span>
                <h6>${lod.tipo_de_habitacion}</h6>
                <span>$${lod.precio}MXN</span>
                <span>Numero de huespedes: ${lod.huespedes}</span>
                <span>Fecha de llegada: ${lod.llegada}</span>
                <span>Fecha de salida: ${lod.salida}</span>
            </div>
            `)}
        </div>
    </div>
    `;
}

} 
customElements.define('confirm-reserve', ConfirmReservation);