import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Swal from "sweetalert2";
import axios from "axios";
import logoFreshwash from "../assets/freshwash-logo.png";

const SignIn = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = formData.email.trim().toLowerCase();
    const password = formData.password.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || !password) {
      setError("Semua kolom wajib diisi.");
      return;
    }

    if (!emailRegex.test(email)) {
      setError("Format email tidak valid.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:3000/api/auth/signin", {
        email,
        password,
      });

      const { token, role } = res.data;

      localStorage.setItem("token", token);
      localStorage.setItem("role", role);

      Swal.fire({
        icon: "success",
        title: "Berhasil Masuk!",
        text: `Selamat datang, ${role}!`,
        timer: 2000,
        showConfirmButton: false,
      });

      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Signin gagal. Silakan periksa email & password Anda.");
    } finally {
      setLoading(false);
    }
  };

  const adminWhatsApp = "6281234567890";

  const resetPassword = () => {
    const email = formData.email.trim();
    if (!email) {
      Swal.fire({
        icon: "warning",
        title: "Email belum diisi",
        text: "Masukkan email terlebih dahulu untuk reset password.",
      });
      return;
    }

    const msg = encodeURIComponent(`Halo Admin, saya ingin reset password untuk email: ${email}`);
    window.open(`https://wa.me/${adminWhatsApp}?text=${msg}`, "_blank");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-6 py-12">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-md px-8 py-10">
        <div className="flex flex-col items-center">
          <img src={logoFreshwash} className="h-16 mb-3" alt="FreshWash" />
          <h1 className="text-lg font-bold text-gray-800">Welcome Back 👋</h1>
          <p className="text-sm text-gray-500 mt-1">Masukkan email & password </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          {/* EMAIL */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              name="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm 
              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            />
          </div>

          {/* PASSWORD */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <button type="button" onClick={resetPassword} className="text-xs text-indigo-600 hover:underline">
                Reset Password
              </button>
            </div>

            <input
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm 
              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            />
          </div>

          {/* ERROR */}
          {error && <div className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</div>}

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full flex justify-center items-center rounded-lg py-2.5 text-sm font-semibold text-white 
            transition-all ${loading ? "bg-indigo-400 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-500"}`}>
            {loading ? "Memproses..." : "Masuk"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Belum punya akun?{" "}
          <Link to="/signup" className="text-indigo-600 font-semibold hover:underline">
            Daftar di sini
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignIn;
