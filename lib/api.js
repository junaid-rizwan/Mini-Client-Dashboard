import axios from 'axios';

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';


const apiClient = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});


export const getUserStatus = (userId) => {
    return userId % 2 === 0 ? 'Active' : 'Inactive';
};


export const fetchUsers = async () => {
    try {
        const response = await apiClient.get('/users');
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            throw new Error(`Failed to fetch users: ${error.message}`);
        }
        throw new Error('An unexpected error occurred');
    }
};


export const fetchUserById = async (id) => {
    try {
        const response = await apiClient.get(`/users/${id}`);
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            throw new Error(`Failed to fetch user: ${error.message}`);
        }
        throw new Error('An unexpected error occurred');
    }
};

