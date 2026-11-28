export function navigation(){
    const token = sessionStorage.getItem('accessToken');

    const user = document.querySelector('.user');
    const guest = document.querySelector('.guest');

    if(token){
        user.style.display = 'block';

        guest.style.display = 'none';
    }else{
        user.style.display = 'none';

        guest.style.display = 'block';
    }
}