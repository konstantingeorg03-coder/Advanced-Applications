import {html} from '/node_modules/lit-html/lit-html.js'

export function dashboardTemplate(tips){
    return html`
    <h3 class="heading">Mindful Tips</h3> 
     <section id="tips-dashboard">
        <!-- Display a div with information about every post (if any)-->
        ${tips.map((tip) => html`
            <div class="tip">
          <img src="${tip.imageUrl}" alt="example1" />
          <h3 class="title">${tip.title}</h3>
          <div class="tip-info">
            <p class="type">Type: ${tip.type}</p>
            <p class="difficulty">Difficulty: ${tip.difficulty}</p>
            </div>
            <a class="details-btn" href="/details/${tip._id}">View Tip</a>
          </div>`)}
      </section>
      ${tips.length === 0 ? html`<h3 class="empty">No Mindful Tips Added Yet.</h3>` : ''}`
}