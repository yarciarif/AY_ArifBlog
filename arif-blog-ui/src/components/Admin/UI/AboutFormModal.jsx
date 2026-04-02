import React, { useState } from "react";
import { FiX, FiSave, FiType, FiLink, FiCheckCircle } from "react-icons/fi";
import useAboutStore from "../../../store/useAboutStore";
import { toast } from "react-toastify";

export const AboutFormModal = ({ isOpen, onClose, initialData }) => {
  const { updateAbout } = useAboutStore();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // PROFESYONEL YAKLAŞIM: State'i doğrudan initialData ile başlatıyoruz.
  // Bileşen 'key' prop'u sayesinde her açıldığında bu başlangıç değerlerini tekrar alacak.
  const [formData, setFormData] = useState({
    title: initialData?.title || "",
    description: initialData?.description || "",
    imageUrl: initialData?.imageUrl || "",
    cvUrl: initialData?.cvUrl || "",
    skills: initialData?.skills || [],
  });

  const handleSubmit = async (e) => {
    if (e) e.preventDefault(); // SAYFANIN YENİLENMESİNİ ENGELLER
    setIsSubmitting(true);

    const result = await updateAbout(formData);

    if (result.success) {
      toast.success("Profil başarıyla güncellendi!");
      onClose();
    } else {
      toast.error("Güncelleme sırasında bir hata oluştu.");
    }
    setIsSubmitting(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center z-[110] p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden animate-in zoom-in duration-200">
        {/* Header */}
        <div className="flex justify-between items-center px-8 py-6 border-b border-gray-100 bg-gray-50/50">
          <div>
            <h3 className="text-xl font-bold text-gray-900">Profili Düzenle</h3>
            <p className="text-sm text-gray-500">
              Biyografini ve ana bilgilerini güncelle
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white rounded-xl transition-colors text-gray-400 hover:text-gray-600 shadow-sm"
          >
            <FiX size={20} />
          </button>
        </div>

        {/* Form Body */}
        <form
          onSubmit={handleSubmit}
          className="p-8 space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar"
        >
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <FiType className="text-indigo-500" /> Profesyonel Başlık
            </label>
            <input
              type="text"
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all bg-gray-50/30"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <FiType className="text-indigo-500" /> Biyografi
            </label>
            <textarea
              required
              rows={5}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all bg-gray-50/30 resize-none"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <FiLink className="text-indigo-500" /> Profil Resim URL
              </label>
              <input
                type="text"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all bg-gray-50/30 text-sm"
                value={formData.imageUrl}
                onChange={(e) =>
                  setFormData({ ...formData, imageUrl: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <FiLink className="text-indigo-500" /> CV (PDF) URL
              </label>
              <input
                type="text"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all bg-gray-50/30 text-sm"
                value={formData.cvUrl}
                onChange={(e) =>
                  setFormData({ ...formData, cvUrl: e.target.value })
                }
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <FiCheckCircle className="text-indigo-500" /> Yetenekler (Virgülle
              Ayırın)
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all bg-gray-100/50 font-mono text-sm"
              value={formData.skills?.join(", ")}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  skills: e.target.value.split(",").map((s) => s.trim()),
                })
              }
            />
          </div>
        </form>

        {/* Footer */}
        <div className="px-8 py-6 bg-gray-50 border-t border-gray-100 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-3 border border-gray-200 rounded-xl font-bold text-gray-600 hover:bg-white transition-all shadow-sm"
          >
            Vazgeç
          </button>
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex justify-center items-center gap-2"
          >
            {isSubmitting ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            ) : (
              <>
                <FiSave /> Kaydet
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
