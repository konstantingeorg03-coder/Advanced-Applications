export function detailsData(id){
    return fetch(`http://localhost:3030/data/cars/${id}`)
    .then((response) => {
        if(!response.ok) throw new Error(`${response.status}`);

        return response.json();

    }).then((data) => {
        return data;
    })
}