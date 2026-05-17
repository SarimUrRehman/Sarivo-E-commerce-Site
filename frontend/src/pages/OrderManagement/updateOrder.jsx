import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { updateOrderStatus, updatePaymentStatus } from "@/api/orderApi";
import { getOrderById } from "@/api/orderApi"; // Make sure you have this API
import { ArrowLeft, Save } from "lucide-react";

const UpdateOrder = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [status, setStatus] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("");
  const [transactionId, setTransactionId] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // ✅ Fetch order details
  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await getOrderById(id);
        setOrder(res.order);
        setStatus(res.order?.status || "");
        setPaymentStatus(res.order?.paymentStatus || "");
        setTransactionId(res.order?.transactionId || "");
      } catch (error) {
        console.error("Error fetching order:", error);
      }
    };
    fetchOrder();
  }, [id]);

  // ✅ Update Order Status Handler
  const handleOrderStatusUpdate = async () => {
    try {
      setLoading(true);
      const res = await updateOrderStatus(id, status);
      setMessage(res.message);
      setLoading(false);
    } catch (error) {
      console.error("Error updating order status:", error);
      setMessage("Failed to update order status");
      setLoading(false);
    }
  };

  // ✅ Update Payment Status Handler
  const handlePaymentStatusUpdate = async () => {
    try {
      setLoading(true);
      const res = await updatePaymentStatus(id, paymentStatus, transactionId);
      setMessage(res.message);
      setLoading(false);
    } catch (error) {
      console.error("Error updating payment status:", error);
      setMessage("Failed to update payment status");
      setLoading(false);
    }
  };

  if (!order) {
    return (
      <div className="text-center text-gray-500 py-10">
        Loading order details...
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mt-10">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft size={18} /> Back
        </button>
        <h2 className="text-xl font-semibold">Update Order - {order._id}</h2>
      </div>

      {/* Buyer Info */}
      <div className="border-b pb-4 mb-4">
        <p>
          <strong>Buyer:</strong> {order.buyerId?.fullName || "N/A"}
        </p>
        <p>
          <strong>Seller:</strong> {order.sellerId?.fullName || "N/A"}
        </p>
        <p>
          <strong>Current Order Status:</strong>{" "}
          <span className="font-medium text-blue-600">{order.status}</span>
        </p>
        <p>
          <strong>Current Payment Status:</strong>{" "}
          <span className="font-medium text-green-600">
            {order.paymentStatus}
          </span>
        </p>
      </div>

      {/* Update Order Status */}
      <div className="mb-6">
        <h3 className="text-lg font-medium mb-2">Update Order Status</h3>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border rounded-lg w-full p-2 mb-3"
        >
          <option value="">Select Status</option>
          <option value="processing">Processing</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
          <option value="refunded">Refunded</option>
        </select>
        <button
          onClick={handleOrderStatusUpdate}
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
        >
          <Save size={16} />
          {loading ? "Updating..." : "Update Order Status"}
        </button>
      </div>

      {/* Update Payment Status */}
      <div className="mb-6">
        <h3 className="text-lg font-medium mb-2">Update Payment Status</h3>
        <select
          value={paymentStatus}
          onChange={(e) => setPaymentStatus(e.target.value)}
          className="border rounded-lg w-full p-2 mb-3"
        >
          <option value="">Select Payment Status</option>
          <option value="pending">Pending</option>
          <option value="paid">Paid</option>
          <option value="refunded">Refunded</option>
        </select>

        {paymentStatus === "paid" && (
          <input
            type="text"
            placeholder="Enter Transaction ID"
            value={transactionId}
            onChange={(e) => setTransactionId(e.target.value)}
            className="border rounded-lg w-full p-2 mb-3"
          />
        )}

        <button
          onClick={handlePaymentStatusUpdate}
          disabled={loading}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2"
        >
          <Save size={16} />
          {loading ? "Updating..." : "Update Payment Status"}
        </button>
      </div>

      {message && (
        <div className="mt-4 text-center text-sm text-blue-600 font-medium">
          {message}
        </div>
      )}
    </div>
  );
};

export default UpdateOrder;
