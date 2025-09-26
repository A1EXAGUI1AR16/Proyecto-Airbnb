import { LitElement, html, css} from "lit";
import './reserve.js';

export class AlojamientoAirbnb extends LitElement {
    static properties = {
        lodging: {type:Array},
        open: {type:Boolean},
        locationFilter:{type:String},
        priceFilter:{type:String},
        typeFilter:{type:String}
    };

    constructor(){
        super();
        this.lodging = [];
        this.open = false;
        this.locationFilter = '';
        this.priceFilter = '';
        this.typeFilter = '';
    }
    static styles = css`
      :host {
        display: block;
        max-width: 1280px; 
        margin: 0 auto; 
        padding: 20px;
        font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, "Helvetica Neue", sans-serif;
      }
      
      h2 {
        font-size: 26px;
        font-weight: 700;
        color: #222;
        margin-bottom: 24px;
      }

      .content-lodging {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 24px; 
      }

      .tarjeta { 
        border-radius: 12px;
        overflow: hidden; 
        cursor: pointer;
        transition: transform 0.2s ease, box-shadow 0.2s ease;
        background: #fff;
        display: flex;
        flex-direction: column;
      }

      .tarjeta:hover {
        transform: translateY(-5px); 
        box-shadow: 0 8px 16px rgba(0,0,0,0.12);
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
        margin: 12px 12px 4px 12px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .tarjeta span {
        font-size: 14px;
        color: #717171;
        margin: 0 12px 12px 12px;
      }
    `;
    
    connectedCallback() {
        super.connectedCallback();
        this.dbLodging();
    }

    async dbLodging() {
        try {
            const res = await fetch('http://localhost:3000/alojamientos');
            if (!res.ok) throw new Error('Respuesta de red no fue exitosa');
            this.lodging = await res.json();
        } catch(error) {
            console.error("No se pudo cargar la información de alojamiento: ", error);
        }
    }
     openDetails(id)  {
        window.location.hash = `#/alojamientos/${id}`;
        this.open = true;
     }

     get _filterTarget() {
        return this.lodging.filter((lod)=> {
            const locationTarget = !this.locationFilter || lod.ubicacion === this.locationFilter;
            const typeTarget = !this.typeFilter || lod.tipo === this.typeFilter;

            let priceTarget = false;
            if (!this.priceFilter) { 
                priceTarget = true;
            } else { 
                const [minStr, maxStr] = this.priceFilter.split('-');
                const minPrice = parseInt(minStr, 10);
                const maxPrice = parseInt(maxStr, 10);
                if (minPrice && maxPrice) {
                    priceTarget = lod.precio >= minPrice && lod.precio <= maxPrice;
                }
            }
            return locationTarget && priceTarget && typeTarget;
        });
     }

    render() {
        if (this.open){
            return html`
            <reserve-airbnb></reserve-airbnb>
            `;
        }
        const valueFilter = this._filterTarget;
        return html`
        <h2>Alojamientos Disponibles</h2>
        <div class="content-lodging">
            ${valueFilter.map((filter) => html`
            <div class="tarjeta" @click = ${() => this.openDetails(filter.id)}>
                <img src="${filter.img}" alt="Alojamiento en ${filter.ubicacion || ''}">
                <h6>${filter.tipo_alojamiento}</h6>
                <span>$${filter.precio}MXN</span>
            </div>
            `)}
        </div>
        `;
    }
}

customElements.define('alojamiento-airbnb', AlojamientoAirbnb);