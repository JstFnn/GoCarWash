import React, { useState, useEffect, useRef } from "react";
import MainLayout from "../layouts/MainLayout";
import Swal from "sweetalert2";
import axios from "axios";
import { motion } from "framer-motion";

const EditProfile = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    oldPassword: "",
    newPassword: "",
  });
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get("http://localhost:3000/api/user/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setForm((prev) => ({
          ...prev,
          name: response.data.name || "",
          email: response.data.email || "",
          phone: response.data.phone || "",
        }));

        setPhotoPreview(response.data.photoUrl || "");
      } catch (error) {
        Swal.fire("Error", "Failed to load profile data.", "error");
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhoto(file);
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  // UPDATE PROFILE
  const handleUpdateProfile = async (e) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      return Swal.fire("Error", "Format email tidak valid.", "error");
    }

    const phoneRegex = /^[0-9]{10,15}$/;
    if (!phoneRegex.test(form.phone)) {
      return Swal.fire("Error", "Nomor telepon harus 10-15 digit angka.", "error");
    }

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("email", form.email);
    formData.append("phone", form.phone);
    if (photo) formData.append("photo", photo);

    try {
      await axios.put("http://localhost:3000/api/user/profile", formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "multipart/form-data",
        },
      });

      Swal.fire("Sukses", "Profil berhasil diperbarui!", "success");
    } catch (error) {
      Swal.fire("Gagal", error.response?.data?.message || "Gagal update profil", "error");
    }
  };

  // UPDATE PASSWORD
  const handleChangePassword = async (e) => {
    e.preventDefault();

    if (!form.oldPassword || !form.newPassword) {
      return Swal.fire("Error", "Isi kedua kolom password.", "error");
    }

    const confirm = await Swal.fire({
      title: "Ubah Password?",
      text: "Pastikan Anda mengingat password baru.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya, ubah",
      cancelButtonText: "Batal",
    });

    if (!confirm.isConfirmed) return;

    try {
      await axios.put(
        "http://localhost:3000/api/user/profile",
        {
          name: form.name,
          email: form.email,
          phone: form.phone,
          oldPassword: form.oldPassword,
          newPassword: form.newPassword,
        },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );

      Swal.fire("Sukses", "Password berhasil diubah!", "success");
      setForm((prev) => ({ ...prev, oldPassword: "", newPassword: "" }));
    } catch (error) {
      Swal.fire("Gagal", error.response?.data?.message || "Gagal ubah password", "error");
    }
  };

  const handleDeleteAccount = async () => {
    const confirm = await Swal.fire({
      title: "Hapus Akun?",
      text: "Akun akan terhapus permanen.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Hapus",
      cancelButtonText: "Batal",
    });

    if (!confirm.isConfirmed) return;

    try {
      await axios.delete("http://localhost:3000/api/user/account", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      Swal.fire("Dihapus!", "Akun Anda berhasil dihapus.", "success").then(() => {
        localStorage.removeItem("token");
        window.location.href = "/";
      });
    } catch (error) {
      Swal.fire("Gagal", "Tidak dapat menghapus akun.", "error");
    }
  };

  const handleRemovePhoto = async () => {
    const confirm = await Swal.fire({
      title: "Hapus Foto Profil?",
      text: "Foto akan diganti default.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya, hapus",
    });

    if (!confirm.isConfirmed) return;

    try {
      await axios.delete("http://localhost:3000/api/user/profile/photo", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      setPhoto(null);
      setPhotoPreview("");
      Swal.fire("Sukses", "Foto profil dihapus!", "success");
    } catch (error) {
      Swal.fire("Error", "Gagal menghapus foto profil.", "error");
    }
  };

  return (
    <MainLayout>
      <motion.div
        className="max-w-xl mx-auto pt-8 px-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}>
        {/* HEADER GRADIENT */}
        <h1
          className="text-4xl font-extrabold text-center mb-12 
                     bg-gradient-to-r from-gray-800 to-gray-600 
                     text-transparent bg-clip-text">
          Edit Profil
        </h1>

        {/* FORM CARD */}
        <div className="bg-white rounded-2xl shadow-md p-6 space-y-8 border border-gray-100">
          {/* FOTO PROFIL */}
          <div>
            <label className="font-semibold block mb-2">Foto Profil</label>

            {photoPreview && (
              <>
                <img src={photoPreview} className="w-24 h-24 rounded-full object-cover mb-2 shadow" alt="Preview" />

                <button type="button" onClick={handleRemovePhoto} className="text-red-600 text-sm hover:underline">
                  Hapus Foto
                </button>
              </>
            )}

            <div className="mt-3">
              <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={handlePhotoChange} />
              <button
                type="button"
                onClick={() => fileInputRef.current.click()}
                className="px-4 py-2 bg-gray-100 rounded-xl hover:bg-gray-200">
                Pilih Foto
              </button>
            </div>
          </div>

          {/* FORM UPDATE PROFIL */}
          <form onSubmit={handleUpdateProfile} className="space-y-4">
            <div>
              <label className="font-medium">Nama</label>
              <input
                type="text"
                name="name"
                className="w-full mt-1 px-4 py-2 border rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="font-medium">Email</label>
              <input
                type="email"
                name="email"
                className="w-full mt-1 px-4 py-2 border rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="font-medium">Nomor Telepon</label>
              <input
                type="tel"
                name="phone"
                className="w-full mt-1 px-4 py-2 border rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500"
                value={form.phone}
                onChange={handleChange}
                required
              />
            </div>

            <button className="w-full py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 shadow-md">
              Simpan Profil
            </button>
          </form>

          <hr />

          {/* CHANGE PASSWORD */}
          <form onSubmit={handleChangePassword} className="space-y-4">
            <h3 className="text-lg font-semibold">Ubah Password</h3>

            <div>
              <label className="font-medium">Password Saat Ini</label>
              <input
                type="password"
                name="oldPassword"
                className="w-full mt-1 px-4 py-2 border rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500"
                value={form.oldPassword}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="font-medium">Password Baru</label>
              <input
                type="password"
                name="newPassword"
                className="w-full mt-1 px-4 py-2 border rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500"
                value={form.newPassword}
                onChange={handleChange}
              />
            </div>

            <button className="w-full py-3 bg-yellow-500 text-white rounded-xl hover:bg-yellow-600 shadow-md">
              Ubah Password
            </button>
          </form>

          <hr />

          {/* DELETE ACCOUNT */}
          <button onClick={handleDeleteAccount} className="w-full text-red-600 font-semibold hover:underline py-2">
            Hapus Akun
          </button>
        </div>
      </motion.div>
    </MainLayout>
  );
};

export default EditProfile;
