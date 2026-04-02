import api from '../api/axiosInstance';

const postService = {
    // Tüm postları getiren fonksiyon
    getAllPosts: async () => {
        const response = await api.get('/Posts');
        return response.data;
    },

    // İhtiyaç duyduğunda tek bir postu getirmek için
    getPostById: async (id) => {
        const response = await api.get(`/Posts/${id}`);
        return response.data;
    }
};

export default postService;