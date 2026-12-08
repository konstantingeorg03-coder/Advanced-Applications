import {html} from '/node_modules/lit-html/lit-html.js'


export function searchTemplate(cars, onSearch){
    return html`
     <section id="search">
          <div class="form">
            <h4>Search</h4>
            <form class="search-form" @submit=${onSearch}>
              <input type="text" name="search" id="search-input" />
              <button class="button-list">Search</button>
            </form>
          </div>
          <div class="search-result">
            ${cars === undefined ? `` : cars.length === 0  ? html`<h2 class="no-avaliable">No result.</h2>`: 
                cars.map((car) => {
                    return html`<div class="car">
                            <img src="${car.imageUrl}" alt="example1"/>
                            <h3 class="model">${car.model}</h3>
                            <a class="details-btn" href="/details/${car._id}">More Info</a>
                        </div>`})
            }
          </div>
        </section>`
}