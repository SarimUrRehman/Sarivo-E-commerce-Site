import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MoreHorizontal } from "lucide-react";
import { GetStatusColor } from "../../utils/statusColor";
import { getAllOrders } from "@/api/orderApi";

const RecentOrder = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getAllOrders();

        // Backend returns { message, orders }
        const sortedOrders = data.orders
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
          .slice(0, 5); // Only latest 5

        setOrders(sortedOrders);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <motion.div
      className="bg-white rounded-2xl shadow-sm border border-gray-100"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Recent Orders</h3>
          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
            View all
          </button>
        </div>
      </div>

      {loading ? (
        <div className="p-6 text-center text-gray-500">
          Loading orders...
        </div>
      ) : (
        <div className="divide-y divide-gray-100">
          {orders.map((order) => (
            <div
              key={order._id}
              className="p-6 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-8">
                  <div>
                    <p className="font-medium text-gray-900">
                      #{order._id.slice(-6)}
                    </p>
                    <p className="text-sm text-gray-600">
                      {order.buyerId?.username || "N/A"}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {order.products[0]?.productId?.title || "Product"}
                    </p>
                    <p className="text-sm text-gray-600">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="font-bold text-gray-900">
                    ${order.finalAmount}
                  </span>

                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${GetStatusColor(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>

                  <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                    <MoreHorizontal className="h-4 w-4 text-gray-400" />
                  </button>
                </div>
              </div>
            </div>
          ))}

          {orders.length === 0 && (
            <div className="p-6 text-center text-gray-500">
              No orders found
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
};

export default RecentOrder;