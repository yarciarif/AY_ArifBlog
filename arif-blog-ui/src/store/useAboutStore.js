import { create } from 'zustand';
import aboutService from '../services/aboutService';

const useAboutStore = create((set) => ({
  aboutData: null,
  loading: false,
  error: null,

  fetchAbout: async () => {
    set({ loading: true, error: null });
    try {
      const data = await aboutService.getAbout();
      set({ aboutData: data, loading: false });
    } catch{
      set({ error: "Hakkımda bilgileri yüklenirken bir hata oluştu.", loading: false });
    }
  },

  updateAbout: async (formData) => {
  set({ loading: true, error: null });
  try {
    // 1. Backend'e isteği gönder
    await aboutService.updateAbout(formData);

    // 2. State'i hemen güncelle (Kullanıcı anında değişikliği görsün)
    set({ aboutData: formData, loading: false });

    // 3. (Opsiyonel ama Profesyonel) Veriyi backend'den tazelemek için 
    // fetchAbout'u içeriden çağır.
    const freshData = await aboutService.getAbout();
    set({ aboutData: freshData });

    return { success: true };
  } catch {
    set({ error: "Güncelleme başarısız.", loading: false });
    return { success: false };
  }
}
}));

export default useAboutStore;