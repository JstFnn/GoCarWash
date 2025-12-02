import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import heroImage from "../assets/homee.jpg";
import MainLayout from "../layouts/MainLayout";

const Home = () => {
  return (
    <MainLayout>
      {/* HERO SECTION */}
      <section className="relative bg-white">
        <img src={heroImage} alt="Car Wash" className="w-full h-[calc(100vh-80px)] object-cover brightness-100" />

        {/* Overlay: kiri biru gelap → kanan transparan */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-700/90 via-blue-900/30 to-transparent flex items-center">
          <div className="w-full px-6 md:px-16 flex justify-start">
            <div className="max-w-xl space-y-6">
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9 }}
                className="text-4xl md:text-6xl font-extrabold text-white leading-tight drop-shadow-xl">
                Cuci Kendaraan Lebih Modern,
                <br />
                Cepat, dan Terpercaya
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.2 }}
                className="text-white/90 text-lg md:text-xl leading-relaxed">
                Nikmati kemudahan reservasi online, layanan premium, dan hasil cuci terbaik kapan saja Anda butuhkan.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.4 }}>
                <Link
                  to="/services"
                  className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold px-7 py-3 rounded-full shadow-lg transition">
                  Jelajahi Layanan ➜
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION (modernized) */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-5 text-gray-900">Tentang GoCarWash</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              GoCarWash hadir memberikan pengalaman baru dalam merawat kendaraan. Dengan sistem reservasi modern,
              layanan profesional, dan kualitas terbaik—semua bisa Anda akses hanya dari genggaman.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-10 mt-14 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white shadow-lg rounded-2xl p-8 border border-gray-100 hover:shadow-xl transition">
              <h3 className="text-2xl font-semibold mb-4 text-gray-800">Misi Kami</h3>
              <p className="text-gray-600 leading-relaxed">
                Memberikan pelayanan cuci kendaraan terbaik yang mengutamakan kualitas, ketepatan waktu, dan kepuasan
                pelanggan.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white shadow-lg rounded-2xl p-8 border border-gray-100 hover:shadow-xl transition">
              <h3 className="text-2xl font-semibold mb-4 text-gray-800">Mengapa GoCarWash?</h3>
              <ul className="text-gray-600 space-y-2">
                <li>✓ Lebih Cepat dan Lebih Mudah</li>
                <li>✓ Tim Profesional & Berpengalaman</li>
                <li>✓ Harga Transparan</li>
                <li>✓ Sistem Reservasi Modern</li>
              </ul>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-center mt-12">
            <Link
              to="/about"
              className="inline-flex items-center bg-sky-500 hover:bg-sky-600 text-white px-8 py-3 rounded-full shadow-md transition font-semibold">
              Pelajari Lebih Lanjut ➜
            </Link>
          </motion.div>
        </div>
      </section>

      {/* SERVICES PREVIEW – Modern Floating Cards */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold mb-4">
            Layanan Kami
          </motion.h2>

          <p className="text-lg text-gray-600 mb-12">Kami menawarkan solusi lengkap untuk kendaraan Anda</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto">
            {[
              {
                icon: "🚗",
                title: "Cuci Reguler",
                desc: "Layanan cuci standar dengan hasil bersih maksimal.",
                price: "Rp 25.000",
                color: "from-sky-100/60 to-white border-sky-200",
                text: "text-sky-600",
              },
              {
                icon: "✨",
                title: "Premium Detailing",
                desc: "Perawatan menyeluruh untuk hasil mengkilap.",
                price: "Rp 75.000",
                color: "from-emerald-100/60 to-white border-emerald-200",
                text: "text-emerald-600",
              },
              {
                icon: "🎁",
                title: "Paket Bundling",
                desc: "Lebih hemat dengan paket kombinasi layanan.",
                price: "Rp 100.000",
                color: "from-purple-100/60 to-white border-purple-200",
                text: "text-purple-600",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`p-8 rounded-2xl shadow-lg bg-gradient-to-br ${item.color} border hover:shadow-xl transition`}>
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-2xl font-semibold mb-2 text-gray-800">{item.title}</h3>
                <p className="text-gray-600 mb-4">{item.desc}</p>
                <p className={`text-3xl font-bold ${item.text}`}>{item.price}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-14">
            <Link
              to="/services"
              className="inline-flex items-center bg-sky-500 hover:bg-sky-600 text-white px-8 py-3 rounded-full shadow-md transition font-semibold">
              Lihat Semua Layanan ➜
            </Link>
          </motion.div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Home;
