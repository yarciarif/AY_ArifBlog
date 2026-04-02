import { create } from 'zustand';
import axiosInstance from '../api/axiosInstance';

const useProjectStore = create((set) => ({
  projects: [],
  loading: false,
  error: null,

  fetchProjects: async () => {
    set({ loading: true, error: null });
    try {
      // Backend'deki [Route("api/[controller]")] tanımına göre '/Projects'
      const response = await axiosInstance.get('/Projects');
      set({ projects: response.data, loading: false });
    } catch (err) {
      set({ error: "Projeler yüklenirken bir hata oluştu.", loading: false });
      console.error(err);
    }
  },
}));

export default useProjectStore;