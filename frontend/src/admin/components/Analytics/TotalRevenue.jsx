import React, { useEffect, useState, useMemo } from "react";
import { getAllOrders } from "@/api/orderApi";

const RevenueByCategory = () => {
  const [orders, setOrders] = useState([]);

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

  // ✅ Calculate Revenue Per Category
  const categoryRevenue = useMemo(() => {
    const revenueMap = {};

    orders.forEach((order) => {
      if (order.status !== "delivered") return;

      order.products.forEach((item) => {
        const product = item.productId;
        if (!product || !product.categoryId) return;

        const categoryName =
          product.categoryId?.name || "Unknown";

        const revenue = product.price * item.quantity;

        if (!revenueMap[categoryName]) {
          revenueMap[categoryName] = 0;
        }

        revenueMap[categoryName] += revenue;
      });
    });

    return Object.entries(revenueMap)
      .map(([name, revenue]) => ({ name, revenue }))
      .sort((a, b) => b.revenue - a.revenue);
  }, [orders]);

  const bgColors = [
    "bg-blue-50",
    "bg-green-50",
    "bg-purple-50",
    "bg-yellow-50",
    "bg-pink-50",
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6">
      <h4 className="font-semibold mb-4 text-sm sm:text-base">Revenue by Category</h4>

      {categoryRevenue.length > 0 ? (
        <div className="space-y-2 sm:space-y-3">
          {categoryRevenue.slice(0, 5).map((category, index) => (
            <div
              key={category.name}
              className={`flex items-center justify-between p-2 sm:p-3 rounded-lg ${
                bgColors[index % bgColors.length]
              }`}
            >
              <span className="font-medium text-xs sm:text-sm truncate flex-1 mr-2">
                {category.name}
              </span>
              <span className="font-bold text-xs sm:text-sm flex-shrink-0">
                ${category.revenue.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center text-sm sm:text-base">
          No revenue data available
        </p>
      )}
    </div>
  );
};

export default RevenueByCategory;