import React, { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import axios from "axios";

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");

const Services = () => {
  const navigate = useNavigate();
  const [regularServices, setRegularServices] = useState([]);
  const [bundlingServices, setBundlingServices] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/services")
      .then((res) => {
        const data = res.data;
        setRegularServices(data.filter((item) => item.is_bundling === 0));
        setBundlingServices(data.filter((item) => item.is_bundling === 1));
      })
      .catch((err) => console.error("Failed to fetch services:", err));
  }, []);

  const handleReservationClick = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      Swal.fire({
        icon: "warning",
        title: "Anda belum signin",
        text: "Silakan signin terlebih dahulu untuk melakukan reservasi.",
        confirmButtonText: "Signin sekarang",
        denyButtonText: "Batal",
        showDenyButton: true,
      }).then((result) => {
        if (result.isConfirmed) {
          navigate("/signin");
        }
      });
    } else {
      navigate("/reservation");
    }
  };

  const cardStyle =
    "bg-gradient-to-br from-sky-100/60 to-white border-sky-200 border border-white/60 rounded-3xl shadow-xl p-8 text-center transition cursor-pointer hover:shadow-2xl hover:-translate-y-1 hover:bg-white/60";

  return (
    <MainLayout>
      <section className="container mx-auto px-6 py-16">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-extrabold text-center mb-14 
                     bg-gradient-to-r from-gray-800 to-gray-600 
                     text-transparent bg-clip-text">
          Layanan Kami
        </motion.h2>

        {/* REGULAR SERVICES */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20">
          {regularServices.map((service, index) => (
            <motion.div
              key={service.service_id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={cardStyle}>
              <Link to={`/services/${slugify(service.name)}`} className="block">
                {/* <div className="w-full h-32 rounded-2xl mb-6 shadow-inner flex items-center justify-center overflow-hidden">
                  <img
                    src={`https://via.placeholder.com/300x150?text=${encodeURIComponent(service.name)}`}
                    alt={service.name}
                    className="w-full h-full object-cover"
                  />
                </div> */}
                <h3 className="text-xl font-semibold mb-3 text-gray-900">{service.name}</h3>
                {service.prices && (
                  <p className="text-2xl font-bold text-gray-800 mb-6">
                    Mulai Rp {Number(service.prices.S).toLocaleString()}
                  </p>
                )}
              </Link>

              <button
                onClick={handleReservationClick}
                className="inline-block bg-sky-500 hover:bg-sky-600 text-white 
                           font-semibold px-7 py-3 rounded-full transition 
                           shadow-md hover:shadow-xl">
                Reservasi
              </button>
            </motion.div>
          ))}
        </div>

        {/* BUNDLING SERVICES */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {bundlingServices.map((bundle, index) => (
            <motion.div
              key={bundle.service_id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={cardStyle}>
              <Link to={`/services/${slugify(bundle.name)}`} className="block">
                <div className="w-full h-32 rounded-2xl mb-6 shadow-inner flex items-center justify-center overflow-hidden">
                  <img
                    src={`https://via.placeholder.com/300x150?text=${encodeURIComponent(bundle.name)}`}
                    alt={bundle.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">{bundle.name}</h3>
                {bundle.prices && (
                  <p className="text-2xl font-bold text-gray-800 mb-6">
                    Mulai Rp {Number(bundle.prices.S).toLocaleString()}
                  </p>
                )}
              </Link>

              <button
                onClick={handleReservationClick}
                className="inline-block bg-gray-900 hover:bg-black text-white 
                           font-semibold px-7 py-3 rounded-full transition 
                           shadow-md hover:shadow-xl">
                Reservasi
              </button>
            </motion.div>
          ))}
        </div>
      </section>
    </MainLayout>
  );
};

export default Services;
