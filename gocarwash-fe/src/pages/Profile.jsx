import React, { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Pencil, CalendarDays, Clock, HelpCircle, LogOut, History } from "lucide-react";
import { UserPen, CalendarCheck, Timer, Receipt, FolderClock, LifeBuoy } from "lucide-react";
import axios from "axios";
import Swal from "sweetalert2";

const Profile = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    photoUrl: "",
  });

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/user/profile", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        setUser({
          name: response.data.name,
          email: response.data.email,
          photoUrl: response.data.photoUrl || "",
        });
      } catch (error) {
        Swal.fire("Error", "Gagal memuat data profil", "error");
      }
    };

    fetchUserProfile();
  }, []);

  const menuItems = [
    { icon: <UserPen className="w-5 h-5" />, text: "Edit Profil", to: "/profile/edit" },
    { icon: <CalendarDays className="w-5 h-5" />, text: "Reservasi Anda", to: "/profile/orders" },
    { icon: <Timer className="w-5 h-5" />, text: "Status Pengerjaan Pencucian", to: "/profile/on-progress" },
    { icon: <Receipt className="w-5 h-5" />, text: "Riwayat Pembayaran", to: "/profile/payment-history" },
    { icon: <CalendarCheck className="w-5 h-5" />, text: "Riwayat Reservasi", to: "/profile/history" },
    { icon: <HelpCircle className="w-5 h-5" />, text: "Bantuan", external: "https://wa.me/6281234567890" },
  ];

  const handleLogout = (e) => {
    e.preventDefault();
    Swal.fire({
      title: "Keluar dari Akun?",
      text: "Sesi Anda akan diakhiri.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya, Keluar",
      cancelButtonText: "Batal",
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        window.location.href = "/";
      }
    });
  };

  return (
    <MainLayout>
      <motion.div
        className="max-w-2xl mx-auto py-16 px-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}>
        {/* TITLE */}
        <h2
          className="text-4xl font-extrabold text-center mb-12 
                     bg-gradient-to-r from-gray-800 to-gray-600 
                     text-transparent bg-clip-text">
          Profil Anda
        </h2>

        {/* PROFILE CARD */}
        <motion.div
          initial={{ y: 25, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="
            bg-gradient-to-br from-white to-gray-100 
            border border-gray-200 
            rounded-3xl shadow-xl px-10 py-10 text-center mb-12
          ">
          <img
            src={user.photoUrl || "https://www.gravatar.com/avatar/?d=mp"}
            alt="Profile"
            className="w-28 h-28 rounded-full object-cover mx-auto mb-4 shadow-md"
          />

          <h3 className="text-2xl font-bold text-gray-900">{user.name}</h3>
          <p className="text-gray-600 mt-1">{user.email}</p>
        </motion.div>

        {/* MENU GRID */}
        <div className="grid grid-cols-1 gap-4">
          {menuItems.map((item, index) =>
            item.external ? (
              <motion.a
                key={index}
                href={item.external}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="
                  flex items-center justify-between
                  bg-white border border-gray-200 rounded-2xl
                  py-4 px-6 shadow hover:shadow-lg transition
                ">
                <div className="flex items-center gap-3">
                  {item.icon}
                  <span className="text-gray-800 font-medium">{item.text}</span>
                </div>
              </motion.a>
            ) : (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}>
                <Link
                  to={item.to}
                  className="
                    flex items-center justify-between
                    bg-white border border-gray-200 rounded-2xl
                    py-4 px-6 shadow hover:shadow-lg transition
                  ">
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <span className="text-gray-800 font-medium">{item.text}</span>
                  </div>
                </Link>
              </motion.div>
            )
          )}

          {/* LOGOUT */}
          <motion.button
            onClick={handleLogout}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: menuItems.length * 0.08 }}
            className="
              flex items-center justify-between
              bg-red-50 border border-red-200 text-red-600
              rounded-2xl py-4 px-6 shadow hover:shadow-lg transition
            ">
            <div className="flex items-center gap-3">
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Keluar</span>
            </div>
          </motion.button>
        </div>
      </motion.div>
    </MainLayout>
  );
};

export default Profile;
