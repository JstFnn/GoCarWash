import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import logoFreshwash from "../assets/freshwash-logo.png";

const SignUp = () => {
  const [formData, setFormData] = useState({
    nama: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
    if (!emailRegex.test(formData.email)) {
      setError("Format email tidak valid. Gunakan email yang benar.");
      return;
    }

    const phoneRegex = /^[0-9]{10,15}$/;
    if (!phoneRegex.test(formData.phone)) {
      setError("Nomor telepon tidak valid. Gunakan 10-15 digit angka saja.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Password dan konfirmasi password tidak sama.");
      return;
    }

    setError("");
    setIsLoading(true);

    try {
      const response = await axios.post("http://localhost:3000/api/auth/signup", {
        nama: formData.nama,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
      });

      Swal.fire({
        icon: "success",
        title: "Akun Berhasil Dibuat!",
        text: "Silakan Sign In dengan akun Anda",
        timer: 2000,
        showConfirmButton: false,
      });

      navigate("/signin");
    } catch (err) {
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError("Pembuatan akun gagal. Silakan coba lagi.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-6 py-12">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-md px-8 py-10">
        {/* Header Logo */}
        <div className="flex flex-col items-center">
          <img src={logoFreshwash} alt="FreshWash Logo" className="h-16 w-auto mb-3" />
          <h2 className="text-lg font-bold text-gray-900">Buat Akun GoCarWash</h2>
          <p className="text-sm text-gray-500 mt-1 text-center">Daftar untuk mulai menggunakan layanan GoCarWash</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6 mt-6">
          {/* Nama */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Nama Lengkap</label>
            <input
              type="text"
              name="nama"
              placeholder="Masukkan nama lengkap anda"
              required
              value={formData.nama}
              onChange={handleChange}
              className="mt-2 block w-full rounded-lg border border-gray-300 px-3 py-2 
              text-sm shadow-sm focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Masukkan email anda"
              required
              value={formData.email}
              onChange={handleChange}
              className="mt-2 block w-full rounded-lg border border-gray-300 px-3 py-2 
              text-sm shadow-sm focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Nomor Telepon</label>
            <input
              type="tel"
              name="phone"
              placeholder="Masukkan nomor HP anda"
              required
              value={formData.phone}
              onChange={handleChange}
              className="mt-2 block w-full rounded-lg border border-gray-300 px-3 py-2 
              text-sm shadow-sm focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Buat password anda"
              required
              value={formData.password}
              onChange={handleChange}
              className="mt-2 block w-full rounded-lg border border-gray-300 px-3 py-2 
              text-sm shadow-sm focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Konfirmasi Password</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Konfirmasi password anda"
              required
              value={formData.confirmPassword}
              onChange={handleChange}
              className="mt-2 block w-full rounded-lg border border-gray-300 px-3 py-2 
              text-sm shadow-sm focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Error */}
          {error && <p className="text-red-600 text-sm bg-red-50 px-3 py-2 rounded-lg">{error}</p>}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full rounded-lg py-2.5 text-sm font-semibold text-white 
            ${isLoading ? "bg-indigo-400 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-500"}`}>
            {isLoading ? "Memproses..." : "Sign Up"}
          </button>
        </form>

        {/* Link Sign In */}
        <p className="mt-6 text-center text-sm text-gray-600">
          Sudah punya akun?{" "}
          <Link to="/signin" className="text-indigo-600 font-semibold hover:underline">
            Sign In di sini
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
