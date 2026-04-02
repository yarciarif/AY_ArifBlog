import React, { useEffect, useState } from "react";
import useAboutStore from "../../store/useAboutStore";
import { AdminPageHeader } from "../../components/Admin/UI/AdminPageHeader";
import {
  FiUser,
  FiCode,
  FiFileText,
  FiAward,
  FiExternalLink,
} from "react-icons/fi";
import { AboutFormModal } from "../../components/Admin/UI/AboutFormModal";

// --- Alt Bileşenler (Daha küçük parçalar) ---

const ProfileCard = ({ data }) => (
  <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 flex flex-col items-center transition-all hover:shadow-md">
    <div className="relative mb-4">
      <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-indigo-500 to-purple-500 shadow-md">
        <div className="w-full h-full bg-white rounded-full p-1 overflow-hidden">
          <div className="w-full h-full rounded-full overflow-hidden bg-gray-50 flex items-center justify-center">
            {data.imageUrl ? (
              <img
                src={data.imageUrl}
                alt="Profil"
                className="w-full h-full object-cover"
              />
            ) : (
              <FiUser size={40} className="text-indigo-100" />
            )}
          </div>
        </div>
      </div>
      <div className="absolute bottom-1 right-1 bg-white p-2 rounded-xl shadow border border-gray-50 text-indigo-600">
        <FiAward size={16} />
      </div>
    </div>
    <h3 className="text-xl font-bold text-gray-900 tracking-tight text-center">
      {data.title}
    </h3>
    <p className="text-indigo-600 font-semibold text-[11px] tracking-widest uppercase mt-1">
      Bilgisayar Mühendisi
    </p>

    <div className="w-full grid grid-cols-2 gap-3 mt-6 pt-6 border-t border-gray-50">
      <div className="text-center">
        <p className="text-[9px] font-bold text-gray-400 uppercase mb-0.5">
          Durum
        </p>
        <p className="text-xs font-bold text-emerald-600 flex items-center justify-center gap-1">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>{" "}
          Yayında
        </p>
      </div>
      <div className="text-center border-l border-gray-50">
        <p className="text-[9px] font-bold text-gray-400 uppercase mb-0.5">
          Yetenekler
        </p>
        <p className="text-xs font-bold text-gray-800">
          {data.skills?.length || 0} Adet
        </p>
      </div>
    </div>
  </div>
);

const SkillsCard = ({ skills }) => (
  <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100">
    <h4 className="font-bold text-gray-900 flex items-center gap-2 mb-4 text-sm">
      <span className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
        <FiCode size={16} />
      </span>
      Yetenekler
    </h4>
    <div className="flex flex-wrap gap-1.5">
      {skills?.map((skill, index) => (
        <span
          key={index}
          className="px-3 py-1.5 bg-gray-50 text-gray-600 rounded-lg text-[11px] font-bold border border-gray-100 hover:bg-indigo-600 hover:text-white transition-colors cursor-default"
        >
          {skill}
        </span>
      ))}
    </div>
  </div>
);

const BiographyCard = ({ description, cvUrl }) => (
  <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 h-full flex flex-col">
    <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-50">
      <h4 className="font-bold text-gray-900 text-xl flex items-center gap-3">
        <span className="p-2.5 bg-purple-50 text-purple-600 rounded-xl">
          <FiFileText size={20} />
        </span>
        Biyografi
      </h4>
      {cvUrl && (
        <a
          href={cvUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-xl font-bold text-[11px] hover:bg-indigo-600 transition-all shadow-sm"
        >
          CV'Yİ GÖRÜNTÜLE <FiExternalLink size={12} />
        </a>
      )}
    </div>
    <p className="text-gray-600 text-md leading-relaxed whitespace-pre-wrap font-medium flex-1">
      {description}
    </p>
  </div>
);

// --- Ana Sayfa Bileşeni ---

const AboutManager = () => {
  const { aboutData, fetchAbout, loading } = useAboutStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchAbout();
  }, [fetchAbout]);

  if (loading && !aboutData)
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-indigo-600"></div>
      </div>
    );

  return (
    <div className="p-4 md:p-8 bg-gray-50/30 min-h-screen">
      <AdminPageHeader
        title="Hakkımda Yönetimi"
        subtitle="Profil bilgilerini ve yetenek havuzunu buradan düzenle."
        buttonText="Profili Düzenle"
        onAdd={() => setIsModalOpen(true)}
      />

      {aboutData ? (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mt-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="xl:col-span-4 space-y-6">
            <ProfileCard data={aboutData} />
            <SkillsCard skills={aboutData.skills} />
          </div>
          <div className="xl:col-span-8">
            <BiographyCard
              description={aboutData.description}
              cvUrl={aboutData.cvUrl}
            />
          </div>
        </div>
      ) : (
        <div className="mt-10 bg-white border border-dashed border-gray-300 p-12 rounded-[2rem] text-center">
          <FiUser size={40} className="mx-auto text-gray-300 mb-4" />
          <h4 className="font-bold text-gray-900 text-lg mb-6">
            Profil Henüz Oluşturulmadı
          </h4>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold text-sm shadow-lg hover:bg-indigo-700 transition-all"
          >
            Hemen Başla
          </button>
        </div>
      )}

      <AboutFormModal
        key={aboutData?.id || "new"}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialData={aboutData}
      />
    </div>
  );
};

export default AboutManager;
