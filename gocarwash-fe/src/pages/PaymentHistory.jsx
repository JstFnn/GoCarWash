import React, { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { motion } from "framer-motion";
import axios from "axios";
import Swal from "sweetalert2";
import { RefreshCw } from "lucide-react";

const PaymentHistory = () => {
  const [payments, setPayments] = useState([]);
  const [loadingPayments, setLoadingPayments] = useState(true);
  const [refreshing, setRefreshing] = useState(null);

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        setLoadingPayments(true);
        const token = localStorage.getItem("token");

        const res = await axios.get("http://localhost:3000/api/payments/user", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.data?.success && Array.isArray(res.data.data)) {
          setPayments(res.data.data);
        } else {
          setPayments([]);
        }
      } catch {
        setPayments([]);
      } finally {
        setLoadingPayments(false);
      }
    };

    fetchPayments();
  }, []);

  const handleRefreshStatus = async (orderId) => {
    try {
      setRefreshing(orderId);
      const token = localStorage.getItem("token");

      const res = await axios.post(
        `http://localhost:3000/api/payments/verify/${orderId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data.success) {
        Swal.fire("Status Diperbarui", res.data.status, "success");

        const reload = await axios.get("http://localhost:3000/api/payments/user", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (reload.data?.success) setPayments(reload.data.data);
      }
    } catch (err) {
      Swal.fire("Gagal", err.response?.data?.error || err.message, "error");
    } finally {
      setRefreshing(null);
    }
  };

  return (
    <MainLayout>
      <motion.div
        className="max-w-2xl mx-auto pt-10 px-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}>
        {/* Title Modern */}
        <h1 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-gray-900 to-gray-500 text-transparent bg-clip-text tracking-tight">
          Riwayat Pembayaran
        </h1>

        {/* Loading State */}
        {loadingPayments ? (
          <p className="text-center text-gray-500 animate-pulse">Memuat riwayat pembayaran...</p>
        ) : payments.length === 0 ? (
          <p className="text-center text-gray-500">Belum ada riwayat pembayaran.</p>
        ) : (
          <div className="space-y-5">
            {payments.map((pay) => {
              const isPaid = pay.status === "paid";

              return (
                <motion.div
                  key={pay.id || pay.order_id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl border mb-10 border-gray-200 shadow-sm hover:shadow-md transition-all p-5">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-gray-900 text-lg">Order ID: {pay.order_id}</p>
                      <span
                        className={`mt-1 inline-block text-sm font-semibold px-2 py-1 rounded-lg ${
                          isPaid ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                        }`}>
                        {isPaid ? "Lunas" : "Pending"}
                      </span>
                    </div>

                    {/* Refresh Button */}
                    {!isPaid && (
                      <button
                        onClick={() => handleRefreshStatus(pay.order_id)}
                        disabled={refreshing === pay.order_id}
                        className="p-2 rounded-xl bg-gray-900 text-white hover:bg-gray-700 transition disabled:bg-gray-400">
                        <RefreshCw size={18} className={refreshing === pay.order_id ? "animate-spin" : ""} />
                      </button>
                    )}
                  </div>

                  <div className="mt-4 text-sm text-gray-700 space-y-1">
                    <p>
                      <span className="font-medium">Jumlah:</span> Rp {pay.amount}
                    </p>
                    <p>
                      <span className="font-medium">Metode:</span> {pay.payment_method || "-"}
                    </p>
                    <p>
                      <span className="font-medium">Tanggal:</span>{" "}
                      {pay.created_at ? new Date(pay.created_at).toLocaleString() : "-"}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </motion.div>
    </MainLayout>
  );
};

export default PaymentHistory;
