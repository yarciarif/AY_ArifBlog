import { useEffect } from "react";
import useExperienceStore from "../store/useExperienceStore";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const ExperiencePage = () => {
  const { experiences, loading, fetchExperiences } = useExperienceStore();

  useEffect(() => {
    fetchExperiences();
  }, [fetchExperiences]);

  // Sayfa ve liste animasyon ayarları
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25, // Her deneyim kartı arası 0.25sn bekleme
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 }, // Soldan sağa hafif süzülme
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  if (loading) {
    return (
      <div className="py-20 text-center animate-pulse text-(--text) opacity-50 font-mono">
        Kariyer geçmişi yükleniyor...
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-3xl mx-auto py-12 px-6"
    >
      {/* Başlık Bölümü */}
      <motion.header variants={itemVariants} className="mb-16">
        <h1 className="text-4xl md:text-5xl font-black text-(--text-h) mb-4 tracking-tight">
          Kariyer
        </h1>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 80 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="h-1.5 bg-(--accent) rounded-full shadow-[0_0_15px_rgba(var(--accent-rgb),0.4)] mb-6"
        ></motion.div>
        <p className="text-lg text-(--text) opacity-70 leading-relaxed">
          Profesyonel yolculuğum, yer aldığım projeler ve deneyim kazandığım
          kurumlar.
        </p>
      </motion.header>

      {/* Timeline Akışı */}
      <div className="relative border-l-2 border-(--border)/50 ml-4 md:ml-6">
        {experiences.map((exp, index) => (
          <motion.div
            key={exp.id || index}
            variants={itemVariants}
            className="mb-16 ml-10 relative group"
          >
            {/* Timeline Noktası */}
            <div className="absolute -left-11.25 top-1.5 w-6 h-6 rounded-full bg-(--bg) border-2 border-(--border) group-hover:border-(--accent) transition-all duration-500 z-10">
              <div className="absolute inset-1 rounded-full bg-(--border) group-hover:bg-(--accent) group-hover:shadow-[0_0_10px_rgba(var(--accent-rgb),0.6)] transition-all duration-500"></div>
            </div>

            {/* İçerik Kartı */}
            <div className="relative">
              {/* Tarih Aralığı */}
              <div className="inline-block px-3 py-1 mb-3 text-xs font-bold font-mono tracking-widest uppercase rounded-lg bg-(--accent)/10 text-(--accent) border border-(--accent)/20">
                {exp.duration}
              </div>

              <motion.div
                whileHover={{ y: -5, x: 5 }} // Üzerine gelince hafif çapraz yükselme
                className="bg-(--code-bg)/20 border border-(--border) p-8 rounded-4xl backdrop-blur-sm hover:border-(--accent)/30 hover:bg-(--code-bg)/40 transition-all duration-500 shadow-sm"
              >
                <h3 className="text-2xl font-bold text-(--text-h) mb-1 group-hover:text-(--accent) transition-colors">
                  {exp.title}
                </h3>

                <div className="text-lg font-medium text-(--text) mb-6 flex items-center gap-2 opacity-80">
                  <span className="w-1.5 h-1.5 bg-(--text) rounded-full opacity-30"></span>
                  {exp.company}
                </div>

                {/* Açıklama Metni */}
                <p className="text-(--text) leading-relaxed opacity-70 text-sm whitespace-pre-line font-normal italic">
                  {exp.description}
                </p>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Alt Bilgi - Footer */}
      {experiences.length === 0 && !loading && (
        <motion.div
          variants={itemVariants}
          className="text-center py-20 border-2 border-dashed border-(--border) rounded-4xl opacity-50"
        >
          Henüz deneyim eklenmemiş.
        </motion.div>
      )}
    </motion.div>
  );
};

export default ExperiencePage;
