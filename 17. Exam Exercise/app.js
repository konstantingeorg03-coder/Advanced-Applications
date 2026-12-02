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



const logoutBtn = document.getElementById('logoutBtn');
logoutBtn.addEventListener('click', onLogout);

page('/cars', showOurCars);
page('/register', showRegister);
page('/login', showLogin);
navidationSettings();
page('/', showHome);
page.start();