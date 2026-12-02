export function logoutData(){
    return fetch('http://localhost:3030/users/logout', 
        {
            headers: {'X-Authorization': sessionStorage.getItem('accessToken')}
        }
    ).then((response) => {
        if(!response.ok) throw new Error(`${response.status}`);
    })
} 