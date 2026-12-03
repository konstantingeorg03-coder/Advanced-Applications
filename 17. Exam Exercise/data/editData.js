export function editData(id, car){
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