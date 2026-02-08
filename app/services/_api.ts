import axios from 'axios';

const API_URL = '';

export const api = axios.create({
    baseURL: `${API_URL}/api`,
    timeout: 5000,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const HUB_URL = `${API_URL}/orderHub`;

export default {};