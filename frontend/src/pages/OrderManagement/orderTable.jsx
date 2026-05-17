import React, { useEffect, useState, useMemo } from "react";
import { CheckCircle, AlertTriangle, XCircle, Plus } from "lucide-react";
import { GetStatusColor } from "@/admin/utils/statusColor";
import { getAllOrders } from "@/api/orderApi";
import { useNavigate } from "react-router-dom";

const OrdersList = () => {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await getAllOrders();
        setOrders(res.orders || []);
      } catch (error) {
        console.error("Error fetching orders:", error);
      }
    };
    fetchOrders();
  }, []);

  // ✅ Dynamic Summary Calculation
  const { completedCount, pendingCount, cancelledCount } = useMemo(() => {
    let completed = 0;
    let pending = 0;
    let cancelled = 0;

    orders.forEach((order) => {
      if (order.status === "delivered") completed++;
      else if (order.status === "processing" || order.status === "shipped")
        pending++;
      else if (order.status === "cancelled") cancelled++;
    });

    return {
      completedCount: completed,
      pendingCount: pending,
      cancelledCount: cancelled,
    };
  }, [orders]);

  const handleViewDetail = (orderId) => {
    navigate(`/admin/orderDetail/${orderId}`);
  };

  const handleUpdateStatus = (orderId) => {
    navigate(`/admin/order/update/${orderId}`);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
      {/* Header Section */}
      <div className="p-4 sm:p-6 border-b border-gray-100">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="text-lg font-semibold">Order Management</h3>
          <button
            onClick={() => navigate("/admin/updateOrder/")}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all w-full sm:w-auto justify-center"
          >
            <Plus className="h-4 w-4" /> Update Order
          </button>
        </div>
      </div>

      <div className="p-4 sm:p-6">
        {/* ✅ Dynamic Summary Section */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-6">
          <div className="flex items-center gap-3 p-3 sm:p-4 bg-green-50 rounded-xl">
            <CheckCircle className="h-6 w-6 sm:h-8 sm:w-8 text-green-600 flex-shrink-0" />
            <div>
              <div className="font-semibold text-green-900 text-sm sm:text-base">
                {completedCount}
              </div>
              <div className="text-xs sm:text-sm text-green-700">
                Completed Orders
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 sm:p-4 bg-yellow-50 rounded-xl">
            <AlertTriangle className="h-6 w-6 sm:h-8 sm:w-8 text-yellow-600 flex-shrink-0" />
            <div>
              <div className="font-semibold text-yellow-900 text-sm sm:text-base">
                {pendingCount}
              </div>
              <div className="text-xs sm:text-sm text-yellow-700">
                Pending Orders
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 sm:p-4 bg-red-50 rounded-xl">
            <XCircle className="h-6 w-6 sm:h-8 sm:w-8 text-red-600 flex-shrink-0" />
            <div>
              <div className="font-semibold text-red-900 text-sm sm:text-base">
                {cancelledCount}
              </div>
              <div className="text-xs sm:text-sm text-red-700">
                Cancelled Orders
              </div>
            </div>
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-3 sm:space-y-4">
          {orders.length > 0 ? (
            orders.map((order) => (
              <div
                key={order._id}
                className="p-3 sm:p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                    <div>
                      <div className="text-xs sm:text-sm text-gray-600">
                        Buyer: {order.buyerId?.username || "N/A"}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm text-gray-600">
                        Seller: {order.sellerId?.username || "N/A"}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                    <div className="font-semibold text-sm sm:text-base truncate max-w-full sm:max-w-xs">
                      {order.products
                        ?.map((p) => p.productId?.title)
                        .join(", ") || "No products"}
                    </div>

                    <span
                      className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${GetStatusColor(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleViewDetail(order._id)}
                        className="px-2 sm:px-3 py-1 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 text-xs sm:text-sm"
                      >
                        View
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(order._id)}
                        className="px-2 sm:px-3 py-1 rounded-lg border border-blue-500 text-blue-600 hover:bg-blue-50 text-xs sm:text-sm"
                      >
                        Update
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center py-8">
              No orders found.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrdersList;