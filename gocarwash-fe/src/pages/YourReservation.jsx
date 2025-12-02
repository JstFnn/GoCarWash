import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import MainLayout from "../layouts/MainLayout";
import { motion } from "framer-motion";
import PaymentComponent from "../components/PaymentComponent";

const API_BASE_URL = "http://localhost:3000/api";

const YourReservation = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // =====================================================
  // FETCH RESERVATION DATA (HANYA STATUS "pending")
  // =====================================================
  const fetchReservations = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Token tidak ditemukan. Silakan login terlebih dahulu.");
        setLoading(false);
        return;
      }

      const response = await axios.get(`${API_BASE_URL}/user/reservations`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (Array.isArray(response.data)) {
        // FILTER: hanya tampilkan reservasi dengan status 'pending' saja
        const filtered = response.data.filter((item) => item.status === "pending");

        setReservations(filtered);
        setError(null);
      } else {
        setReservations([]);
      }
    } catch (err) {
      let message = "Gagal memuat data reservasi";
      if (err.response) message += `: ${err.response.status} ${JSON.stringify(err.response.data)}`;
      else if (err.request) message += ": Tidak ada respons dari server.";
      else message += `: ${err.message}`;

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  // =====================================================
  // CANCEL RESERVATION
  // =====================================================
  const handleCancelReservation = async (reservationId) => {
    const result = await Swal.fire({
      title: "Batalkan reservasi?",
      text: "Tindakan ini tidak dapat dibatalkan.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya, batalkan",
      cancelButtonText: "Batal",
    });

    if (!result.isConfirmed) return;

    try {
      setLoading(true);
      await axios.delete(`${API_BASE_URL}/user/reservations/${reservationId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      Swal.fire("Berhasil!", "Reservasi telah dibatalkan.", "success");
      // refresh data
      setTimeout(() => fetchReservations(), 400);
    } catch (err) {
      Swal.fire("Gagal", "Tidak dapat membatalkan reservasi.", "error");
      setLoading(false);
    }
  };

  const handlePaymentSuccess = () => {
    fetchReservations();
  };

  // =====================================================
  // UI LOADING
  // =====================================================
  if (loading) {
    return (
      <MainLayout>
        <div className="max-w-xl mx-auto px-6 pt-10 animate-pulse">
          <div className="h-7 bg-gray-300 rounded w-48 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-32"></div>
        </div>
      </MainLayout>
    );
  }

  // =====================================================
  // UI ERROR
  // =====================================================
  if (error) {
    return (
      <MainLayout>
        <div className="max-w-xl mx-auto px-6 pt-8">
          <h2 className="text-2xl font-bold mb-3">Reservasi Anda</h2>
          <p className="text-red-600 mb-4">{error}</p>

          <button
            onClick={() => {
              setLoading(true);
              setError(null);
              fetchReservations();
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Coba Lagi
          </button>
        </div>
      </MainLayout>
    );
  }

  // =====================================================
  // MAIN PAGE
  // =====================================================
  return (
    <MainLayout>
      <motion.div
        className="max-w-xl mx-auto px-6 pt-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}>
        <h2
          className="text-4xl font-extrabold text-center mb-12 
                     bg-gradient-to-r from-gray-800 to-gray-600 
                     text-transparent bg-clip-text">
          Reservasi Anda
        </h2>

        {reservations.length === 0 ? (
          <div className="text-gray-600 bg-white rounded-2xl p-6 shadow-sm text-center border border-gray-100">
            Tidak ada reservasi dengan status <span className="font-semibold">pending</span>.
            <br />
            Reservasi yang telah diproses oleh admin (mis. masuk antrean) akan tampil di menu{" "}
            <span className="font-semibold text-blue-600">Status Pengerjaan</span>.
          </div>
        ) : (
          <div className="space-y-6">
            {reservations.map((reservation) => (
              <motion.div
                key={reservation.id}
                className="bg-white p-6 mb-10 rounded-2xl shadow-md border border-gray-100"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}>
                {/* HEADER */}
                <div className="flex justify-between items-center mb-4">
                  <p className="text-md font-bold text-gray-700">ID Reservasi</p>
                  <span className="text-md font-semibold text-blue-600">{reservation.orderId || "N/A"}</span>
                </div>

                {/* GRID INFO */}
                <div className="grid grid-cols-2 gap-3 text-gray-700 mb-4">
                  <p>
                    <strong>Plat:</strong> {reservation.plateNumber || "N/A"}
                  </p>
                  <p>
                    <strong>Layanan:</strong> {reservation.servicePackage || "N/A"}
                  </p>
                  <p>
                    <strong>Total:</strong> Rp{" "}
                    {reservation.final_price ? reservation.final_price.toLocaleString("id-ID") : "0"}
                  </p>
                  <p>
                    <strong>Waktu:</strong> {reservation.date ? new Date(reservation.date).toLocaleString() : "N/A"}
                  </p>
                </div>

                {/* STATUS PENGERJAAN */}
                <div className="mb-6">
                  <p className="font-semibold mb-1">Status Pengerjaan:</p>
                  <span
                    className={`
        px-3 py-1 rounded-full text-sm font-medium
        ${
          reservation.status === "pending"
            ? "bg-yellow-100 text-yellow-700"
            : reservation.status === "dalam_antrian"
            ? "bg-orange-100 text-orange-700"
            : reservation.status === "sedang_dicuci"
            ? "bg-purple-100 text-purple-700"
            : reservation.status === "pencucian_selesai"
            ? "bg-green-100 text-green-700"
            : reservation.status === "selesai"
            ? "bg-green-200 text-green-800"
            : "bg-gray-100 text-gray-700"
        }
      `}>
                    {reservation.status.replace(/_/g, " ")}
                  </span>
                </div>

                {/* PAYMENT STATUS */}
                <div className="mb-6">
                  <p className="font-semibold mb-1">Status Pembayaran:</p>
                  <span
                    className={`
        px-3 py-1 rounded-full text-sm font-medium
        ${
          reservation.payment_status === "paid"
            ? "bg-green-100 text-green-700"
            : reservation.payment_status === "pending"
            ? "bg-yellow-100 text-yellow-700"
            : "bg-red-100 text-red-700"
        }
      `}>
                    {reservation.payment_status === "paid"
                      ? "Lunas"
                      : reservation.payment_status === "pending"
                      ? "Menunggu Pembayaran"
                      : "Belum Dibayar"}
                  </span>
                </div>

                {/* PAYMENT BUTTON */}
                {reservation.payment_status !== "paid" && (
                  <div className="mt-3">
                    <PaymentComponent
                      orderId={reservation.orderId || reservation.id}
                      finalPrice={reservation.final_price}
                      customerName={reservation.userName || "Customer"}
                      onPaymentSuccess={handlePaymentSuccess}
                    />
                  </div>
                )}

                {/* CANCEL BUTTON */}
                {reservation.payment_status !== "paid" && (
                  <button
                    onClick={() => handleCancelReservation(reservation.id)}
                    className="w-full mt-4 py-2 rounded-xl 
                 bg-gray-200 text-gray-700 font-semibold 
                 hover:bg-gray-300 transition">
                    Batalkan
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

export default YourReservation;
