export function ourCarsData(){
    return fetch('http://localhost:3030/data/cars?sortBy=_createdOn%20desc')
    .then((response) => {
        if(!response.ok) throw new Error(`${response.status}`);

        return response.json();

    }).then((data) => {
        return data;
    })
}