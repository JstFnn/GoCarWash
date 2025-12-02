import React from "react";
import { motion } from "framer-motion";
import MainLayout from "../layouts/MainLayout";
import aboutImg from "../assets/home-bg.png";
import missionImg from "../assets/home-bg.png";
import whyImg from "../assets/home-bg.png";
import aboutImage from "../assets/about.jpg";
import { Link } from "react-router-dom";
import { CheckCircle, Sparkles, Clock, Shield, Star } from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.7 },
};

const About = () => {
  return (
    <MainLayout>
      {/* HERO */}
      <section className="relative bg-white">
        <img src={aboutImage} alt="About GoCarWash" className="w-full h-[calc(100vh-80px)] object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-800/90 via-blue-900/40 to-transparent flex items-center">
          <div className="w-full px-6 md:px-16 flex justify-start">
            <div className="max-w-2xl space-y-6">
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9 }}
                className="text-4xl md:text-6xl font-bold text-white leading-tight">
                Tentang GoCarWash
              </motion.h1>

              <motion.p {...fadeUp} className="text-white/90 text-lg md:text-xl leading-relaxed">
                Solusi perawatan kendaraan dengan pendekatan modern, cepat, dan nyaman, menghadirkan layanan terbaik
                tanpa antre, tanpa ribet.
              </motion.p>

              <motion.div {...fadeUp}>
                <Link
                  to="/services"
                  className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold px-7 py-3 rounded-full shadow-lg transition">
                  Lihat Layanan Kami ➜
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: TENTANG */}
      <section className="px-6 py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <motion.div {...fadeUp}>
            <h2 className="text-4xl font-bold text-gray-900">GoCarWash</h2>
            <p className="text-gray-700 text-lg leading-relaxed mt-6">
              GoCarWash menghadirkan pengalaman baru dalam merawat kendaraan melalui sistem pemesanan online yang cepat,
              transparan, dan mudah digunakan.
            </p>

            {/* Highlight List dengan icon warna berbeda */}
            <div className="mt-8 space-y-4">
              {[
                { text: "Booking mudah dan praktis", color: "text-cyan-600" },
                { text: "Waktu layanan fleksibel", color: "text-emerald-500" },
                { text: "Harga transparan", color: "text-amber-500" },
                { text: "Teknisi berpengalaman", color: "text-violet-600" },
              ].map((item, i) => (
                <motion.div key={i} {...fadeUp} className="flex items-center gap-3">
                  <CheckCircle className={item.color} />
                  <span className="text-gray-700 text-lg">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.img
            {...fadeUp}
            src={aboutImg}
            alt="GoCarWash"
            className="rounded-3xl w-full object-cover shadow-xl"
          />
        </div>
      </section>

      {/* SECTION MISI */}
      <section className="px-6 py-24 bg-blue-50">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <motion.img {...fadeUp} src={missionImg} alt="Misi" className="rounded-3xl w-full object-cover shadow-lg" />

          <motion.div {...fadeUp}>
            <h2 className="text-4xl font-bold text-gray-900">Misi Kami</h2>
            <p className="text-gray-700 text-lg leading-relaxed mt-6">
              Memberikan pengalaman terbaik dengan pelayanan profesional, ramah, dan efisien.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-10">
              <div className="p-6 bg-white rounded-2xl shadow-md text-center">
                <Clock className="mx-auto mb-3 text-sky-500" size={32} />
                <h3 className="font-semibold text-gray-900">Cepat</h3>
              </div>

              <div className="p-6 bg-white rounded-2xl shadow-md text-center">
                <Shield className="mx-auto mb-3 text-emerald-600" size={32} />
                <h3 className="font-semibold text-gray-900">Aman</h3>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION MENGAPA */}
      <section className="px-6 py-24 max-w-7xl mx-auto">
        <motion.h2 {...fadeUp} className="text-4xl font-bold text-center text-gray-900">
          Mengapa Memilih GoCarWash?
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10 mt-14">
          {[
            { icon: Clock, title: "Hemat Waktu", text: "Booking cepat tanpa antre.", color: "text-sky-500" },
            { icon: Star, title: "Kualitas Terbaik", text: "Dikerjakan profesional.", color: "text-amber-500" },
            { icon: Sparkles, title: "Hasil Maksimal", text: "Teknik modern & bersih.", color: "text-violet-500" },
          ].map((item, i) => (
            <motion.div key={i} {...fadeUp} className="p-8 bg-white rounded-3xl shadow-xl hover:shadow-2xl transition">
              <item.icon className={`${item.color} mb-4`} size={38} />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* KONTAK */}
      <section className="px-6 py-24 bg-gray-100 text-center">
        <motion.h2 {...fadeUp} className="text-3xl md:text-4xl font-bold text-gray-900">
          Kontak Kami
        </motion.h2>

        <motion.p {...fadeUp} className="text-gray-700 text-lg leading-relaxed mt-6">
          Jl. Pramuka 155-158, Kongsen, Purwokerto Selatan
          <br /> Email: Gocarwash.pwt@gmail.com
        </motion.p>

        <motion.a
          {...fadeUp}
          href="https://wa.me/6281234567890"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-8 bg-green-500 hover:bg-green-600 text-white text-lg font-medium px-10 py-4 rounded-full transition shadow">
          Hubungi via WhatsApp
        </motion.a>
      </section>
    </MainLayout>
  );
};

export default About;
