import React, { useEffect, useState } from "react";
import { getOrdersBySeller } from "@/api/orderApi";
import { DollarSign, User, Package, CreditCard, Loader2 } from "lucide-react";
import { GetStatusColor } from "@/seller/utils/statusColor";
import { useNavigate } from "react-router-dom";

const OrderBySeller = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate(); // ✅ Add this

  const sellerId = localStorage.getItem("sellerId");
  console.log("Seller ID from localStorage:", sellerId);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const data = await getOrdersBySeller(sellerId);
        console.log(data);
        setOrders(data.orders || []);
      } catch (err) {
        console.error("Error fetching seller orders:", err);
        setError("Failed to load orders.");
      } finally {
        setLoading(false);
      }
    };

    if (sellerId) fetchOrders();
  }, [sellerId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 text-gray-500">
        <Loader2 className="h-6 w-6 animate-spin mr-2" />
        Loading orders...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 bg-white rounded-2xl shadow-sm border border-gray-100 text-center text-red-500">
        {error}
      </div>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <div className="p-8 bg-white rounded-2xl shadow-sm border border-gray-100 text-center text-gray-500">
        No orders found.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 mt-4">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center">
        <h3 className="text-lg font-semibold">Orders by Seller</h3>
        <p className="text-sm text-gray-500">
          Total Orders: {orders.length}
        </p>
      </div>

      <div className="divide-y divide-gray-100">
        {orders.map((order) => {
          const totalAmount = order.transactionId?.amount || 0;
          const commission = order.transactionId?.commissionAmount || 0;
          const net = totalAmount - commission;

          return (
            <div
              key={order._id}
              onClick={() => navigate(`/admin/orderDetail/${order._id}`)} // ✅ Navigate on click
              className="p-6 flex flex-col md:flex-row md:justify-between md:items-center hover:bg-gray-50 transition-all cursor-pointer"
            >
              {/* Left Section */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-900 font-medium">
                  <User className="h-4 w-4 text-blue-600" />
                  Buyer: {order.buyerId?.username || "N/A"}
                </div>
                <div className="flex items-center gap-2 text-gray-700 text-sm">
                  <User className="h-4 w-4 text-green-600" />
                  Seller: {order.sellerId?.username || "N/A"}
                </div>
                <div className="flex items-center gap-2 text-gray-600 text-sm">
                  <Package className="h-4 w-4 text-purple-600" />
                  Products:&nbsp;
                  {order.products?.length > 0 ? (
                    <span className="text-gray-800">
                      {order.products.map((p, idx) => (
                        <span key={p.productId?._id || idx}>
                          {p.productId?.title || "Unknown"} (${p.productId?.price || 0})
                          {idx < order.products.length - 1 && ", "}
                        </span>
                      ))}
                    </span>
                  ) : (
                    "No products"
                  )}
                </div>
              </div>

              {/* Right Section */}
              <div className="flex flex-col md:items-end mt-4 md:mt-0">
                <div className="flex items-center gap-2 text-gray-800 font-semibold">
                  <DollarSign className="h-4 w-4 text-green-600" />
                  ${totalAmount.toFixed(2)}{" "}
                  <span className="text-sm text-gray-500">
                    (Commission: ${commission.toFixed(2)})
                  </span>
                </div>
                <div className="text-sm text-gray-700">Net: ${net.toFixed(2)}</div>

                {order.transactionId && (
                  <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
                    <CreditCard className="h-4 w-4 text-blue-600" />
                    {order.transactionId.paymentMethod} •{" "}
                    <span
                      className={`font-medium px-2 py-1 rounded-full text-xs ${GetStatusColor(
                        order.transactionId.status
                      )}`}
                    >
                      {order.transactionId.status}
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderBySeller;
