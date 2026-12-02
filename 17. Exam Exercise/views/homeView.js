import {html} from '/node_modules/lit-html/lit-html.js'

export function homeTemplate(){
    return html`
     <section id="hero">
           <img class="hero-logo" src="/images/car-logo.png" alt="logo">
          <h1>
            Peak performance on four wheels. Your ultimate destination for innovation, power, and an unparalleled driving experience.
          </h1>
         
        </section>`;
}