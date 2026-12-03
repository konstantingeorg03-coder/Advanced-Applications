import {html} from '/node_modules/lit-html/lit-html.js'

export function detailsTemplate(car, isOwner, onDelete){
    return html`
     <section id="details">
          <div id="details-wrapper">
            <img id="details-img" src="${car.imageUrl}" alt="example1" />
            <p id="details-title">${car.model}</p>
            <div id="info-wrapper">
              <div id="details-description">
                <p class="price">Price: €${car.price}</p>
                <p class="weight">Weight: ${car.weight} kg</p>
                <p class="top-speed">Top Speed: ${car.speed} kph</p>
                <p id="car-description">${car.about}</p>
              </div>
              ${isOwner ? html`
                <div id="action-buttons">
                <a href="/edit/${car._id}" id="edit-btn">Edit</a>
                <a href="javascript:void(0)" id="delete-btn" @click=${onDelete}>Delete</a>
              </div>` : ''}
              </div>
            </div>
            </section>`
}