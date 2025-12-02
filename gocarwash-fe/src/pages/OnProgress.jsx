import React, { useState, useEffect } from "react";
import axios from "axios";
import MainLayout from "../layouts/MainLayout";
import Swal from "sweetalert2";
import { motion } from "framer-motion";

const OnProgress = () => {
  const [reservation, setReservation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const statusMapping = {
    pending: "Pending",
    scheduled: "Terjadwal",
    dibatalkan: "Reservasi Dibatalkan",
    dalam_antrian: "Dalam Antrean",
    sedang_dicuci: "Sedang Proses Pencucian",
    pencucian_selesai: "Pencucian Selesai – Kendaraan Siap Diambil",
    selesai: "Reservasi Selesai",
  };

  useEffect(() => {
    const fetchInProgressReservation = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get("http://localhost:3000/api/user/reservations/on-progress", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (response.data?.length > 0) {
          const updated = {
            ...response.data[0],
            status: statusMapping[response.data[0].status] || response.data[0].status,
          };
          setReservation(updated);
        } else {
          setReservation(null);
        }
      } catch (error) {
        setError("Gagal memuat data pencucian.");
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Terjadi masalah saat memuat data pencucian!",
        });
      }

      setLoading(false);
    };

    fetchInProgressReservation();
  }, []);

  // ================================
  // MODERN LOADING STATE (SKELETON)
  // ================================
  if (loading) {
    return (
      <MainLayout>
        <motion.div className="max-w-xl mx-auto pt-10 px-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="animate-pulse space-y-4">
            <div className="h-6 bg-gray-200 rounded w-1/3 mx-auto"></div>
            <div className="h-40 bg-gray-200 rounded-xl"></div>
          </div>
        </motion.div>
      </MainLayout>
    );
  }

  // ================================
  // ERROR STATE
  // ================================
  if (error) {
    return (
      <MainLayout>
        <motion.div
          className="max-w-xl mx-auto pt-10 px-6 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}>
          <p className="text-red-600 font-semibold text-lg">{error}</p>
        </motion.div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <motion.div
        className="max-w-xl mx-auto pt-10 px-6"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}>
        {/* HEADER */}
        <h2 className="text-4xl font-extrabold text-center mb-12 bg-gradient-to-r from-gray-800 to-gray-600 text-transparent bg-clip-text">
          Status Pencucian
        </h2>

        {/* EMPTY STATE */}
        {!reservation ? (
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center p-8 bg-white/70 backdrop-blur-xl shadow-lg rounded-2xl border border-gray-100">
            <img
              src="https://cdn-icons-png.flaticon.com/512/869/869869.png"
              className="w-24 mx-auto opacity-80 mb-3"
              alt="empty"
            />

            <p className="text-gray-600 text-lg font-medium">Belum ada pencucian berlangsung.</p>
            <p className="text-gray-500 text-sm">Lakukan reservasi untuk memulai proses pencucian 🚗✨</p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/80 backdrop-blur-xl mb-10 p-6 shadow-xl rounded-2xl border border-gray-200 relative overflow-hidden">
            {/* Decorative top gradient */}
            <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-blue-500 to-blue-300"></div>

            {/* ID */}
            <div className="flex justify-between items-center mb-6">
              <p className="text-lg font-bold text-gray-700">ID Reservasi</p>
              <span className="text-lg font-semibold text-blue-700">{reservation.orderId || "N/A"}</span>
            </div>

            {/* INFO */}
            <div className="space-y-3 text-gray-700">
              <p>
                <strong>Plat Kendaraan:</strong> {reservation.plateNumber}
              </p>
              <p>
                <strong>Jenis Layanan:</strong> {reservation.servicePackage}
              </p>
              <p>
                <strong>Waktu Reservasi:</strong> {new Date(reservation.date).toLocaleString()}
              </p>
              <p>
                <strong>Total Harga:</strong>{" "}
                <span className="font-semibold">Rp {Number(reservation.final_price).toLocaleString()}</span>
              </p>

              {/* STATUS BADGE */}
              <div className="pt-3">
                <strong>Status:</strong>{" "}
                <span className="ml-2 inline-block px-4 py-1.5 rounded-full text-sm font-semibold bg-blue-100 text-blue-700 shadow-sm">
                  {reservation.status}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </MainLayout>
  );
};

export default OnProgress;
