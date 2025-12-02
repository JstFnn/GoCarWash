import React, { useState, useEffect } from "react";
import MainLayout from "../layouts/MainLayout";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import axios from "axios";

const History = () => {
  const [reservations, setReservations] = useState([]);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get("http://localhost:3000/api/user/reservations/history", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setReservations(response.data);
      } catch (err) {
        console.error("Gagal memuat riwayat reservasi:", err);
      }
    };
    fetchHistory();
  }, []);

  const getStatusBadge = (status) => {
    const base = "inline-block px-3 py-1 rounded-full text-sm font-semibold";
    if (status === "Selesai") return `${base} bg-green-100 text-green-700`;
    if (status === "Dibatalkan") return `${base} bg-red-100 text-red-700`;
    return `${base} bg-gray-100 text-gray-700`;
  };

  const handleReview = (reservationId) => {
    Swal.fire({
      title: "Beri Review Anda",
      html: `
        <style>
          .star { font-size: 32px; cursor: pointer; color: #ccc; margin-right: 4px; }
          .star.selected, .star:hover, .star.hovered { color: gold; }
        </style>
        <div id="star-rating">
          ${[1, 2, 3, 4, 5].map((i) => `<span class="star" data-value="${i}">☆</span>`).join("")}
        </div>
        <textarea id="comment" class="swal2-textarea" placeholder="Komentar Anda..." style="margin-top:10px;"></textarea>
      `,
      didOpen: () => {
        const stars = Swal.getPopup().querySelectorAll(".star");
        let selectedRating = 0;

        stars.forEach((star, idx) => {
          star.addEventListener("mouseover", () => stars.forEach((s, i) => s.classList.toggle("hovered", i <= idx)));
          star.addEventListener("mouseout", () => stars.forEach((s) => s.classList.remove("hovered")));
          star.addEventListener("click", () => {
            selectedRating = idx + 1;
            stars.forEach((s, i) => {
              s.classList.toggle("selected", i < selectedRating);
              s.textContent = i < selectedRating ? "★" : "☆";
            });
            Swal.getPopup().dataset.rating = selectedRating;
          });
        });
      },
      preConfirm: () => {
        const rating = Swal.getPopup().dataset.rating;
        const comment = document.getElementById("comment").value;
        if (!rating) {
          Swal.showValidationMessage("Silakan beri rating terlebih dahulu.");
          return false;
        }
        return { rating, comment };
      },
      showCancelButton: true,
      confirmButtonText: "Kirim",
    }).then(async (result) => {
      if (result.isConfirmed) {
        const { rating, comment } = result.value;
        try {
          await axios.post(
            `http://localhost:3000/api/user/reservations/${reservationId}/review`,
            { rating, comment },
            { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
          );

          setReservations((prev) => prev.map((r) => (r.id === reservationId ? { ...r, hasReviewed: true } : r)));
          Swal.fire("Terima Kasih!", "Review Anda telah dikirim.", "success");
        } catch (err) {
          console.error(err);
          Swal.fire("Gagal", "Review gagal dikirim. Silakan coba lagi.", "error");
        }
      }
    });
  };

  return (
    <MainLayout>
      <motion.div
        className="max-w-4xl mx-auto py-12 px-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}>
        <h2 className="text-4xl font-extrabold text-center mb-12 bg-gradient-to-r from-gray-800 to-gray-600 text-transparent bg-clip-text">
          Riwayat Reservasi
        </h2>

        {reservations.length === 0 ? (
          <p className="text-center text-gray-500">Belum ada riwayat reservasi</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reservations.map((reservation) => (
              <motion.div
                key={reservation.id}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}>
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-lg font-semibold text-gray-700">{reservation.servicePackage}</h3>
                  <span className={getStatusBadge(reservation.status)}>{reservation.status}</span>
                </div>
                <p className="text-gray-500 mb-1">
                  <span className="font-medium">ID Reservasi:</span> {reservation.id}
                </p>
                <p className="text-gray-500 mb-1">
                  <span className="font-medium">Plat:</span> {reservation.plateNumber}
                </p>
                <p className="text-gray-500 mb-4">
                  <span className="font-medium">Waktu:</span> {reservation.reservationDate}{" "}
                  {reservation.reservationTime}
                </p>

                {reservation.status === "Selesai" && (
                  <button
                    onClick={() => handleReview(reservation.id)}
                    disabled={reservation.hasReviewed}
                    className={`w-full py-2 rounded-xl font-semibold text-white transition ${
                      reservation.hasReviewed ? "bg-gray-400 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-700"
                    }`}>
                    {reservation.hasReviewed ? "Sudah Memberikan Review" : "Beri Review"}
                  </button>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </MainLayout>
  );
};

export default History;
