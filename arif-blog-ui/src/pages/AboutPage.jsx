import { useEffect } from "react";
import useAboutStore from "../store/useAboutStore";
// Importun kesin olduğundan emin olalım
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const AboutPage = () => {
  const { aboutData, loading, error, fetchAbout } = useAboutStore();

  useEffect(() => {
    fetchAbout();
  }, [fetchAbout]);

  // Daha yavaş ve akıcı varyantlar (duration artırıldı)
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8, // 0.6'dan 0.8'e çıkarıldı (daha yavaş)
        ease: "easeOut",
        staggerChildren: 0.2, // Elemanlar arası bekleme süresi artırıldı
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7 }, // Her bir parçanın geliş süresi
    },
  };

  if (loading) {
    return (
      <div className="py-20 text-center animate-pulse text-(--text) opacity-50 font-mono">
        Veriler yükleniyor...
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-20 text-center text-red-500 font-mono">{error}</div>
    );
  }

  if (!aboutData) return null;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-3xl mx-auto py-12 px-6"
    >
      {/* Başlık Bölümü */}
      <motion.header variants={itemVariants} className="mb-12">
        <h1 className="text-4xl md:text-5xl font-black text-(--text-h) mb-4 tracking-tight">
          {aboutData.title}
        </h1>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 80 }}
          transition={{ duration: 1.2, delay: 0.5 }} // Çizginin dolma hızı yavaşlatıldı
          className="h-1.5 bg-(--accent) rounded-full shadow-[0_0_15px_rgba(var(--accent-rgb),0.4)]"
        ></motion.div>
      </motion.header>

      <div className="space-y-10">
        {/* Ana Açıklama Metni */}
        <motion.section
          variants={itemVariants}
          className="bg-(--code-bg)/30 border border-(--border) p-8 rounded-3xl backdrop-blur-sm"
        >
          <p className="text-lg text-(--text) leading-relaxed opacity-90 whitespace-pre-line">
            {aboutData.description}
          </p>
        </motion.section>

        {/* Yetenekler Bölümü */}
        {aboutData.skills && aboutData.skills.length > 0 && (
          <motion.section variants={itemVariants}>
            <h2 className="text-xl font-bold text-(--text-h) mb-6 flex items-center gap-3">
              <span className="w-2.5 h-2.5 bg-(--accent) rounded-full animate-pulse"></span>
              Teknik Uzmanlıklar
            </h2>
            <div className="flex flex-wrap gap-3">
              {aboutData.skills.map((skill, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants} // Yetenekler de sırayla gelecek
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="px-4 py-2 bg-(--bg) border border-(--border) rounded-xl text-sm font-mono text-(--text) hover:border-(--accent)/50 hover:text-(--accent) transition-all duration-300"
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}
      </div>
    </motion.div>
  );
};

export default AboutPage;
