export function registerData(email, password){
    return fetch('http://localhost:3030/users/register',
        {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({email, password})
        }
    ).then((response) => {
        if(!response.ok) throw new Error (`${response.status}`);

        return response.json();

    }).then((data) => {
        return data;
    })
}