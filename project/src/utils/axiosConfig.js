import axios from 'axios';
import { API_BASE_URL } from '../config'; // Ensure accurate path to config

// Configure default axios instance
axios.defaults.baseURL = API_BASE_URL;

axios.interceptors.response.use(
    (response) => response,
    (error) => {
        if (!error.response) {
            // Network error (server down, no internet, CORS issues)
            const event = new Event('network-error');
            window.dispatchEvent(event);
        }
        return Promise.reject(error);
    }
);

export default axios;
