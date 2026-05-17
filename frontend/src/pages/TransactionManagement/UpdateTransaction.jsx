import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getTransactionById , updateTransaction } from "@/api/transactionApi";

const UpdateTransaction = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [transaction, setTransaction] = useState({
    orderId: "",
    amount: "",
    commissionAmount: "",
    paymentMethod: "",
    status: "",
  });

  // ✅ Fetch transaction details
  useEffect(() => {
    const fetchTransaction = async () => {
      try {
        const res = await getTransactionById(id);
        if (res?.Transaction) {
          const t = res.Transaction;
          setTransaction({
            orderId: t.orderId || "",
            amount: t.amount || "",
            commissionAmount: t.commissionAmount || "",
            paymentMethod: t.paymentMethod || "",
            status: t.status || "",
          });
        }
      } catch (err) {
        console.error("Error fetching transaction:", err);
        alert("Failed to fetch transaction details");
      } finally {
        setLoading(false);
      }
    };
    fetchTransaction();
  }, [id]);

  // ✅ Handle input change
  const handleChange = (e) => {
    setTransaction({ ...transaction, [e.target.name]: e.target.value });
  };

  // ✅ Submit updated data
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const updateData = {
        paymentMethod: transaction.paymentMethod,
        status: transaction.status,
      };
      await updateTransaction(id, updateData);
      alert("Transaction updated successfully!");
      navigate("/admin/transactions");
    } catch (err) {
      console.error("Error updating transaction:", err);
      alert("Failed to update transaction");
    }
  };

  if (loading) return <div className="p-6 text-center">Loading...</div>;

  return (
    <div className="p-6 max-w-2xl mx-auto bg-white rounded-xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-bold mb-4">Update Transaction</h2>

      <form onSubmit={handleSubmit} className="grid gap-4">
        {/* Order ID (readonly) */}
        <div>
          <label className="block font-medium">Order ID</label>
          <input
            type="text"
            value={transaction.orderId}
            disabled
            className="border p-2 rounded w-full bg-gray-100"
          />
        </div>

        {/* Amount (readonly) */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-medium">Amount</label>
            <input
              type="number"
              value={transaction.amount}
              disabled
              className="border p-2 rounded w-full bg-gray-100"
            />
          </div>

          <div>
            <label className="block font-medium">Commission</label>
            <input
              type="number"
              value={transaction.commissionAmount}
              disabled
              className="border p-2 rounded w-full bg-gray-100"
            />
          </div>
        </div>

        {/* Payment Method */}
        <div>
          <label className="block font-medium">Payment Method</label>
          <select
            name="paymentMethod"
            value={transaction.paymentMethod}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
          >
            <option value="">Select Method</option>
            <option value="Paypal">PayPal</option>
            <option value="Stripe">Stripe</option>
            <option value="EasyPaisa">EasyPaisa</option>
          </select>
        </div>

        {/* Status */}
        <div>
          <label className="block font-medium">Transaction Status</label>
          <select
            name="status"
            value={transaction.status}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
          >
            <option value="">Select Status</option>
            <option value="success">Success</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
            <option value="refunded">Refunded</option>
          </select>
        </div>

        {/* Buttons */}
        <div className="flex justify-between mt-4">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Update Transaction
          </button>

          <button
            type="button"
            onClick={() => navigate("/admin/transactions")}
            className="bg-gray-300 text-black px-4 py-2 rounded hover:bg-gray-400"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateTransaction;
