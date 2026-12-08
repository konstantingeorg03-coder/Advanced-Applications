export function searchData(query){
    return fetch(`http://localhost:3030/data/cars?where=model%20LIKE%20%22${query}%22`)
    .then((response) => {
        if(!response.ok) throw new Error(`${response.status}`);

        return response.json();
    });
}