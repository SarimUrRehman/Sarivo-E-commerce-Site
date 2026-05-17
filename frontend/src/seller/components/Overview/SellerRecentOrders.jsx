import { useEffect, useState } from "react";
import { GetStatusColor } from "../../utils/statusColor";
import { getOrdersBySeller } from "@/api/orderApi";

const SellerRecentOrders = () => {
  const [orders, setOrders] = useState([]);
  const sellerId = localStorage.getItem("sellerId");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await getOrdersBySeller(sellerId);
        setOrders(res.orders || []);
      } catch (error) {
        console.error("Error fetching seller orders:", error);
      }
    };

    if (sellerId) fetchOrders();
  }, [sellerId]);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
      <div className="p-4 sm:p-6 border-b border-gray-100 flex justify-between items-center">
        <h3 className="text-base sm:text-lg font-semibold">Recent Orders</h3>
        <button className="text-xs sm:text-sm text-blue-600 hover:text-blue-700">
          View all
        </button>
      </div>

      <div className="divide-y divide-gray-100">
        {orders.slice(0, 3).map((order) => (
          <div
            key={order._id}
            className="p-4 sm:p-6 flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 hover:bg-gray-50"
          >
            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-900 text-sm sm:text-base truncate">
                {order?.buyerId?.username || "Unknown"}
              </p>
              <p className="text-xs sm:text-sm text-gray-600 truncate">
                {order?.products?.[0]?.productId?.title || "No product"}
              </p>
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              {/* ✅ Use seller-only productAmount */}
              <span className="font-bold text-sm sm:text-base">
                ${order?.productAmount?.toFixed(2) || 0}
              </span>

              <span
                className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${GetStatusColor(
                  order?.status
                )}`}
              >
                {order?.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SellerRecentOrders;