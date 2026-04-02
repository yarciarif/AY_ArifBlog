import { create } from 'zustand';
import axiosInstance from '../api/axiosInstance';

const useContactStore = create((set) => ({
  messages: [], // Mesaj listesi burada tutulacak
  loading: false,
  success: false,
  error: null,
  
  // Mesaj Gönderme (Zaten yapmıştık)
  sendMessage: async (formData) => {
    set({ loading: true, success: false, error: null });
    try {
      await axiosInstance.post('/Contact', formData);
      set({ success: true, loading: false });
      setTimeout(() => set({ success: false }), 3000);
    } catch {
      set({ error: "Mesaj gönderilemedi.", loading: false });
    }
  },

  // Mesajları Getirme (Yeni eklendi)
  fetchMessages: async () => {
    set({ loading: true, error: null });
    try {
      const response = await axiosInstance.get('/Contact');
      set({ messages: response.data, loading: false });
    } catch {
      set({ error: "Mesajlar yüklenirken bir hata oluştu.", loading: false });
    }
  }
}));

export default useContactStore;