import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import githubImage from "../assets/hero.png";

const HomePage = () => {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const item = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="show"
      className="relative w-full flex-1 max-h-[calc(100dvh-80px)] flex flex-col lg:flex-row items-center lg:items-start overflow-hidden px-[5%] pt-[2vh] lg:pt-[4vh] select-none gap-[5vw]"
    >
      {/* 🖼️ SOL: Görsel Bölümü */}
      <motion.div
        variants={item}
        className="w-full lg:w-[45%] flex justify-center lg:justify-start"
      >
        <div className="relative group w-full aspect-[4/5] max-w-[300px] lg:max-w-none lg:w-[42vh]">
          {/* Arka plan süslemesi - CSS'deki Mavi Tonu */}
          <div className="absolute -top-[5vh] -left-[3vw] w-[20vh] h-[20vh] bg-[#2563eb] opacity-[0.05] rounded-full blur-[80px]"></div>

          <div className="relative z-10 w-full h-full rounded-[2.5rem] border border-(--border)/50 bg-(--bg-soft) overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700">
            <img
              src={githubImage}
              alt="M. Arif Sarıkaya"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-6 left-6 right-6 p-4 bg-black/30 backdrop-blur-xl rounded-2xl border border-white/10 text-white/90 text-[10px] font-mono tracking-widest uppercase hidden lg:block">
              Loc: Denizli, TR • Stack: .NET/React/PG
            </div>
          </div>
        </div>
      </motion.div>

      {/* ✍️ SAĞ: İçerik Bölümü */}
      <div className="w-full lg:w-[55%] flex flex-col items-center lg:items-start text-center lg:text-left space-y-[2.5vh] lg:mt-[2vh]">
        <motion.div variants={item}>
          {/* Badge: CSS'deki Mavi Accent */}
          <span className="px-[1.2em] py-[0.4em] rounded-full border border-[#2563eb]/20 bg-[#2563eb]/5 text-[#2563eb] text-[0.65rem] md:text-[0.75rem] font-bold tracking-[0.15em] uppercase">
            Senior Software Engineer & System Analyst
          </span>
        </motion.div>

        <motion.div variants={item}>
          <h1 className="text-[10vw] md:text-[6.5vw] lg:text-[5.5rem] font-black text-(--text-h) leading-[0.85] tracking-tighter">
            Arif <br />
            <span className="italic font-extralight opacity-30 text-[9vw] md:text-[5.5vw] lg:text-[4.5rem]">
              Yarcı
            </span>
          </h1>
        </motion.div>

        <motion.p
          variants={item}
          className="text-[3.5vw] md:text-[1.1rem] text-(--text) opacity-70 max-w-[90%] md:max-w-[500px] mx-auto lg:mx-0 leading-relaxed"
        >
          Karmaşık retail ERP verilerini ölçeklenebilir modern mimarilere
          dönüştürüyorum. Clean Architecture ile sürdürülebilir çözümler üreten
          bir{" "}
          <span className="text-(--text-h) font-bold">Yazılım Mühendisi.</span>
        </motion.p>

        <motion.div
          variants={item}
          className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-[2vh] sm:gap-[2.5vw] pt-[2vh] w-full"
        >
          {/* Ana Buton: CSS'deki Mavi */}
          <Link
            to="/projects"
            className="w-full sm:w-auto px-[3em] py-[1.1em] bg-[#2563eb] text-white rounded-xl font-bold text-[0.8rem] transition-all hover:scale-105 active:scale-95 shadow-lg shadow-[#2563eb]/15 group"
          >
            Projelerimi Keşfet{" "}
            <span className="inline-block group-hover:translate-x-1 transition-transform ml-1">
              →
            </span>
          </Link>

          {/* İkinci Buton: Sade ve Soft */}
          <Link
            to="/contact"
            className="w-full sm:w-auto px-[3em] py-[1.1em] bg-white text-(--text) border border-(--border) rounded-xl font-bold text-[0.8rem] transition-all hover:bg-[#2563eb]/5 hover:text-[#2563eb] shadow-sm"
          >
            İletişime Geç
          </Link>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default HomePage;
