import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getOrderById } from "@/api/orderApi";
import { ArrowLeft, CheckCircle, XCircle, Truck, CreditCard } from "lucide-react";

const OrderDetails = () => {
  const { id } = useParams(); // Order ID from route
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await getOrderById(id);
        setOrder(res.order);
      } catch (error) {
        console.error("Error fetching order:", error);
      }
    };
    fetchOrder();
  }, [id]);

  if (!order) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-gray-500 text-lg">Loading order details...</p>
      </div>
    );
  }

  const {
    buyerId,
    sellerId,
    products,
    promoCode,
    discount,
    totalAmount,
    finalAmount,
    shippingAddress,
    status,
    paymentStatus,
    paymentMethod,
    transactionId,
    paidAt,
    createdAt,
  } = order;

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto bg-white rounded-2xl shadow-md border border-gray-100">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-700 hover:text-gray-900"
        >
          <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" /> Back
        </button>
        <h2 className="text-xl sm:text-2xl font-semibold">Order Details</h2>
      </div>

      {/* Order Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
        <div className="p-3 sm:p-4 bg-gray-50 rounded-lg border">
          <h3 className="font-semibold text-gray-800 mb-2 text-sm sm:text-base">Buyer Info</h3>
          <div className="text-xs sm:text-sm text-gray-600 space-y-1">
            <p><strong>Name:</strong> {buyerId?.username}</p>
            <p><strong>Email:</strong> {buyerId?.email}</p>
          </div>
        </div>

        <div>
          {sellerId.map((seller) => (
            <div key={seller._id} className="p-3 sm:p-4 bg-gray-50 rounded-lg border">
              <h3 className="font-semibold text-gray-800 mb-2 text-sm sm:text-base">Seller Info</h3>
              <div className="text-xs sm:text-sm text-gray-600 space-y-1">
                <p><strong>Name:</strong> {seller.username}</p>
                <p><strong>Email:</strong> {seller.email}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Products */}
      <div className="mb-6 sm:mb-8">
        <h3 className="font-semibold text-gray-800 mb-3 text-sm sm:text-base">Ordered Products</h3>
        <div className="border rounded-lg overflow-hidden">
          <div className="overflow-x-auto scrollbar-hide">
            <table className="w-full text-xs sm:text-sm border-collapse min-w-[500px]">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="py-2 px-2 sm:px-4 text-left">Product</th>
                  <th className="py-2 px-2 sm:px-4 text-left">Quantity</th>
                  <th className="py-2 px-2 sm:px-4 text-left">Price</th>
                  <th className="py-2 px-2 sm:px-4 text-left">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {products?.map((p, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="py-2 px-2 sm:px-4 truncate max-w-[120px] sm:max-w-none">{p.productId?.title || "N/A"}</td>
                    <td className="py-2 px-2 sm:px-4">{p.quantity}</td>
                    <td className="py-2 px-2 sm:px-4">${p.price.toFixed(2)}</td>
                    <td className="py-2 px-2 sm:px-4">${(p.price * p.quantity).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Payment and Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
        <div className="p-3 sm:p-4 bg-gray-50 rounded-xl border">
          <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2 text-sm sm:text-base">
            <Truck className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600" /> Order Status
          </h3>
          <p className="text-xs sm:text-sm text-gray-700 capitalize">{status}</p>
        </div>

        <div className="p-3 sm:p-4 bg-gray-50 rounded-xl border">
          <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2 text-sm sm:text-base">
            <CreditCard className="h-4 w-4 sm:h-5 sm:w-5 text-green-600" /> Payment
          </h3>
          <div className="text-xs sm:text-sm text-gray-700 space-y-1">
            <p><strong>Method:</strong> {paymentMethod}</p>
            <p><strong>Status:</strong> {paymentStatus}</p>
            {transactionId && <p><strong>Transaction ID:</strong> {transactionId}</p>}
            {paidAt && <p><strong>Paid At:</strong> {new Date(paidAt).toLocaleString()}</p>}
          </div>
        </div>
      </div>

      {/* Shipping Address */}
      <div className="p-3 sm:p-4 bg-gray-50 rounded-xl border mb-6 sm:mb-8">
        <h3 className="font-semibold text-gray-800 mb-3 text-sm sm:text-base">Shipping Address</h3>
        <div className="text-xs sm:text-sm text-gray-700 space-y-1">
          <p><strong>Full Name:</strong> {order?.shippingAddress?.fullName || "N/A"}</p>
          <p><strong>Phone:</strong> {order?.shippingAddress?.phone || "N/A"}</p>
          <p><strong>Address:</strong> 
            {order?.shippingAddress
              ? `${order.shippingAddress.addressLine1 || ""}, ${order.shippingAddress.city || ""}, ${order.shippingAddress.country || ""}`
              : "N/A"}
          </p>
        </div>
      </div>

      {/* Price Summary */}
      <div className="p-3 sm:p-4 bg-gray-50 rounded-xl border">
        <h3 className="font-semibold text-gray-800 mb-3 text-sm sm:text-base">Price Summary</h3>
        <div className="text-xs sm:text-sm text-gray-700 space-y-1">
          <p><strong>Subtotal:</strong> ${order?.totalAmount?.toFixed(2) || "0.00"}</p>
          <p><strong>Discount:</strong> -${order?.discount?.toFixed(2) || "0.00"}</p>

          {promoCode && <p><strong>Promo Code:</strong> {promoCode}</p>}
          <p><strong>Final Amount:</strong> ${order?.finalAmount?.toFixed(2) || "0.00"}</p>
        </div>
      </div>

      {/* Footer */}
      <div className="text-xs sm:text-sm text-gray-500 mt-4 sm:mt-6 text-center sm:text-right">
        <p>Created on: {new Date(createdAt).toLocaleString()}</p>
      </div>
    </div>
  );
};

export default OrderDetails;
