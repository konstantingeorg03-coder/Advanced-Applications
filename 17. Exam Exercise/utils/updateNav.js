export function navidationSettings(){
    const user = document.querySelector('.user');
    const guest = document.querySelector('.guest');

    const token = sessionStorage.getItem('accessToken');

    if(token){
        user.style.display = 'block';

        guest.style.display = 'none';

    }else{
        user.style.display = 'none';

        guest.style.display = 'block';
    }
    
}