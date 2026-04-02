import React, { useState } from "react";
import { FiX, FiSave } from "react-icons/fi";
import useExperienceStore from "/src/store/useExperienceStore";
import { toast } from "react-hot-toast";

export const ExperienceFormModal = ({ isOpen, onClose, initialData }) => {
  const { addExperience, updateExperience, loading } = useExperienceStore();

  // State'i direkt initialData ile başlatıyoruz (useEffect'e gerek kalmadı)
  const [formData, setFormData] = useState({
    id: initialData?.id || null,
    title: initialData?.title || "",
    companyName: initialData?.company || "",
    description: initialData?.description || "",
    startDate: initialData?.startDate
      ? initialData.startDate.split("T")[0]
      : "",
    endDate: initialData?.endDate ? initialData.endDate.split("T")[0] : "",
  });

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Süre hesaplama fonksiyonu
    const calculateDuration = (start, end) => {
      if (!start) return "";
      const startDate = new Date(start);
      const endDate = end ? new Date(end) : new Date();
      let years = endDate.getFullYear() - startDate.getFullYear();
      let months = endDate.getMonth() - startDate.getMonth();
      if (months < 0) {
        years--;
        months += 12;
      }
      const yearPart = years > 0 ? `${years} Yıl ` : "";
      const monthPart = months > 0 ? `${months} Ay` : "";
      return (yearPart + monthPart).trim() || "1 Aydan Az";
    };

    const payload = {
      ...formData,
      company: formData.companyName, // DTO 'Company' bekliyor
      duration: calculateDuration(formData.startDate, formData.endDate), // Hesaplanan süre
      startDate: formData.startDate,
      endDate: formData.endDate || null,
    };

    let result = initialData
      ? await updateExperience(payload)
      : await addExperience(payload);

    if (result.success) {
      toast.success("Başarılı!");
      onClose();
    } else {
      toast.error(result.message || "Hata oluştu");
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center z-[110] p-4">
      <div className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden animate-in zoom-in duration-200">
        {/* Header */}
        <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <h3 className="text-xl font-bold text-gray-900">
            {initialData ? "Deneyimi Düzenle" : "Yeni Deneyim Ekle"}
          </h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white rounded-full transition-colors"
          >
            <FiX size={20} className="text-gray-400" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Pozisyon / Başlık
              </label>
              <input
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                placeholder="Örn: Senior .NET Developer"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Şirket Adı
              </label>
              <input
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                value={formData.companyName}
                onChange={(e) =>
                  setFormData({ ...formData, companyName: e.target.value })
                }
                placeholder="Örn: Pekdemir Çiftliği"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Başlangıç Tarihi
              </label>
              <input
                type="date"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                value={formData.startDate}
                onChange={(e) =>
                  setFormData({ ...formData, startDate: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Bitiş Tarihi (Boş = Günümüz)
              </label>
              <input
                type="date"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                value={formData.endDate}
                onChange={(e) =>
                  setFormData({ ...formData, endDate: e.target.value })
                }
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Açıklama
            </label>
            <textarea
              rows="4"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Neler yaptın? (SQL optimizasyonları, React geçişleri vb.)"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 border border-gray-200 rounded-xl font-bold text-gray-600 hover:bg-gray-50 transition-all"
            >
              İptal
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-[2] bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center justify-center gap-2"
            >
              {loading ? (
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              ) : (
                <>
                  <FiSave /> Kaydet
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
