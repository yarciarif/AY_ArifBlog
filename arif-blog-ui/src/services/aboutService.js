// src/services/aboutService.js
import api from '../api/axiosInstance';

const aboutService = {
    getAbout: async () => {
        const response = await api.get('/About');
        return response.data;
    },
    updateAbout: async (aboutData) => {
        // BURASI ÖNEMLİ: api.put kullanmalı ve veriyi direkt göndermelisin
        const response = await api.put('/About', aboutData); 
        return response.data;
    }
};
export default aboutService;