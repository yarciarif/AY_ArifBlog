import axios from 'axios';
import Cookies from 'js-cookie';

const api = axios.create({
    baseURL: 'http://localhost:5095/api', 
    headers: {
        'Content-Type': 'application/json'
    }
});

// Request Interceptor: Her istekte cookie'deki token'ı kontrol et ve Header'a ekle
api.interceptors.request.use(
    (config) => {
        const token = Cookies.get('token'); // localStorage yerine Cookies kullanıyoruz
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            Cookies.remove('token');
            window.location.href = '/admin-login';
        }
        return Promise.reject(error);
    }
);

export default api;