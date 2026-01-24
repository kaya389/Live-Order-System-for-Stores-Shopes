import axios from 'axios';

const API_URL = 'https://localhost:7090/api';

export const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const HUB_URL = 'https://localhost:7090/orderHub';