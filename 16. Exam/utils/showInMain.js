import {render} from '/node_modules/lit-html/lit-html.js'

export function renderToMain(template){
    const main = document.querySelector('main');

    render(template, main);
}