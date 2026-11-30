import axios from 'axios';
const baseUrl = 'http://localhost:3001/persons';

const getAll = () => {
    const request = axios.get(baseUrl);
    return request.then(response => response.data);
}

const create = newPhonebookEntry => {
    const request = axios.post(baseUrl, newPhonebookEntry);
    return request.then(response => response.data);
}

const remove = (id) => {
    return axios.delete(`${baseUrl}/${id}`);
}

const update = (updatedNumberObject) => {
    const request = axios.put(`${baseUrl}/${updatedNumberObject.id}`, updatedNumberObject);
    return request.then(response => response.data);
}

export default { getAll, create, remove, update }