import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getTransactionById } from "@/api/transactionApi";
import {
  ArrowLeft,
  CreditCard,
  DollarSign,
  Calendar,
  CheckCircle,
  XCircle,
  ShoppingBag,
  User,
  Truck,
} from "lucide-react";

const TransactionDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [transaction, setTransaction] = useState(null);

  useEffect(() => {
    const fetchTransaction = async () => {
      try {
        const res = await getTransactionById(id);
        setTransaction(res.Transaction);
      } catch (error) {
        console.error("Error fetching transaction:", error);
      }
    };
    fetchTransaction();
  }, [id]);

  if (!transaction) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-gray-500 text-lg">Loading transaction details...</p>
      </div>
    );
  }

  const {
    _id,
    orderId,
    amount,
    commissionAmount,
    paymentMethod,
    status,
    createdAt,
    updatedAt,
  } = transaction;

  const buyer = orderId?.buyerId;
  const seller = orderId?.sellerId;
  const products = orderId?.products || [];

  return (
    <div className="p-8 max-w-5xl mx-auto bg-white rounded-2xl shadow-md border border-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-700 hover:text-gray-900"
        >
          <ArrowLeft className="h-5 w-5" /> Back
        </button>
        <h2 className="text-2xl font-semibold">Transaction Details</h2>
      </div>

      {/* Buyer & Seller Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="p-4 bg-gray-50 rounded-xl border">
          <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
            <User className="h-5 w-5 text-blue-600" /> Buyer Info
          </h3>
          <div className="text-sm text-gray-700 space-y-1">
            <p><strong>Name:</strong> {buyer?.username || "N/A"}</p>
            <p><strong>Email:</strong> {buyer?.email || "N/A"}</p>
          </div>
        </div>

        <div className="p-4 bg-gray-50 rounded-xl border">
          <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
            <User className="h-5 w-5 text-green-600" /> Seller Info
          </h3>
          <div className="text-sm text-gray-700 space-y-1">
            <p><strong>Name:</strong> {seller?.username || "N/A"}</p>
            <p><strong>Email:</strong> {seller?.email || "N/A"}</p>
          </div>
        </div>
      </div>

      {/* Product List */}
      <div className="mb-8">
        <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
          <ShoppingBag className="h-5 w-5 text-purple-600" /> Purchased Products
        </h3>
        <div className="border rounded-lg overflow-hidden">
          <table className="w-full text-sm border-collapse">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="py-2 px-4 text-left">Product</th>
                <th className="py-2 px-4 text-left">Quantity</th>
                <th className="py-2 px-4 text-left">Price</th>
                <th className="py-2 px-4 text-left">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p, index) => (
                <tr key={index} className="border-b hover:bg-gray-50">
                  <td className="py-2 px-4">{p.productId?.title || "N/A"}</td>
                  <td className="py-2 px-4">{p.quantity || 1}</td>
                  <td className="py-2 px-4">${p.productId?.price?.toFixed(2) || "0.00"}</td>
                  <td className="py-2 px-4">
                    ${(p.quantity * (p.productId?.price || 0)).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="p-4 bg-gray-50 rounded-xl border">
          <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-blue-600" /> Payment Info
          </h3>
          <div className="text-sm text-gray-700 space-y-1">
            <p><strong>Method:</strong> {paymentMethod}</p>
            <p><strong>Status:</strong> 
              {status === "success" ? (
                <span className="text-green-600 flex items-center gap-1">
                  <CheckCircle className="h-4 w-4" /> Success
                </span>
              ) : (
                <span className="text-red-600 flex items-center gap-1">
                  <XCircle className="h-4 w-4" /> Failed
                </span>
              )}
            </p>
          </div>
        </div>

        <div className="p-4 bg-gray-50 rounded-xl border">
          <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-green-600" /> Amount Summary
          </h3>
          <div className="text-sm text-gray-700 space-y-1">
            <p><strong>Total Amount:</strong> ${amount?.toFixed(2) || "0.00"}</p>
            <p><strong>Commission (10%):</strong> ${commissionAmount?.toFixed(2) || "0.00"}</p>
            <p><strong>Seller Receives:</strong> ${(amount - commissionAmount).toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* Order Reference */}
      <div className="p-4 bg-gray-50 rounded-xl border mb-8">
        <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
          <Truck className="h-5 w-5 text-purple-600" /> Linked Order
        </h3>
        <div className="text-sm text-gray-700">
          {orderId ? (
            <p>
              <strong>Order ID:</strong>{" "}
              <span
                onClick={() => navigate(`/orders/${orderId._id}`)}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                {orderId._id}
              </span>
            </p>
          ) : (
            <p>No linked order found</p>
          )}
        </div>
      </div>

      {/* Dates */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-4 bg-gray-50 rounded-xl border text-sm text-gray-700">
          <p><strong>Created At:</strong> {new Date(createdAt).toLocaleString()}</p>
        </div>
        <div className="p-4 bg-gray-50 rounded-xl border text-sm text-gray-700">
          <p><strong>Last Updated:</strong> {new Date(updatedAt).toLocaleString()}</p>
        </div>
      </div>

      <div className="text-sm text-gray-500 mt-6 text-right">
        <p>Transaction ID: {_id}</p>
      </div>
    </div>
  );
};

export default TransactionDetails;
