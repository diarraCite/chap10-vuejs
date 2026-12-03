import axios from 'axios';
import { useUserStore } from '@/stores/auth';
const http = axios.create({
    baseURL: import.meta.env.VITE_APP_API_URL
});

http.interceptors.request.use(
    (config) => {
        const store = useUserStore()
        if (store.token) {
            config.headers.Authorization = `Bearer ${store.token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export default http;