import { renderToMain } from "./utils/showInMain.js";
import { navigation } from "./utils/updateNav.js";
import { homeTemplate } from "./views/homeView.js";
import page from './node_modules/page/page.mjs';
import { loginData } from "./data/sendData.js";
import { loginTemplate } from "./views/loginView.js";
import { logoutData } from "./data/sendData.js";
import { registerTemplate } from "./views/registerView.js";
import { registerData } from "./data/sendData.js";
import { ourCarsTemplate } from "./views/ourCarsView.js";
import { ourCarsData } from "./data/sendData.js";
import { createCarData } from "./data/sendData.js";
import { createCarTemplate } from "./views/createCarView.js";
import { detailsData } from "./data/sendData.js";
import { detailstemplate } from "./views/detailsViews.js";
import { deleteData } from "./data/sendData.js";
import { editCarData } from "./data/sendData.js";
import { editTemplate } from "./views/editView.js";
import { searchTemplate } from "./views/searchView.js";
import { searchData } from "./data/sendData.js";

function showHome(){
    renderToMain(homeTemplate())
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
        alert('Error -> Empaty input');

        return;
    }

    loginData(email, password).then((user) => {
        sessionStorage.setItem('accessToken', user.accessToken);
        sessionStorage.setItem('userId', user._id);
        navigation();
        page.redirect('/');
    }).catch((err) => {
        alert(err.message);
    })
}

function onLogout(){
    logoutData().then(() => {
        sessionStorage.removeItem('accessToken');
        sessionStorage.removeItem('userId');
        navigation();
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
    const rePass = data.get('re-password')

    if(email === '' || password === '' || rePass === ''){
        alert('Error -> Empaty input');

        return;
    }

    if(rePass !== password){
        alert('Error -> incorrect password');

        return;
    }

    registerData(email, password).then((user) => {
        sessionStorage.setItem('accessToken', user.accessToken);
        sessionStorage.setItem('userId', user._id);
        navigation();
        page.redirect('/');
    }).catch((err) => {
        alert(err.message);
    })
}

function showOurCars(){
    ourCarsData().then((cars) => renderToMain(ourCarsTemplate(cars)));
}

function showCreate(){
    renderToMain(createCarTemplate(onCreate));
}

function onCreate(event){
    event.preventDefault();

    const data = new FormData(event.target);
    const model = data.get('model');
    const img = data.get('imageUrl');
    const price = data.get('price');
    const weight = data.get('weight');
    const speed = data.get('speed');
    const about = data.get('about');

    if(model === '' || img === '' || price === '' || weight === '' || speed === '' || about === ''){
        alert('Error -> Empty Input');

        return;
    }

    const car = {model, imageUrl: img, price, weight, speed, about};

    createCarData(car).then(() => page.redirect('/cars')).catch((err) => {
        alert(err.message);
    })
}

function showDetails(ctx){
    const id = ctx.params.id;

    detailsData(id).then((car) => {
        const isOwner = sessionStorage.getItem('userId') === car._ownerId;
        renderToMain(detailstemplate(car, isOwner, () => onDelete(id)));
    })
}

function onDelete(id){
    if(!confirm('Are you sure?')){
        return;
    }

    deleteData(id).then(() => page.redirect('/cars')).catch((err) => {
        alert(err.message);
    })
}

function showEdit(ctx){
    const id = ctx.params.id;

    detailsData(id).then((car) => renderToMain(editTemplate(car, (event) => onEdit(event, id))));
}

function onEdit(event, id){
    event.preventDefault();

    const data = new FormData(event.target);
    const model = data.get('model');
    const img = data.get('imageUrl');
    const price = data.get('price');
    const weight = data.get('weight');
    const speed = data.get('speed');
    const about = data.get('about');

    if(model === '' || img === '' || price === '' || weight === '' || speed === '' || about === ''){
        alert('Error -> Empty Input');

        return;
    }

    const car = {model, imageUrl: img, price, weight, speed, about};

    editCarData(id, car).then(() => page.redirect(`/details/${id}`)).catch((err) => {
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
        alert('Error -> Empty Input');
        return;
    }

    searchData(search).then((cars) => {
        renderToMain(searchTemplate(onSearch, cars));
    }).catch((err) => {
        alert(err.message);
    });
}

const logoutBtn = document.getElementById('logoutBtn');
logoutBtn.addEventListener('click', onLogout);

page('/search', showSearch);
page('/edit/:id', showEdit);
page('/details/:id', showDetails)
page('/addcar', showCreate)
page('/cars', showOurCars);
page('/register', showRegister);
page('/login', showLogin);
page('/', showHome);
navigation();
page.start();

