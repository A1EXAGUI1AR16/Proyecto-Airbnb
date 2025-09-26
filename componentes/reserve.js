import { LitElement, html, css} from "lit";
import "./calendarArrivals.js"
import "./calendarDepartures.js"
import "./confirmReservation.js"
export  class ReserveAirbnb extends LitElement    {
  static properties = {
     lodging: {type:Object},
     isArrivalModalOpen: {type:Boolean},
     isDepartureModalOpen: {type:Boolean},
     currentDate:{type:Object},
     arrivalDate:{type:String},
     departuresDate:{type:String},
     guests:{type:String},
     open: {type:Boolean}
  }
  constructor() {
    super();
    this.lodging = null;
    this.isArrivalModalOpen = false;
    this.isDepartureModalOpen = false;
    this.currentDate = new Date();
    this.arrivalDate = '';
    this.departuresDate ='';
    this.guests='';
    this.open=false;
  }
  static styles = css`
    :host {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      color: #222;
    }

    .content-main {
      max-width: 1120px;
      margin: 2rem auto; 
      padding: 1rem;
      display: flex; 
      flex-wrap: wrap; 
      gap: 2rem 3rem; 
    }
    .title, .image {
      flex: 1 1 100%; 
    }

    .title h1 {
      font-size: 1.8rem;
      margin: 0;
    }

    .image img {
      width: 100%;
      height: auto;
      border-radius: 12px;
      object-fit: cover;
    }

    .description {
      flex: 2; 
      min-width: 300px; 
    }
    
    .content-price {
      flex: 1; 
      min-width: 320px;
    }
    .content-description {
      font-size: 1.2rem;
      border-bottom: 1px solid #ddd;
      padding-bottom: 1rem;
    }

    .content-description p {
      font-size: 1rem;
      line-height: 1.6;
      color: #555;
    }
    .content-price {
      border: 1px solid #ddd;
      border-radius: 12px;
      padding: 1.5rem;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
      display: flex;
      flex-direction: column; 
      gap: 1.5rem; 
      align-self: flex-start; 
    }

    .price h3 {
      margin: 0;
      font-size: 1.5rem;
    }
    
    .calendar {
      display: flex; 
      gap: 0.5rem;
      border: 1px solid #ccc;
      border-radius: 8px;
    }

    .calendar .btn-date {
      flex: 1;
      border: none;
      background: none;
      padding: 0.8rem;
      font-size: 1rem;
      text-align: left;
      cursor: pointer;
    }

    .calendar .btn-date:first-child {
      border-right: 1px solid #ccc; 
    }
    .calendar select {
      border: none;
      background: none;
      padding: 0.8rem;
      font-size: 1rem;
      width: 100%; 
    }
    .date-guest-wrapper {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }

    .btn-reserve button {
      width: 100%;
      background-color: #E61E4D; 
      color: white;
      border: none;
      padding: 1rem;
      border-radius: 8px;
      font-size: 1.1rem;
      font-weight: bold;
      cursor: pointer;
      transition: background-color 0.2s;
    }
    
    .btn-reserve button:hover {
      background-color: #D70466;
    }

    .btn-reserve p {
      text-align: center;
      margin: 0.5rem 0 0;
      font-size: 0.8rem;
      color: #777;
    }
    .map {
  flex: 1 1 100%;
  margin-top: 48px; 
  padding-top: 32px; 
  border-top: 1px solid #dddddd; 
}

.map iframe {
  width: 100%;
  height: 480px; 
  border: none; 
  border-radius: 12px; 
}
    `; 
       connectedCallback() {
        super.connectedCallback();
        const id = window.location.hash.split('/')[2];
        this.dbLodging(id);
    }

     async dbLodging(id) {
        try {
            const res = await fetch(`http://localhost:3000/alojamientos/${id}`);
            if (!res.ok) throw new Error('Respuesta de red no fue exitosa');
            this.lodging = await res.json();
        } catch(error) {
            console.error("No se pudo cargar la información de alojamiento: ", error);
        }
    }

    openArrivalModal() { 
      this.isArrivalModalOpen = true; 
    }

    closeArrivalModal() {
       this.isArrivalModalOpen = false; 
      }
    saveArrival(event) {
      this.arrivalDate = event.detail.date;
      console.log("Llegada guardada:", this.arrivalDate);
      this.closeArrivalModal();
    }

    openDepartureModal() {
       this.isDepartureModalOpen = true; 
      }

    closeDepartureModal() { 
      this.isDepartureModalOpen = false;
     }

      saveDeparture(event) {
      this.departuresDate = event.detail.date;
      console.log("Salida guardada:", this.departuresDate);
      this.closeDepartureModal();
    }

    saveGuests(e){
      this.guests = e.target.value;
      console.log(this.guests);
    }

    async saveReserve(reservation) {
      const res = await fetch('http://localhost:3000/reservaciones', {
        method: 'POST', 
        headers: {'Content-Type':'application/json'}, 
        body: JSON.stringify(reservation),
      });
      if(!res.ok) {
        throw new Error("Error al guardar los datos");
      }
      const data = await res.json();
      console.log("los datos se han guardado exitosamente" + data);
      this.openDetailReserve();
    }
   
    callAsync (){
       const sendReserve = {
      'llegada':this.arrivalDate,
      'salida': this.departuresDate,
      'huespedes': this.guests,
      'tipo_de_habitacion': this.lodging.tipo_alojamiento,
      'precio':this.lodging.precio,
      'img':this.lodging.img,
      'ubicacion':this.lodging.ubicacion
    };
    this.saveReserve(sendReserve);
    }

    openDetailReserve(){
        this.open = true;
    }

render()    {
    if (this.open){
            return html`
            <confirm-reserve></confirm-reserve>
            `;
        }
    if (!this.lodging){
        return html`<p>Cargando...</p>`
    }
    return html`
     <div class="content-main">

            <div class="title">
                <h1>${this.lodging.tipo_alojamiento}</h1>
            </div>
            <div class="image">
                <img src="${this.lodging.img}">
            </div>
            <div class="description">
                <div class="content-description">
                    Acerca de <p>${this.lodging.descripcion}</p>
                </div>
            </div>
            <div class="content-price">
                <div class="price">
                    <h3>$${this.lodging.precio}MXN por noche</h3>
                </div>
                    <div class="calendar">
                        <button class="btn-date" @click=${this.openArrivalModal}>Llegada</button>
                        <button class="btn-date" @click=${this.openDepartureModal}>Salida</button>
                    </div>
                     <select id = "guests" @change =${this.saveGuests}>
                        <option value="" disabled selected>Huéspedes</option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="Mas de 4">Más de 4</option>
                    </select>
                <div class="btn-reserve">
                    <button @click=${this.callAsync}>Reservar</button>
                    <p>Aún no se cobrará nada</p>
                </div>
            </div>
            <div class="map">
              <iframe src=${this.lodging.url_ubicacion}></iframe>
            </div>

        </div>
                <modal-arrival 
                .openedModal=${this.isArrivalModalOpen}
                .currentDate=${this.currentDate}
                @cerrarModal=${this.closeArrivalModal}
                @guardar-fecha=${this.saveArrival}
            ></modal-arrival>
            
            <modal-departures 
                .openedModal=${this.isDepartureModalOpen}
                .currentDate=${this.currentDate}
                @cerrarModal=${this.closeDepartureModal}
                @guardar-fecha=${this.saveDeparture}
            ></modal-departures>
    `;
};
}
customElements.define('reserve-airbnb', ReserveAirbnb);