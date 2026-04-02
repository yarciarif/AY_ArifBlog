import { useState } from "react";
import useContactStore from "../store/useContactStore";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const ContactPage = () => {
  const { sendMessage, loading, success, error } = useContactStore();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await sendMessage(formData);
    if (!error) {
      setFormData({ name: "", email: "", subject: "", message: "" });
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Yavaş ve sıralı giriş için animasyon tanımları
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3, // Elemanlar arası bekleme süresi
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-6xl mx-auto py-12 px-6"
    >
      <motion.header variants={itemVariants} className="mb-12">
        <h1 className="text-4xl md:text-5xl font-black text-(--text-h) mb-4">
          İletişim
        </h1>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 80 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="h-1.5 bg-(--accent) rounded-full shadow-[0_0_15px_rgba(var(--accent-rgb),0.4)]"
        ></motion.div>
      </motion.header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        {/* SOL TARAF: Sosyal Medya ve Bilgiler */}
        <motion.div variants={itemVariants} className="space-y-10">
          <div>
            <h2 className="text-3xl font-bold text-(--text-h) mb-6">
              Bağlantıda <span className="text-(--accent)">Kalalım</span>
            </h2>
            <p className="text-(--text) opacity-70 leading-relaxed max-w-sm">
              Yeni bir proje fikriniz mi var? Ya da sadece merhaba demek mi
              istiyorsunuz? Sosyal medya hesaplarımdan bana ulaşabilirsiniz.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {/* GitHub */}
            <motion.a
              whileHover={{ x: 10 }}
              href="https://github.com/yarciarif"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-2xl bg-(--code-bg)/10 border border-(--border)/50 hover:border-(--accent)/40 hover:bg-(--accent)/5 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-(--bg) border border-(--border) flex items-center justify-center text-(--text) group-hover:text-(--accent) transition-colors shadow-sm">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-(--accent) uppercase tracking-widest opacity-80">
                  GitHub
                </span>
                <span className="text-(--text-h) font-mono font-medium">
                  github.com/yarciarif
                </span>
              </div>
            </motion.a>

            {/* LinkedIn */}
            <motion.a
              whileHover={{ x: 10 }}
              href="https://linkedin.com/in/arif-yarci-b3622310a"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-2xl bg-(--code-bg)/10 border border-(--border)/50 hover:border-(--accent)/40 hover:bg-(--accent)/5 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-(--bg) border border-(--border) flex items-center justify-center text-(--text) group-hover:text-(--accent) transition-colors shadow-sm">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-(--accent) uppercase tracking-widest opacity-80">
                  LinkedIn
                </span>
                <span className="text-(--text-h) font-mono font-medium">
                  linkedin.com/in/arif
                </span>
              </div>
            </motion.a>

            {/* E-Posta */}
            <motion.a
              whileHover={{ x: 10 }}
              href="mailto:arif@example.com"
              className="flex items-center gap-4 p-4 rounded-2xl bg-(--code-bg)/10 border border-(--border)/50 hover:border-(--accent)/40 hover:bg-(--accent)/5 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-(--bg) border border-(--border) flex items-center justify-center text-(--text) group-hover:text-(--accent) transition-colors shadow-sm">
                <svg
                  className="w-6 h-6 fill-none stroke-current"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-(--accent) uppercase tracking-widest opacity-80">
                  E-Posta
                </span>
                <span className="text-(--text-h) font-mono font-medium">
                  arif@example.com
                </span>
              </div>
            </motion.a>
          </div>
        </motion.div>

        {/* SAĞ TARAF: Mesaj Formu */}
        <motion.form
          variants={itemVariants}
          onSubmit={handleSubmit}
          className="space-y-4 bg-(--code-bg)/20 p-8 rounded-[2.5rem] border border-(--border) backdrop-blur-sm shadow-xl"
        >
          <input
            required
            type="text"
            name="name"
            placeholder="Adınız"
            value={formData.name}
            onChange={handleChange}
            className="w-full bg-(--bg) border border-(--border) rounded-xl px-4 py-3 text-(--text) outline-none focus:border-(--accent) transition-all"
          />
          <input
            required
            type="email"
            name="email"
            placeholder="E-posta Adresiniz"
            value={formData.email}
            onChange={handleChange}
            className="w-full bg-(--bg) border border-(--border) rounded-xl px-4 py-3 text-(--text) outline-none focus:border-(--accent) transition-all"
          />
          <input
            required
            type="text"
            name="subject"
            placeholder="Konu"
            value={formData.subject}
            onChange={handleChange}
            className="w-full bg-(--bg) border border-(--border) rounded-xl px-4 py-3 text-(--text) outline-none focus:border-(--accent) transition-all"
          />
          <textarea
            required
            name="message"
            rows="5"
            placeholder="Mesajınız..."
            value={formData.message}
            onChange={handleChange}
            className="w-full bg-(--bg) border border-(--border) rounded-xl px-4 py-3 text-(--text) outline-none focus:border-(--accent) transition-all resize-none"
          ></textarea>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full bg-(--accent) text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-(--accent)/20 transition-all disabled:opacity-50 cursor-pointer"
          >
            {loading ? "Gönderiliyor..." : "Mesajı Gönder"}
          </motion.button>

          {success && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-green-500 text-sm font-mono text-center mt-4"
            >
              ✓ Mesajınız başarıyla gönderildi!
            </motion.div>
          )}
          {error && (
            <div className="text-red-500 text-sm font-mono text-center mt-4">
              {error}
            </div>
          )}
        </motion.form>
      </div>
    </motion.div>
  );
};

export default ContactPage;
