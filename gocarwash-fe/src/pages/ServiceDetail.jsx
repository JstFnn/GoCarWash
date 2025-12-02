import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Swal from "sweetalert2";
import axios from "axios";

const ServiceDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [service, setService] = useState(null);
  const [bundling, setBundling] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(`http://localhost:3000/api/services/${slug}`)
      .then((res) => {
        setService(res.data.service);
        setBundling(res.data.bundling);
        setReviews(res.data.reviews);
      })
      .catch(() => setError("Layanan tidak ditemukan."));
  }, [slug]);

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
        if (result.isConfirmed) navigate("/signin");
      });
    } else {
      navigate("/reservation");
    }
  };

  return (
    <MainLayout>
      {error ? (
        <p className="text-center text-red-500 py-20">{error}</p>
      ) : !service ? (
        <p className="text-center text-gray-500 py-20">Memuat data layanan...</p>
      ) : (
        <>
          {/* TITLE SECTION */}
          <section className="max-w-5xl mx-auto px-6 py-16">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 text-transparent bg-clip-text">
              {service.name}
            </h1>

            <p className="text-gray-700 text-lg mt-6 leading-relaxed max-w-3xl">{service.description}</p>
          </section>

          {/* PRICE LIST */}
          <section className="max-w-5xl mx-auto px-6 pb-6">
            <h2 className="text-3xl font-bold mb-10 bg-gradient-to-r from-gray-900 to-gray-600 text-transparent bg-clip-text">
              Daftar Harga
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              {Object.entries(service.prices).map(([size, price], i) => (
                <div
                  key={i}
                  className="p-8 bg-white/70 backdrop-blur-xl border border-gray-200 
                             rounded-3xl shadow-lg hover:shadow-2xl transition">
                  <h3 className="text-xl font-semibold text-gray-900">{size}</h3>
                  <p className="text-3xl font-bold text-gray-800 mt-4">Rp{Number(price).toLocaleString()}</p>
                </div>
              ))}
            </div>

            {/* CTA BUTTON UNDER PRICE LIST */}
            <div className="text-center mt-12">
              <button
                onClick={handleReservationClick}
                className="bg-sky-500 hover:bg-sky-600 text-white text-lg 
                           px-12 py-4 rounded-full shadow-lg hover:shadow-xl transition">
                Reservasi Sekarang
              </button>
            </div>
          </section>

          {/* BUNDLING */}
          {bundling && (
            <section className="max-w-5xl mx-auto px-6 py-16">
              <h2 className="text-3xl font-bold mb-10 bg-gradient-to-r from-gray-900 to-gray-600 text-transparent bg-clip-text">
                Paket Bundling
              </h2>

              <div className="p-8 bg-gray-100 rounded-3xl shadow border border-gray-200">
                <ul className="space-y-4 text-gray-800 text-lg">
                  {bundling.description.split(";").map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="text-green-600 text-xl">✔</span> {item.trim()}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* REVIEWS */}
          <section className="max-w-5xl mx-auto px-6 pb-28">
            <h2 className="text-3xl font-bold mb-10 bg-gradient-to-r from-gray-900 to-gray-600 text-transparent bg-clip-text">
              Ulasan Pengguna
            </h2>

            {reviews.length === 0 ? (
              <p className="text-gray-600">Belum ada ulasan.</p>
            ) : (
              <div className="grid md:grid-cols-2 gap-8">
                {reviews.map((review, i) => (
                  <div
                    key={i}
                    className="p-8 bg-white/80 backdrop-blur-lg border-gray-200 border 
                               rounded-3xl shadow-lg hover:shadow-xl transition">
                    <p className="text-yellow-500 font-bold text-lg">
                      {"★".repeat(review.rating)} <span className="text-gray-400">{"☆".repeat(5 - review.rating)}</span>
                    </p>

                    <p className="italic text-gray-700 mt-3">"{review.comment}"</p>

                    <p className="text-sm text-gray-500 mt-4">- {review.reviewer}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </MainLayout>
  );
};

export default ServiceDetail;
