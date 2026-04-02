import { useState, useEffect } from "react";
import api from "../../api/axiosInstance";

const ContactManager = () => {
  const [contact, setContact] = useState({
    email: "",
    phone: "",
    address: "",
    linkedin: "",
    github: "",
  });

  useEffect(() => {
    // Mevcut bilgileri getir
    const fetchContact = async () => {
      try {
        const res = await api.get("/contact");
        if (res.data) setContact(res.data);
      } catch {
        console.error("Bilgiler getirilemedi");
      }
    };
    fetchContact();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await api.post("/contact", contact); // Backend'deki yapına göre güncelleme
      alert("İletişim bilgileri güncellendi!");
    } catch {
      alert("Hata oluştu!");
    }
  };

  return (
    <div className="bg-white p-8 rounded shadow-md">
      <h2 className="text-2xl font-bold mb-6">İletişim Bilgilerimi Düzenle</h2>
      <form onSubmit={handleUpdate} className="space-y-4">
        <div>
          <label className="block text-gray-700">E-posta</label>
          <input
            type="email"
            value={contact.email}
            className="w-full p-2 border rounded"
            onChange={(e) => setContact({ ...contact, email: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-gray-700">LinkedIn URL</label>
          <input
            type="text"
            value={contact.linkedin}
            className="w-full p-2 border rounded"
            onChange={(e) =>
              setContact({ ...contact, linkedin: e.target.value })
            }
          />
        </div>
        {/* Diğer alanları buraya ekleyebilirsin */}
        <button className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
          Değişiklikleri Kaydet
        </button>
      </form>
    </div>
  );
};

export default ContactManager;
