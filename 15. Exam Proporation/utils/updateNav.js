export function showLinks(){
    const guess = document.querySelector('.guest');
    const logUser = document.querySelector('.user');

    const token = sessionStorage.getItem('accessToken');

    if(token){
        logUser.style.display = 'block';

        guess.style.display = 'none';
    }else{
        logUser.style.display = 'none';

        guess.style.display = 'block';
    }
}