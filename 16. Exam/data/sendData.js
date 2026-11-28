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
            headers: {'X-Authorization': sessionStorage.getItem('accessToken')}
        }
    ).then((response) => {
        if(!response.ok) throw new Error(`${response.status}`);
    })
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

export function ourCarsData(){
    return fetch('http://localhost:3030/data/cars?sortBy=_createdOn%20desc')
    .then((response) => {
        if(!response.ok) throw new Error(`${response.status}`);

        return response.json();

    }).then((data) => {
        return data;
    })
}

export function createCarData(car){
    return fetch('http://localhost:3030/data/cars', 
        {
            method: 'POST',
            headers: {'Content-Type': 'application/json', 'X-Authorization': sessionStorage.getItem('accessToken')},
            body: JSON.stringify(car)
        }
    ).then((response) => {
        if(!response.ok) throw new Error(`${response.status}`);

        return response.json();
    }).then((data) => {
        return data;
    })
}

export function detailsData(id){
    return fetch(`http://localhost:3030/data/cars/${id}`)
    .then((response) => {
        if(!response.ok) throw new Error(`${response.status}`);

        return response.json();
    }).then((data) => {
        return data;
    })
}

export function deleteData(id){
    return fetch(`http://localhost:3030/data/cars/${id}`,
        {
            method: 'DELETE',
            headers: {'X-Authorization': sessionStorage.getItem('accessToken')}
        }
    ).then((response) => {
        if(!response.ok) throw new Error(`${response.status}`);
    })
}

export function editCarData(id, car){
    return fetch(`http://localhost:3030/data/cars/${id}`,
        {
            method: 'PUT',
            headers: {'Content-Type': 'application/json', 'X-Authorization': sessionStorage.getItem('accessToken')},
            body: JSON.stringify(car)
        }
    ).then((response) => {
        if(!response.ok) throw new Error(`${response.status}`);

        return response.json();
    }).then((data) => {
        return data;
    })
}

export function searchData(query){
    return fetch(`http://localhost:3030/data/cars?where=model%20LIKE%20%22${query}%22`)
    .then((response) => {
        if(!response.ok) throw new Error(`${response.status}`);

        return response.json();
    }).then((data) => {
        return data;
    })
}