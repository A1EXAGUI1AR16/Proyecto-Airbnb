import { LitElement, html, css} from "lit";
import './alojamientoAirbnb.js';

export class PrincipalAirbnb extends LitElement {
    static properties= {
        lodging: {type:Array},
        locationFilter:{type:String},
        priceFilter:{type:Number},
        typeFilter:{type:String}
    }
    constructor()   {
        super();
        this.lodging =[];
        this.locationFilter = '';
        this.priceFilter = 0;
        this.typeFilter = '';
    }
    static styles = css`
      :host {
        display: block;
        font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, "Helvetica Neue", sans-serif;
        color: #222;
      }
      header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 20px 50px;
        border-bottom: 1px solid #ebebeb;
        box-shadow: 0 1px 5px rgba(0, 0, 0, 0.08);
        position: sticky;
        top: 0;
        background-color: white;
        z-index: 1000;
      }
      .logo img {
        height: 32px;
        width: auto;
      }
      .content-search {
        display: flex;
        align-items: center;
        border: 1px solid #DDDDDD;
        border-radius: 40px; 
        padding: 8px 8px 8px 24px;
        box-shadow: 0 1px 2px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.05);
        transition: box-shadow 0.2s ease;
      }

      .content-search:hover {
        box-shadow: 0 2px 4px rgba(0,0,0,0.18);
      }

      .search {
        display: flex;
        align-items: center;
      }

      .filter {
        border-right: 1px solid #DDDDDD;
        padding: 0 16px;
      }
      .search > .filter:last-of-type {
        border-right: none;
      }

      select {
        border: none;
        background-color: transparent;
        -webkit-appearance: none;
        -moz-appearance: none;
        appearance: none;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
      }

      select:focus {
        outline: none;
      }
      .bi-search {
        background-color: #FF385C; 
        color: white;
        border-radius: 50%;
        padding: 10px;
        margin-left: 12px;
        cursor: pointer;
        width: 16px;
        height: 16px;
        transition: background-color 0.2s ease;
      }
      .bi-search:hover {
        background-color: #E00025; 
      }
      main {
        padding: 40px 50px;
      }
      @media (max-width: 768px) {
        header {
          flex-direction: column;
          gap: 15px;
          padding: 15px;
        }
        .content-search {
          width: 100%;
          box-sizing: border-box; 
        }    
        main {
          padding: 20px;
        }
      }
    `;

     connectedCallback(){
     super.connectedCallback();
     fetch(`http://localhost:3000/alojamientos`)
     .then((res)=> res.json())
     .then((data)=> (this.lodging = data));
 }

 filtrarUbicacion(e) {
    this.locationFilter = e.target.value;
 }
  filtrarPrecio(e) {
    this.priceFilter = e.target.value;
 }
  filtrarTipo(e) {
    this.typeFilter = e.target.value;
 }
  render() {
    return html`
    <header>
        <div class="logo"><img src="./img/logoAirbnb.png" alt="Logo Airbnb"></div>
        <div class="content-search">
            <div class="search">
                <div class="filter">
                    <select id="location" @change =${this.filtrarUbicacion}>
                        <option value="" disabled selected>Ubicacion</option>
                        <option value ="CDMX">CDMX</option>
                        <option value ="Guerrero">Guerrero</option>
                        <option value ="Juarez">Juarez</option>
                        <option value ="Guadalajara">Guadalajara</option>
                    </select>
                </div>
                <div class="filter">
                    <select id="price" @change =${this.filtrarPrecio}>
                        <option value="" disabled selected>Precio</option>
                        <option value ="500-1000">$500 - $1000</option>
                        <option value ="1000-1500">$1000 - $1500</option>
                        <option value ="1500-2000">$1500 - $2000</option>
                        <option value ="2000-6500">$2000 - +</option>
                    </select>
                </div>
                <div class="filter">
                  <select id="type" @change =${this.filtrarTipo}>
                      <option value="" disabled selected>Tipo de Hospedaje</option>
                      <option value ="hotel">Hotel</option>
                      <option value ="departamento">Departamento</option>
                      <option value ="casa">Casa</option>
                  </select>
                </div>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-search" viewBox="0 0 16 16">
              <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"/>
            </svg>
        </div>
        <div class="menu"></div>
    </header>
    <main>
        <div class="alojamientos">
            <alojamiento-airbnb .lodging=${this.lodging} .locationFilter=${this.locationFilter} .priceFilter=${this.priceFilter} .typeFilter=${this.typeFilter}></alojamiento-airbnb>
        </div>
    </main>
    `;
  };
}

customElements.define('principal-airbnb', PrincipalAirbnb);