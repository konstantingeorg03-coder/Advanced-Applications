export function loginData(email, password){
    return fetch('http://localhost:3030/users/login', 
        {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({email, password})
        }
    ).then((response) => {
        if(!response.ok) throw new Error(`${response.status}`);

        return response.json();
    }).then((data) => {
        return data; 
    })
}

export function logoutData(){
    return fetch('http://localhost:3030/users/logout',
        {
            headers: {'X-authorization': sessionStorage.getItem('accessToken')}
        }
    )
    .then((response) => {
        if(!response.ok) throw new Error(`${response.status}`);
    });
}

export function registerData(email, password){
    return fetch('http://localhost:3030/users/register', 
        {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({email, password})
        }
    ).then((response) => {
        if(!response.ok) throw new Error(`${response.status}`);

        return response.json();
    }).then((data) => {
        return data;
    })
}

export function dashboardData(){
    return fetch('http://localhost:3030/data/mindfultips?sortBy=_createdOn%20desc')
    .then((response) => {
        if(!response.ok) throw new Error(`${response.status}`);

        return response.json();
    }).then((data) => {
        return data;
    })
}