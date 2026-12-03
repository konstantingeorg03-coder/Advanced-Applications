import { renderToMain } from "./utils/showInMain.js";
import page from '/node_modules/page/page.mjs';
import { homeTemplate } from "./views/homeView.js";
import { navidationSettings } from "./utils/updateNav.js";
import { loginTemplate } from "./views/loginView.js";
import { loginData } from "./data/loginData.js";
import { logoutData } from "./data/logoutData.js";
import { registerData } from "./data/registerData.js";
import { registerTemplate } from "./views/registerView.js";
import { ourCarsData } from "./data/ourCarsData.js";
import { ourCarsTemplate } from "./views/ourCarsView.js";
import { addCarData } from "./data/addCarData.js";
import { addCarTemplate } from "./views/addCarView.js";
import { detailsData } from "./data/detailsData.js";
import { detailsTemplate } from "./views/detailsView.js";
import { editData } from "./data/editData.js";
import { editTemplate } from "./views/editCarView.js";
import { deleteData } from "./data/deleteData.js";
import { searchData } from "./data/searchData.js";
import { searchTemplate } from "./views/searchView.js";

function showHome(){
    renderToMain(homeTemplate());
}

function showLogin(){
    renderToMain(loginTemplate(onLogin));
}

function onLogin(event){
    event.preventDefault();

    const data = new FormData(event.target);
    const email = data.get('email');
    const password = data.get('password');

    if(email === '' || password === ''){
        alert('Error => Empty Input!');

        return;
    }

    loginData(email, password).then((user) => {
        sessionStorage.setItem('userId', user._id);
        sessionStorage.setItem('accessToken', user.accessToken);
        navidationSettings();
        page.redirect('/');
    }).catch((err) => {
        alert(err.message);
    });
}

function onLogout(){
    logoutData().then(() => {
        sessionStorage.removeItem('userId');
        sessionStorage.removeItem('accessToken');
        navidationSettings();
        page.redirect('/');
    }).catch((err) => {
        alert(err.message);
    })
}

function showRegister(){
    renderToMain(registerTemplate(onRegister));
}

function onRegister(event){
    event.preventDefault();

    const data = new FormData(event.target);
    const email = data.get('email');
    const password = data.get('password');
    const rePass = data.get('re-password');

    if(email === '' || password === '' || rePass === ''){
        alert('Error -> Empty Input!');

        return;
    }

    if(rePass !== password){
        alert('Error -> Not matched passwords!');

        return;
    }

    registerData(email, password).then((user) => {
        sessionStorage.setItem('userId', user._id);
        sessionStorage.setItem('accessToken', user.accessToken);
        navidationSettings();
        page.redirect('/');
    }).catch((err) => {
        alert(err.message);
    })
}

function showOurCars(){
    ourCarsData().then((cars) => {
        renderToMain(ourCarsTemplate(cars));
    });
}

function showAddCar(){
    renderToMain(addCarTemplate(toAddCar))
}

function toAddCar(event){
    event.preventDefault();

    const data = new FormData(event.target);
    const model = data.get('model');
    const imageUrl = data.get('imageUrl');
    const price = data.get('price');
    const weight = data.get('weight');
    const speed = data.get('speed');
    const about = data.get('about');

    if(model === '' || imageUrl === '' || price === '' || weight === '' || speed === '' || about === ''){
        alert('Error => Empty Input!');

        return;
    }

    const car = { model, imageUrl, price, weight, speed, about };

    addCarData(car).then(() => {
        page.redirect('/cars');
    }).catch((err) => {
        alert(err.message);
    })
}

function showDetails(ctx){
    const id = ctx.params.id;

    detailsData(id).then((car) => {
        const isOwner = sessionStorage.getItem('userId') === car._ownerId;
        renderToMain(detailsTemplate(car, isOwner, () => onDelete(id)));
    })
}

function showEdit(ctx){
    const id = ctx.params.id;

    detailsData(id).then((car) => {
        renderToMain(editTemplate(car, (event) => onEdit(event, id)));
    });
}

function onEdit(event, id){
    event.preventDefault();

    const data = new FormData(event.target);
    const model = data.get('model');
    const imageUrl = data.get('imageUrl');
    const price = data.get('price');
    const weight = data.get('weight');
    const speed = data.get('speed');
    const about = data.get('about');

    if(model === '' || imageUrl === '' || price === '' || weight === '' || speed === '' || about === ''){
        alert('Empty Input!');

        return;
    }

    const car = {model, imageUrl, price, weight, speed, about};

    editData(id, car).then(() => {
        page.redirect(`/details/${id}`)
    }).catch((err) => {
        alert(err.message);
    })
}

function onDelete(id){
    if(!confirm('Are you sure?')){
        return;
    }

    deleteData(id).then(() => {
        page.redirect('/cars');
    }).catch((err) => {
        alert(err.message);
    })
}

function showSearch(){
    renderToMain(searchTemplate(onSearch));
}

function onSearch(event){
    event.preventDefault();

    const data = new FormData(event.target);
    const search = data.get('search');

    if(search === ''){
        alert('Emty Input');

        return;
    }

    searchData(search).then((cars) => {
        renderToMain(searchTemplate(onSearch, cars));
    }).catch((err) => {
        alert(err.message);
    })
}

const logoutBtn = document.getElementById('logoutBtn');
logoutBtn.addEventListener('click', onLogout);

page('/search', showSearch);
page('/edit/:id', showEdit);
page('/details/:id', showDetails);
page('/addcar', showAddCar);
page('/cars', showOurCars);
page('/register', showRegister);
page('/login', showLogin);
navidationSettings();
page('/', showHome);
page.start();