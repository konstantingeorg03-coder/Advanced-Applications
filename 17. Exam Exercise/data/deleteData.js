export function deleteData(id){
    return fetch(`http://localhost:3030/data/users/${id}`,
        {
            method: 'DELETE',
            headers: {'X-Authorization': sessionStorage.getItem('accessToken')}
        }
    ).then((response) => {
        if(!response.ok) throw new Error(`${response.status}`);
    })
}