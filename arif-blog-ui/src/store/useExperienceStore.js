import { create } from 'zustand';
import axiosInstance from '../api/axiosInstance';

const useExperienceStore = create((set, get) => ({
  experiences: [],
  loading: false,
  error: null,

  fetchExperiences: async () => {
    set({ loading: true });
    try {
      const response = await axiosInstance.get('/Experiences');
      set({ experiences: response.data, loading: false });
    } catch {
      set({ error: "Veriler çekilemedi", loading: false });
    }
  },

  addExperience: async (data) => {
    set({ loading: true });
    try {
      await axiosInstance.post('/Experiences', data);
      await get().fetchExperiences(); // Listeyi yenile
      return { success: true };
    } catch (err) {
      set({ loading: false });
      return { success: false, message: err.response?.data?.message || "Hata oluştu" };
    }
  },

  updateExperience: async (data) => {
    set({ loading: true });
    try {
      await axiosInstance.put('/Experiences', data);
      await get().fetchExperiences();
      return { success: true };
    } catch {
      set({ loading: false });
      return { success: false };
    }
  },

  deleteExperience: async (id) => {
    set({ loading: true });
    try {
      await axiosInstance.delete(`/Experiences/${id}`);
      set((state) => ({
        experiences: state.experiences.filter((exp) => exp.id !== id),
        loading: false
      }));
      return { success: true };
    } catch {
      set({ loading: false });
      return { success: false };
    }
  }
}));

export default useExperienceStore;