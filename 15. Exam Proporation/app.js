import { renderToMain } from "./utils/showInMain.js";
import { homeTemplate } from "./views/homeView.js";
import page from './node_modules/page/page.mjs'
import { loginTemplate } from "./views/loginView.js";
import { loginData } from "./data/sendData.js";
import { showLinks } from "./utils/updateNav.js";
import { logoutData } from "./data/sendData.js";
import { registerData } from "./data/sendData.js";
import { registerTemplate } from "./views/registerView.js";
import { dashboardTemplate } from "./views/dashboardView.js";
import { dashboardData } from "./data/sendData.js";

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
        alert('Error -> Empty Input');

        return;
    }

    loginData(email, password).then((user) => {
        sessionStorage.setItem('accessToken', user.accessToken);
        sessionStorage.setItem('userId', user._id);
        showLinks();
        page.redirect('/');
    }).catch((err) => {
        alert(err.message);
    });
}

function onLogout(){
    logoutData().then(() => {
        sessionStorage.removeItem('accessToken');
        sessionStorage.removeItem('userId');
        showLinks();
        page.redirect('/');
    }).catch((err) => {
        alert(err.message);
    });
}

function onRegister(event){
    event.preventDefault();

    const data = new FormData(event.target);
    const email = data.get('email');
    const password = data.get('password');
    const rePass = data.get('re-password');

    if(email === '' || password === '' || rePass === ''){
        alert("Passwords don't match");

        return;
    }

    if(rePass !== password){
        alert("Passwords don't match");

        return;
    }

    registerData(email, password).then((user) => {
        sessionStorage.setItem('accessToken', user.accessToken);
        sessionStorage.setItem('userId', user._id);
        showLinks();
        page.redirect('/');
    }).catch((err) => {
        alert(err.message);
    });
}

function showRegister(){
    renderToMain(registerTemplate(onRegister));
}

function showDashboard(){
    dashboardData().then((tips) => renderToMain(dashboardTemplate(tips)));
}

const logoutBtn = document.getElementById('logoutBtn');
logoutBtn.addEventListener('click', onLogout);

page('/dashboard', showDashboard);
page('/register', showRegister);
page('/login', showLogin)
page('/', showHome);
showLinks();
page.start();